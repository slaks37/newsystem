import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import { businessProfiles, intakeResponses, projects } from "@/lib/db/schema";
import { requireCustomerContext, recordAudit, recordHistory } from "@/lib/auth/customer";
import { createPocProjectForOrg, ensureBuilderCatalogSeeded } from "@/lib/db/seed-builder";
import { generateId, sanitizeText, slugify } from "@/lib/security/sanitize";

const createProjectSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  industry: z.string().max(120).optional(),
  customIndustry: z.string().max(200).optional(),
  description: z.string().max(2000).optional(),
  createPoc: z.boolean().optional(),
});

export async function GET() {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureBuilderCatalogSeeded();
  const db = getDatabase();
  const rows = await db
    .select()
    .from(projects)
    .where(eq(projects.organizationId, auth.ctx.organizationId))
    .orderBy(desc(projects.updatedAt));

  return NextResponse.json({ projects: rows });
}

export async function POST(req: NextRequest) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await req.json();
    const parsed = createProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid project payload." }, { status: 400 });
    }

    await ensureBuilderCatalogSeeded();

    if (parsed.data.createPoc) {
      const poc = await createPocProjectForOrg(auth.ctx.organizationId, auth.ctx.userId);
      return NextResponse.json({ project: poc }, { status: 201 });
    }

    const name = sanitizeText(parsed.data.name || "Untitled Business System", 200);
    const industry = sanitizeText(parsed.data.industry || "Other", 120);
    const customIndustry = sanitizeText(parsed.data.customIndustry || "", 200) || null;
    const description = sanitizeText(parsed.data.description || "", 2000) || null;

    const projectId = generateId("prj");
    const slug = `${slugify(name, "project")}-${projectId.slice(-5)}`;
    const db = getDatabase();

    const [created] = await db
      .insert(projects)
      .values({
        id: projectId,
        organizationId: auth.ctx.organizationId,
        ownerUserId: auth.ctx.userId,
        name,
        slug,
        industry,
        customIndustry,
        description,
        status: "DRAFT",
        maturityLabel: "PROTOTYPE",
        isSample: false,
        privacyConsent: true,
        answeredCount: industry ? 2 : 1,
      })
      .returning();

    await db.insert(businessProfiles).values({
      id: generateId("bp"),
      projectId,
      organizationId: auth.ctx.organizationId,
      businessName: name,
      industry: customIndustry || industry,
      description: description || "",
    });

    // Pre-seed Q1 (name) and Q3 (industry)
    await db.insert(intakeResponses).values([
      {
        id: generateId("ans"),
        projectId,
        organizationId: auth.ctx.organizationId,
        questionNumber: 1,
        sectionNumber: 1,
        answerValue: name,
        skipped: false,
        updatedByUserId: auth.ctx.userId,
      },
      {
        id: generateId("ans"),
        projectId,
        organizationId: auth.ctx.organizationId,
        questionNumber: 3,
        sectionNumber: 1,
        answerValue: industry,
        skipped: false,
        updatedByUserId: auth.ctx.userId,
      },
    ]);

    await recordHistory({
      projectId,
      organizationId: auth.ctx.organizationId,
      userId: auth.ctx.userId,
      eventType: "PROJECT_CREATED",
      summary: `Created project "${name}" (${customIndustry || industry}).`,
    });

    await recordAudit({
      userId: auth.ctx.userId,
      userEmail: auth.ctx.email,
      action: "PROJECT_CREATED",
      targetType: "PROJECT",
      targetId: projectId,
      notes: `Project "${name}" created.`,
    });

    return NextResponse.json({ project: created }, { status: 201 });
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json({ error: "Failed to create project." }, { status: 500 });
  }
}
