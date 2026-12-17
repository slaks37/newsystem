import { NextRequest, NextResponse } from "next/server";
import { and, asc, desc, eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import {
  businessAnalyses,
  generationRuns,
  intakeResponses,
  projects,
  systemBlueprints,
  systemModules,
} from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordHistory } from "@/lib/auth/customer";
import { generateSystemBlueprint } from "@/lib/ai/blueprint-generator";
import { generateId } from "@/lib/security/sanitize";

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
  const rows = await db
    .select()
    .from(systemBlueprints)
    .where(and(eq(systemBlueprints.projectId, id), eq(systemBlueprints.organizationId, auth.ctx.organizationId)))
    .orderBy(desc(systemBlueprints.version));

  const latest = rows[0] || null;
  const modules = latest
    ? await db
        .select()
        .from(systemModules)
        .where(eq(systemModules.blueprintId, latest.id))
        .orderBy(asc(systemModules.sortOrder))
    : [];

  return NextResponse.json({ blueprint: latest, modules, versions: rows.map((r) => ({ id: r.id, version: r.version, status: r.status, createdAt: r.createdAt })) });
}

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  const db = getDatabase();
  const runId = generateId("run");
  const started = Date.now();

  await db.insert(generationRuns).values({
    id: runId,
    projectId: id,
    organizationId: auth.ctx.organizationId,
    userId: auth.ctx.userId,
    runType: "BLUEPRINT",
    status: "RUNNING",
  });

  try {
    const [respRows, analyses, prev] = await Promise.all([
      db.select().from(intakeResponses).where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId))),
      db.select().from(businessAnalyses).where(and(eq(businessAnalyses.projectId, id), eq(businessAnalyses.organizationId, auth.ctx.organizationId))).orderBy(desc(businessAnalyses.version)).limit(1),
      db.select({ version: systemBlueprints.version }).from(systemBlueprints).where(eq(systemBlueprints.projectId, id)).orderBy(desc(systemBlueprints.version)).limit(1),
    ]);

    const answers: Record<number, unknown> = {};
    for (const r of respRows) answers[r.questionNumber] = r.answerValue;

    const generated = generateSystemBlueprint({
      projectName: project.name,
      industry: project.industry,
      customIndustry: project.customIndustry,
      answers,
      analysis: analyses[0] || null,
    });

    const nextVersion = (prev[0]?.version || 0) + 1;
    const blueprintId = generateId("sbp");

    const [saved] = await db
      .insert(systemBlueprints)
      .values({
        id: blueprintId,
        projectId: id,
        organizationId: auth.ctx.organizationId,
        version: nextVersion,
        status: "DRAFT",
        brd: generated.brd as unknown as Record<string, unknown>,
        architecture: generated.architecture as unknown as Record<string, unknown>,
        databaseSchema: generated.databaseSchema as unknown[],
        erModel: generated.erModel as unknown[],
        rolesPermissions: generated.rolesPermissions as unknown[],
        uiUxBlueprint: generated.uiUxBlueprint as unknown as Record<string, unknown>,
        navigation: generated.navigation as unknown[],
        workflows: generated.workflows as unknown[],
        apiRequirements: generated.apiRequirements as unknown[],
        integrations: generated.integrations as unknown[],
        securityArchitecture: generated.securityArchitecture as unknown as Record<string, unknown>,
        reporting: generated.reporting as unknown[],
        testingRequirements: generated.testingRequirements as unknown as Record<string, unknown>,
        roadmap: generated.roadmap as unknown[],
        providerUsed: generated.providerUsed,
      })
      .returning();

    const insertedModules = [];
    for (let i = 0; i < generated.modules.length; i++) {
      const m = generated.modules[i];
      const [modRow] = await db
        .insert(systemModules)
        .values({
          id: generateId("mod"),
          blueprintId,
          projectId: id,
          organizationId: auth.ctx.organizationId,
          name: m.name,
          slug: m.slug,
          purpose: m.purpose,
          usersJson: m.users,
          featuresJson: m.features,
          inputsJson: m.inputs,
          outputsJson: m.outputs,
          businessRulesJson: m.businessRules,
          dependenciesJson: m.dependencies,
          acceptanceCriteriaJson: m.acceptanceCriteria,
          priority: m.priority,
          sortOrder: i + 1,
        })
        .returning();
      insertedModules.push(modRow);
    }

    await db
      .update(generationRuns)
      .set({
        status: "COMPLETED",
        provider: "deterministic",
        model: "newsystem-blueprint-engine-v2",
        durationMs: Date.now() - started,
        completedAt: new Date(),
      })
      .where(eq(generationRuns.id, runId));

    await recordHistory({
      projectId: id,
      organizationId: auth.ctx.organizationId,
      userId: auth.ctx.userId,
      eventType: "BLUEPRINT_GENERATED",
      summary: `Generated System Blueprint v${nextVersion} with ${insertedModules.length} modules and ${generated.databaseSchema.length} tables.`,
      version: nextVersion,
    });

    return NextResponse.json({ blueprint: saved, modules: insertedModules }, { status: 201 });
  } catch (err) {
    await db
      .update(generationRuns)
      .set({
        status: "FAILED",
        errorMessage: err instanceof Error ? err.message : "Unknown error",
        durationMs: Date.now() - started,
        completedAt: new Date(),
      })
      .where(eq(generationRuns.id, runId));
    return NextResponse.json({ error: "Failed to generate system blueprint." }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  try {
    const body = await req.json();
    const blueprintId = typeof body.blueprintId === "string" ? body.blueprintId : null;
    if (!blueprintId) return NextResponse.json({ error: "blueprintId is required." }, { status: 400 });

    const db = getDatabase();
    const updatePayload: Record<string, unknown> = { updatedAt: new Date() };

    if (body.status === "APPROVED" || body.status === "DRAFT") {
      updatePayload.status = body.status;
      updatePayload.approvedAt = body.status === "APPROVED" ? new Date() : null;
    }
    if (body.brd && typeof body.brd === "object") updatePayload.brd = body.brd;
    if (body.architecture && typeof body.architecture === "object") updatePayload.architecture = body.architecture;
    if (body.securityArchitecture && typeof body.securityArchitecture === "object") {
      updatePayload.securityArchitecture = body.securityArchitecture;
    }

    const [updated] = await db
      .update(systemBlueprints)
      .set(updatePayload)
      .where(
        and(
          eq(systemBlueprints.id, blueprintId),
          eq(systemBlueprints.projectId, id),
          eq(systemBlueprints.organizationId, auth.ctx.organizationId)
        )
      )
      .returning();

    if (!updated) return NextResponse.json({ error: "Blueprint not found." }, { status: 404 });

    if (body.status === "APPROVED") {
      await db
        .update(projects)
        .set({ status: "BLUEPRINT_APPROVED", updatedAt: new Date() })
        .where(eq(projects.id, id));
      await recordHistory({
        projectId: id,
        organizationId: auth.ctx.organizationId,
        userId: auth.ctx.userId,
        eventType: "BLUEPRINT_APPROVED",
        summary: `Approved System Blueprint v${updated.version}.`,
        version: updated.version,
      });
    }

    return NextResponse.json({ blueprint: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update blueprint." }, { status: 500 });
  }
}
