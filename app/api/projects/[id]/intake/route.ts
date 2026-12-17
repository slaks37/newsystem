import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import { businessProfiles, intakeResponses, projects } from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess } from "@/lib/auth/customer";
import { INTAKE_QUESTIONS, formatAnswerForDisplay } from "@/lib/intake/questions";
import { generateId, isAnswered, sanitizeAnswerValue, sanitizeText } from "@/lib/security/sanitize";

const saveSchema = z.object({
  responses: z.array(
    z.object({
      questionNumber: z.number().int().min(1).max(70),
      answerValue: z.unknown(),
      skipped: z.boolean().optional(),
    })
  ),
  customIndustry: z.string().max(200).optional(),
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
  const rows = await db
    .select()
    .from(intakeResponses)
    .where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId)));

  const answers: Record<number, unknown> = {};
  const skipped: Record<number, boolean> = {};
  for (const row of rows) {
    answers[row.questionNumber] = row.answerValue;
    if (row.skipped) skipped[row.questionNumber] = true;
  }

  return NextResponse.json({
    project,
    answers,
    skipped,
    answeredCount: project.answeredCount,
  });
}

export async function PUT(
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
    const parsed = saveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid intake response payload." }, { status: 400 });
    }

    const db = getDatabase();
    const qLookup = new Map(INTAKE_QUESTIONS.map((q) => [q.number, q]));

    for (const item of parsed.data.responses) {
      const def = qLookup.get(item.questionNumber);
      if (!def) continue;
      const cleanVal = sanitizeAnswerValue(item.answerValue);
      const isSkipped = Boolean(item.skipped);

      await db
        .insert(intakeResponses)
        .values({
          id: generateId("ans"),
          projectId: id,
          organizationId: auth.ctx.organizationId,
          questionNumber: def.number,
          sectionNumber: def.sectionNumber,
          answerValue: cleanVal,
          skipped: isSkipped,
          updatedByUserId: auth.ctx.userId,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: [intakeResponses.projectId, intakeResponses.questionNumber],
          set: {
            answerValue: cleanVal,
            skipped: isSkipped,
            updatedByUserId: auth.ctx.userId,
            updatedAt: new Date(),
          },
        });
    }

    // Recompute answered count & sync business profile snapshot
    const allRows = await db
      .select()
      .from(intakeResponses)
      .where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId)));

    const map: Record<number, unknown> = {};
    let answeredCount = 0;
    for (const r of allRows) {
      map[r.questionNumber] = r.answerValue;
      if (!r.skipped && isAnswered(r.answerValue)) answeredCount++;
    }

    const nextName = formatAnswerForDisplay(map[1]).trim() || project.name;
    const nextIndustry = formatAnswerForDisplay(map[3]).trim() || project.industry;
    const nextCustom =
      parsed.data.customIndustry !== undefined
        ? sanitizeText(parsed.data.customIndustry, 200) || null
        : project.customIndustry;
    const nextStatus =
      project.status === "DRAFT" && answeredCount > 2 ? "INTAKE_IN_PROGRESS" : project.status;

    await db
      .update(projects)
      .set({
        name: nextName.slice(0, 200),
        industry: nextIndustry.slice(0, 120),
        customIndustry: nextCustom,
        description: formatAnswerForDisplay(map[4]).slice(0, 2000) || project.description,
        answeredCount,
        status: nextStatus,
        updatedAt: new Date(),
      })
      .where(and(eq(projects.id, id), eq(projects.organizationId, auth.ctx.organizationId)));

    await db
      .update(businessProfiles)
      .set({
        businessName: nextName.slice(0, 200),
        ownerContact: formatAnswerForDisplay(map[2]).slice(0, 200),
        industry: (nextIndustry === "Other" && nextCustom ? nextCustom : nextIndustry).slice(0, 120),
        description: formatAnswerForDisplay(map[4]),
        mainProducts: formatAnswerForDisplay(map[5]),
        branchCount: formatAnswerForDisplay(map[6]).slice(0, 80),
        employeeCount: formatAnswerForDisplay(map[7]).slice(0, 80),
        locationTimezone: formatAnswerForDisplay(map[8]).slice(0, 200),
        websiteOrSocial: formatAnswerForDisplay(map[9]).slice(0, 300),
        updatedAt: new Date(),
      })
      .where(and(eq(businessProfiles.projectId, id), eq(businessProfiles.organizationId, auth.ctx.organizationId)));

    return NextResponse.json({ success: true, answeredCount, savedAt: new Date().toISOString() });
  } catch (err) {
    console.error("Save intake error:", err);
    return NextResponse.json({ error: "Failed to save intake responses." }, { status: 500 });
  }
}
