import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import {
  businessAnalyses,
  documentAnalysis,
  generationRuns,
  intakeResponses,
  projects,
  uploadedDocuments,
} from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordHistory } from "@/lib/auth/customer";
import { generateBusinessAnalysis } from "@/lib/ai/business-analyzer";
import { generateId } from "@/lib/security/sanitize";
import { checkRateLimit } from "@/lib/security/rate-limit";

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
    .from(businessAnalyses)
    .where(and(eq(businessAnalyses.projectId, id), eq(businessAnalyses.organizationId, auth.ctx.organizationId)))
    .orderBy(desc(businessAnalyses.version));

  return NextResponse.json({ latest: rows[0] || null, versions: rows });
}

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const rl = checkRateLimit(`gen:${auth.ctx.organizationId}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Rate limit reached. Please wait a moment." }, { status: 429 });
  }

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
    runType: "BUSINESS_ANALYSIS",
    status: "RUNNING",
  });

  try {
    const [respRows, docRows, docAnalyses, prev] = await Promise.all([
      db.select().from(intakeResponses).where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId))),
      db.select().from(uploadedDocuments).where(and(eq(uploadedDocuments.projectId, id), eq(uploadedDocuments.organizationId, auth.ctx.organizationId))),
      db.select().from(documentAnalysis).where(and(eq(documentAnalysis.projectId, id), eq(documentAnalysis.organizationId, auth.ctx.organizationId))),
      db.select({ version: businessAnalyses.version }).from(businessAnalyses).where(eq(businessAnalyses.projectId, id)).orderBy(desc(businessAnalyses.version)).limit(1),
    ]);

    const answers: Record<number, unknown> = {};
    for (const r of respRows) answers[r.questionNumber] = r.answerValue;

    const docNameMap = new Map(docRows.map((d) => [d.id, d.originalName]));
    const docSummaries = docAnalyses.map((da) => ({
      filename: docNameMap.get(da.documentId) || "Document",
      summary: da.summary,
      entities: da.extractedEntities || [],
      workflows: da.workflows || [],
      rules: da.businessRules || [],
      conflicts: da.conflicts || [],
    }));

    const result = await generateBusinessAnalysis({
      projectName: project.name,
      industry: project.industry,
      customIndustry: project.customIndustry,
      answers,
      documents: docSummaries,
    });

    const nextVersion = (prev[0]?.version || 0) + 1;
    const analysisId = generateId("bana");

    const [saved] = await db
      .insert(businessAnalyses)
      .values({
        id: analysisId,
        projectId: id,
        organizationId: auth.ctx.organizationId,
        version: nextVersion,
        status: "DRAFT",
        summary: result.summary,
        businessModel: result.businessModel,
        operationalStructure: result.operationalStructure,
        confirmedInfo: result.confirmedInfo,
        userAssumptions: result.userAssumptions,
        aiRecommendations: result.aiRecommendations,
        missingInfo: result.missingInfo,
        conflictingInfo: result.conflictingInfo,
        clarifyingQuestions: result.clarifyingQuestions,
        painPoints: result.painPoints,
        automationOpportunities: result.automationOpportunities,
        reportingNeeds: result.reportingNeeds,
        integrationNeeds: result.integrationNeeds,
        securityConstraints: result.securityConstraints,
        providerUsed: result.providerUsed,
      })
      .returning();

    await db
      .update(projects)
      .set({ status: "ANALYZED", updatedAt: new Date() })
      .where(eq(projects.id, id));

    const [provider, model] = result.providerUsed.split(":");
    await db
      .update(generationRuns)
      .set({
        status: "COMPLETED",
        provider: provider || "deterministic",
        model: model || result.providerUsed,
        durationMs: Date.now() - started,
        completedAt: new Date(),
      })
      .where(eq(generationRuns.id, runId));

    await recordHistory({
      projectId: id,
      organizationId: auth.ctx.organizationId,
      userId: auth.ctx.userId,
      eventType: "ANALYSIS_GENERATED",
      summary: `Generated Business Analysis v${nextVersion} (${result.providerUsed}).`,
      version: nextVersion,
    });

    return NextResponse.json({ analysis: saved }, { status: 201 });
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
    return NextResponse.json({ error: "Failed to run business analysis." }, { status: 500 });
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

  const body = await req.json();
  const analysisId = typeof body.analysisId === "string" ? body.analysisId : null;
  if (!analysisId) return NextResponse.json({ error: "analysisId is required." }, { status: 400 });

  const db = getDatabase();
  const [updated] = await db
    .update(businessAnalyses)
    .set({
      status: body.status === "APPROVED" ? "APPROVED" : "DRAFT",
      approvedAt: body.status === "APPROVED" ? new Date() : null,
    })
    .where(
      and(
        eq(businessAnalyses.id, analysisId),
        eq(businessAnalyses.projectId, id),
        eq(businessAnalyses.organizationId, auth.ctx.organizationId)
      )
    )
    .returning();

  if (!updated) return NextResponse.json({ error: "Analysis not found." }, { status: 404 });

  if (updated.status === "APPROVED") {
    await recordHistory({
      projectId: id,
      organizationId: auth.ctx.organizationId,
      userId: auth.ctx.userId,
      eventType: "ANALYSIS_APPROVED",
      summary: `Approved Business Analysis v${updated.version}.`,
      version: updated.version,
    });
  }

  return NextResponse.json({ analysis: updated });
}
