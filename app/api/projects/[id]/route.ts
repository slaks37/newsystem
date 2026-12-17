import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import {
  buildArtifacts,
  businessAnalyses,
  businessProfiles,
  generationHistory,
  projects,
  systemBlueprints,
  uploadedDocuments,
} from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordAudit } from "@/lib/auth/customer";
import { sanitizeText } from "@/lib/security/sanitize";

const updateSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  industry: z.string().max(120).optional(),
  customIndustry: z.string().max(200).nullable().optional(),
  description: z.string().max(2000).nullable().optional(),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  const db = getDatabase();
  const [profile, docs, analyses, blueprints, artifacts, history] = await Promise.all([
    db.select().from(businessProfiles).where(eq(businessProfiles.projectId, id)).limit(1),
    db
      .select({
        id: uploadedDocuments.id,
        originalName: uploadedDocuments.originalName,
        status: uploadedDocuments.status,
        fileSize: uploadedDocuments.fileSize,
        category: uploadedDocuments.category,
        createdAt: uploadedDocuments.createdAt,
      })
      .from(uploadedDocuments)
      .where(and(eq(uploadedDocuments.projectId, id), eq(uploadedDocuments.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(uploadedDocuments.createdAt)),
    db
      .select()
      .from(businessAnalyses)
      .where(and(eq(businessAnalyses.projectId, id), eq(businessAnalyses.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(businessAnalyses.version))
      .limit(1),
    db
      .select()
      .from(systemBlueprints)
      .where(and(eq(systemBlueprints.projectId, id), eq(systemBlueprints.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(systemBlueprints.version))
      .limit(1),
    db
      .select({
        id: buildArtifacts.id,
        mode: buildArtifacts.mode,
        destinationKey: buildArtifacts.destinationKey,
        version: buildArtifacts.version,
        title: buildArtifacts.title,
        createdAt: buildArtifacts.createdAt,
      })
      .from(buildArtifacts)
      .where(and(eq(buildArtifacts.projectId, id), eq(buildArtifacts.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(buildArtifacts.createdAt)),
    db
      .select()
      .from(generationHistory)
      .where(and(eq(generationHistory.projectId, id), eq(generationHistory.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(generationHistory.createdAt))
      .limit(20),
  ]);

  return NextResponse.json({
    project,
    profile: profile[0] || null,
    documentsCount: docs.length,
    documents: docs,
    latestAnalysis: analyses[0] || null,
    latestBlueprint: blueprints[0] || null,
    artifacts,
    history,
  });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  try {
    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
    }

    const db = getDatabase();
    const [updated] = await db
      .update(projects)
      .set({
        ...(parsed.data.name ? { name: sanitizeText(parsed.data.name, 200) } : {}),
        ...(parsed.data.industry ? { industry: sanitizeText(parsed.data.industry, 120) } : {}),
        ...(parsed.data.customIndustry !== undefined
          ? { customIndustry: parsed.data.customIndustry ? sanitizeText(parsed.data.customIndustry, 200) : null }
          : {}),
        ...(parsed.data.description !== undefined
          ? { description: parsed.data.description ? sanitizeText(parsed.data.description, 2000) : null }
          : {}),
        updatedAt: new Date(),
      })
      .where(and(eq(projects.id, id), eq(projects.organizationId, auth.ctx.organizationId)))
      .returning();

    return NextResponse.json({ project: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  const db = getDatabase();
  await db
    .delete(projects)
    .where(and(eq(projects.id, id), eq(projects.organizationId, auth.ctx.organizationId)));

  await recordAudit({
    userId: auth.ctx.userId,
    userEmail: auth.ctx.email,
    action: "PROJECT_DELETED",
    targetType: "PROJECT",
    targetId: id,
    notes: `Deleted project "${project.name}".`,
  });

  return NextResponse.json({ success: true });
}
