import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import fs from "fs/promises";
import path from "path";
import { getDatabase } from "@/lib/db";
import { documentAnalysis, uploadedDocuments } from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordHistory, recordAudit } from "@/lib/auth/customer";
import { generateId, sanitizeText, scanUntrustedText } from "@/lib/security/sanitize";
import {
  extractPlainTextFromBuffer,
  getPrivateUploadDir,
  validateUploadedFile,
} from "@/lib/security/upload";
import { analyzeDocumentContent } from "@/lib/ai/document-analyzer";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  const db = getDatabase();
  const docs = await db
    .select()
    .from(uploadedDocuments)
    .where(and(eq(uploadedDocuments.projectId, id), eq(uploadedDocuments.organizationId, auth.ctx.organizationId)))
    .orderBy(desc(uploadedDocuments.createdAt));

  const analyses = await db
    .select()
    .from(documentAnalysis)
    .where(and(eq(documentAnalysis.projectId, id), eq(documentAnalysis.organizationId, auth.ctx.organizationId)));

  const analysisByDoc = new Map(analyses.map((a) => [a.documentId, a]));

  return NextResponse.json({
    documents: docs.map((d) => ({
      id: d.id,
      originalName: d.originalName,
      mimeType: d.mimeType,
      fileSize: d.fileSize,
      category: d.category,
      status: d.status,
      securityFlags: d.securityFlags,
      createdAt: d.createdAt,
      analysis: analysisByDoc.get(d.id) || null,
    })),
  });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const category = sanitizeText(formData.get("category") || "SOP / General", 80);

    if (!file) {
      return NextResponse.json({ error: "Please attach a file." }, { status: 400 });
    }

    const validation = validateUploadedFile(file.name, file.type, file.size);
    if (!validation.valid || !validation.safeFilename || !validation.ext) {
      return NextResponse.json({ error: validation.error || "Invalid file." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = await getPrivateUploadDir(auth.ctx.organizationId, id);
    const storagePath = path.join(uploadDir, validation.safeFilename);
    await fs.writeFile(storagePath, buffer);

    const rawText = extractPlainTextFromBuffer(buffer, validation.ext);
    const scan = scanUntrustedText(rawText);
    const flags = [...scan.secretFlags, ...scan.injectionWarnings];

    const db = getDatabase();
    const existingDocs = await db
      .select({ originalName: uploadedDocuments.originalName })
      .from(uploadedDocuments)
      .where(and(eq(uploadedDocuments.projectId, id), eq(uploadedDocuments.organizationId, auth.ctx.organizationId)));

    const docId = generateId("doc");
    const [inserted] = await db
      .insert(uploadedDocuments)
      .values({
        id: docId,
        projectId: id,
        organizationId: auth.ctx.organizationId,
        uploaderUserId: auth.ctx.userId,
        filename: validation.safeFilename,
        originalName: sanitizeText(file.name, 255),
        mimeType: file.type || "application/octet-stream",
        fileSize: file.size,
        storagePath,
        category,
        extractedText: scan.redactedText || null,
        status: "UPLOADED",
        securityFlags: flags,
      })
      .returning();

    // Auto-run document analysis immediately for fast UX
    let analysisRow = null;
    try {
      const result = await analyzeDocumentContent({
        filename: inserted.originalName,
        mimeType: inserted.mimeType,
        fileSize: inserted.fileSize,
        category: inserted.category,
        rawText: scan.redactedText,
        existingDocNames: existingDocs.map((e) => e.originalName),
      });

      const [savedAnalysis] = await db
        .insert(documentAnalysis)
        .values({
          id: generateId("dana"),
          documentId: docId,
          projectId: id,
          organizationId: auth.ctx.organizationId,
          summary: result.summary,
          extractedEntities: result.extractedEntities,
          workflows: result.workflows,
          businessRules: result.businessRules,
          missingInfo: result.missingInfo,
          conflicts: result.conflicts,
          duplicates: result.duplicates,
          linkedQuestions: result.linkedQuestions,
          injectionWarnings: result.injectionWarnings,
          providerUsed: result.providerUsed,
        })
        .returning();

      await db
        .update(uploadedDocuments)
        .set({ status: "ANALYZED" })
        .where(eq(uploadedDocuments.id, docId));

      inserted.status = "ANALYZED";
      analysisRow = savedAnalysis;
    } catch (analysisErr) {
      console.warn("Auto document analysis failed:", analysisErr);
    }

    await recordHistory({
      projectId: id,
      organizationId: auth.ctx.organizationId,
      userId: auth.ctx.userId,
      eventType: "DOCUMENT_UPLOADED",
      summary: `Uploaded "${inserted.originalName}" (${category}).`,
    });

    await recordAudit({
      userId: auth.ctx.userId,
      userEmail: auth.ctx.email,
      action: "CUSTOMER_DOCUMENT_UPLOADED",
      targetType: "UPLOADED_DOCUMENT",
      targetId: docId,
      notes: `File "${inserted.originalName}" (${file.size} bytes). Flags: ${flags.length}`,
    });

    return NextResponse.json(
      {
        document: {
          id: inserted.id,
          originalName: inserted.originalName,
          mimeType: inserted.mimeType,
          fileSize: inserted.fileSize,
          category: inserted.category,
          status: inserted.status,
          securityFlags: inserted.securityFlags,
          createdAt: inserted.createdAt,
          analysis: analysisRow,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Upload document error:", err);
    return NextResponse.json({ error: "Failed to upload document." }, { status: 500 });
  }
}
