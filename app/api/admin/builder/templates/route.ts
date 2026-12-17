import { NextRequest, NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import { ensureBuilderCatalogSeeded } from "@/lib/db/seed-builder";
import { aiDestinations, promptTemplates } from "@/lib/db/schema";
import { requireAdminAction, recordAudit } from "@/lib/auth/customer";

const updateTplSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(200).optional(),
  templateBody: z.string().min(1).optional(),
  active: z.boolean().optional(),
});

export async function GET() {
  const auth = await requireAdminAction("builder:templates");
  if (auth.errorResponse) return auth.errorResponse;

  await ensureBuilderCatalogSeeded();
  const db = getDatabase();
  const [templates, destinations] = await Promise.all([
    db.select().from(promptTemplates).orderBy(asc(promptTemplates.key)),
    db.select().from(aiDestinations).orderBy(asc(aiDestinations.sortOrder)),
  ]);
  return NextResponse.json({ templates, destinations });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminAction("builder:templates");
  if (auth.errorResponse) return auth.errorResponse;

  const body = await req.json();
  const parsed = updateTplSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid template update." }, { status: 400 });
  }

  const db = getDatabase();
  const existing = await db
    .select()
    .from(promptTemplates)
    .where(eq(promptTemplates.id, parsed.data.id))
    .limit(1);
  if (existing.length === 0) {
    return NextResponse.json({ error: "Template not found." }, { status: 404 });
  }

  const [updated] = await db
    .update(promptTemplates)
    .set({
      ...(parsed.data.name ? { name: parsed.data.name } : {}),
      ...(parsed.data.templateBody ? { templateBody: parsed.data.templateBody } : {}),
      ...(parsed.data.active !== undefined ? { active: parsed.data.active } : {}),
      version: existing[0].version + 1,
      updatedAt: new Date(),
    })
    .where(eq(promptTemplates.id, parsed.data.id))
    .returning();

  await recordAudit({
    userId: auth.user.userId,
    userEmail: auth.user.email,
    action: "PROMPT_TEMPLATE_UPDATED",
    targetType: "PROMPT_TEMPLATE",
    targetId: updated.id,
    notes: `Updated template "${updated.name}" to v${updated.version}.`,
  });

  return NextResponse.json({ template: updated });
}
