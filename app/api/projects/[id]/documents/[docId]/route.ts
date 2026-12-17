import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import fs from "fs/promises";
import { getDatabase } from "@/lib/db";
import { uploadedDocuments } from "@/lib/db/schema";
import { requireCustomerContext } from "@/lib/auth/customer";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string; docId: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id, docId } = await context.params;

  const db = getDatabase();
  const rows = await db
    .select()
    .from(uploadedDocuments)
    .where(
      and(
        eq(uploadedDocuments.id, docId),
        eq(uploadedDocuments.projectId, id),
        eq(uploadedDocuments.organizationId, auth.ctx.organizationId)
      )
    )
    .limit(1);

  if (rows.length === 0) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  const doc = rows[0];
  try {
    const data = await fs.readFile(doc.storagePath);
    return new NextResponse(data, {
      headers: {
        "Content-Type": doc.mimeType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${doc.originalName.replace(/"/g, "")}"`,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "File binary is no longer present on local storage." }, { status: 404 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string; docId: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id, docId } = await context.params;

  const db = getDatabase();
  const rows = await db
    .select()
    .from(uploadedDocuments)
    .where(
      and(
        eq(uploadedDocuments.id, docId),
        eq(uploadedDocuments.projectId, id),
        eq(uploadedDocuments.organizationId, auth.ctx.organizationId)
      )
    )
    .limit(1);

  if (rows.length === 0) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  const doc = rows[0];
  await fs.unlink(doc.storagePath).catch(() => {});
  await db
    .delete(uploadedDocuments)
    .where(and(eq(uploadedDocuments.id, docId), eq(uploadedDocuments.organizationId, auth.ctx.organizationId)));

  return NextResponse.json({ success: true });
}
