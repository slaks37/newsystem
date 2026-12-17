import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { businessProfiles, intakeResponses, projects } from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordHistory } from "@/lib/auth/customer";
import { generateId, slugify } from "@/lib/security/sanitize";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const source = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!source) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  const db = getDatabase();
  const newId = generateId("prj");
  const newName = `${source.name} (Copy)`;
  const newSlug = `${slugify(newName, "project")}-${newId.slice(-5)}`;

  const [created] = await db
    .insert(projects)
    .values({
      id: newId,
      organizationId: auth.ctx.organizationId,
      ownerUserId: auth.ctx.userId,
      name: newName,
      slug: newSlug,
      industry: source.industry,
      customIndustry: source.customIndustry,
      description: source.description,
      status: source.answeredCount > 0 ? "INTAKE_IN_PROGRESS" : "DRAFT",
      maturityLabel: "PROTOTYPE",
      isSample: false,
      privacyConsent: true,
      answeredCount: source.answeredCount,
    })
    .returning();

  const srcProfile = await db
    .select()
    .from(businessProfiles)
    .where(and(eq(businessProfiles.projectId, id), eq(businessProfiles.organizationId, auth.ctx.organizationId)))
    .limit(1);

  if (srcProfile.length > 0) {
    const p = srcProfile[0];
    await db.insert(businessProfiles).values({
      id: generateId("bp"),
      projectId: newId,
      organizationId: auth.ctx.organizationId,
      businessName: `${p.businessName} (Copy)`,
      ownerContact: p.ownerContact,
      industry: p.industry,
      description: p.description,
      mainProducts: p.mainProducts,
      branchCount: p.branchCount,
      employeeCount: p.employeeCount,
      locationTimezone: p.locationTimezone,
      websiteOrSocial: p.websiteOrSocial,
    });
  }

  const srcAnswers = await db
    .select()
    .from(intakeResponses)
    .where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId)));

  for (const ans of srcAnswers) {
    await db.insert(intakeResponses).values({
      id: generateId("ans"),
      projectId: newId,
      organizationId: auth.ctx.organizationId,
      questionNumber: ans.questionNumber,
      sectionNumber: ans.sectionNumber,
      answerValue: ans.answerValue,
      skipped: ans.skipped,
      updatedByUserId: auth.ctx.userId,
    });
  }

  await recordHistory({
    projectId: newId,
    organizationId: auth.ctx.organizationId,
    userId: auth.ctx.userId,
    eventType: "PROJECT_DUPLICATED",
    summary: `Duplicated from "${source.name}" (${srcAnswers.length} intake answers copied).`,
  });

  return NextResponse.json({ project: created }, { status: 201 });
}
