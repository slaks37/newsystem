import { NextRequest, NextResponse } from "next/server";
import { and, asc, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDatabase } from "@/lib/db";
import {
  buildArtifacts,
  businessAnalyses,
  generationHistory,
  generationRuns,
  intakeResponses,
  projects,
  systemBlueprints,
  systemModules,
} from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordHistory } from "@/lib/auth/customer";
import { BlueprintOutput, generateSystemBlueprint } from "@/lib/ai/blueprint-generator";
import { generateBuildPrompt } from "@/lib/ai/prompt-generator";
import { getAiDestination } from "@/lib/data/ai-destinations";
import { generateId } from "@/lib/security/sanitize";

const generatePromptSchema = z.object({
  mode: z.enum(["QUICK_PROTOTYPE", "COMPLETE_SYSTEM"]),
  destinationKey: z.string().min(1).max(60).default("google-ai-studio"),
});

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
  const [artifacts, history] = await Promise.all([
    db
      .select()
      .from(buildArtifacts)
      .where(and(eq(buildArtifacts.projectId, id), eq(buildArtifacts.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(buildArtifacts.createdAt)),
    db
      .select()
      .from(generationHistory)
      .where(and(eq(generationHistory.projectId, id), eq(generationHistory.organizationId, auth.ctx.organizationId)))
      .orderBy(desc(generationHistory.createdAt))
      .limit(25),
  ]);

  return NextResponse.json({ artifacts, history });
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

  const body = await req.json();
  const parsed = generatePromptSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid prompt generation payload." }, { status: 400 });
  }

  const { mode, destinationKey } = parsed.data;
  const dest = getAiDestination(destinationKey);
  const db = getDatabase();
  const runId = generateId("run");
  const started = Date.now();

  await db.insert(generationRuns).values({
    id: runId,
    projectId: id,
    organizationId: auth.ctx.organizationId,
    userId: auth.ctx.userId,
    runType: mode === "QUICK_PROTOTYPE" ? "PROMPT_QUICK" : "PROMPT_COMPLETE",
    status: "RUNNING",
    metadata: { destinationKey: dest.key },
  });

  try {
    const [respRows, analyses, bpRows, prevArtifacts] = await Promise.all([
      db.select().from(intakeResponses).where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId))),
      db.select().from(businessAnalyses).where(and(eq(businessAnalyses.projectId, id), eq(businessAnalyses.organizationId, auth.ctx.organizationId))).orderBy(desc(businessAnalyses.version)).limit(1),
      db.select().from(systemBlueprints).where(and(eq(systemBlueprints.projectId, id), eq(systemBlueprints.organizationId, auth.ctx.organizationId))).orderBy(desc(systemBlueprints.version)).limit(1),
      db
        .select({ version: buildArtifacts.version })
        .from(buildArtifacts)
        .where(and(eq(buildArtifacts.projectId, id), eq(buildArtifacts.mode, mode)))
        .orderBy(desc(buildArtifacts.version))
        .limit(1),
    ]);

    const answers: Record<number, unknown> = {};
    for (const r of respRows) answers[r.questionNumber] = r.answerValue;

    let blueprint: BlueprintOutput;
    let blueprintVersion = 1;

    if (bpRows.length > 0) {
      const bp = bpRows[0];
      blueprintVersion = bp.version;
      const modRows = await db
        .select()
        .from(systemModules)
        .where(eq(systemModules.blueprintId, bp.id))
        .orderBy(asc(systemModules.sortOrder));

      blueprint = {
        brd: bp.brd as BlueprintOutput["brd"],
        architecture: bp.architecture as BlueprintOutput["architecture"],
        modules: modRows.map((m) => ({
          name: m.name,
          slug: m.slug,
          purpose: m.purpose,
          users: m.usersJson || [],
          features: m.featuresJson || [],
          inputs: m.inputsJson || [],
          outputs: m.outputsJson || [],
          businessRules: m.businessRulesJson || [],
          dependencies: m.dependenciesJson || [],
          acceptanceCriteria: m.acceptanceCriteriaJson || [],
          priority: (m.priority as "CORE" | "HIGH" | "PHASE_2") || "CORE",
        })),
        databaseSchema: bp.databaseSchema as BlueprintOutput["databaseSchema"],
        erModel: bp.erModel as BlueprintOutput["erModel"],
        rolesPermissions: bp.rolesPermissions as BlueprintOutput["rolesPermissions"],
        uiUxBlueprint: bp.uiUxBlueprint as BlueprintOutput["uiUxBlueprint"],
        navigation: bp.navigation as BlueprintOutput["navigation"],
        workflows: bp.workflows as BlueprintOutput["workflows"],
        apiRequirements: bp.apiRequirements as BlueprintOutput["apiRequirements"],
        integrations: bp.integrations as BlueprintOutput["integrations"],
        securityArchitecture: bp.securityArchitecture as BlueprintOutput["securityArchitecture"],
        reporting: bp.reporting as BlueprintOutput["reporting"],
        testingRequirements: bp.testingRequirements as BlueprintOutput["testingRequirements"],
        roadmap: bp.roadmap as BlueprintOutput["roadmap"],
        providerUsed: bp.providerUsed,
      };
    } else {
      blueprint = generateSystemBlueprint({
        projectName: project.name,
        industry: project.industry,
        customIndustry: project.customIndustry,
        answers,
        analysis: analyses[0] || null,
      });
    }

    const content = generateBuildPrompt({
      mode,
      destinationKey: dest.key,
      projectName: project.name,
      industry: project.industry,
      customIndustry: project.customIndustry,
      answers,
      analysis: analyses[0] || null,
      blueprint,
    });

    const nextVersion = (prevArtifacts[0]?.version || 0) + 1;
    const artifactId = generateId("art");
    const title = `${mode === "QUICK_PROTOTYPE" ? "Quick Prototype" : "Complete System"} Prompt — ${dest.name} (v${nextVersion})`;

    const [saved] = await db
      .insert(buildArtifacts)
      .values({
        id: artifactId,
        projectId: id,
        organizationId: auth.ctx.organizationId,
        blueprintVersion,
        mode,
        destinationKey: dest.key,
        version: nextVersion,
        title,
        content,
        metadata: {
          wordCount: content.split(/\s+/).filter(Boolean).length,
          charCount: content.length,
          destinationName: dest.name,
        },
      })
      .returning();

    await db
      .update(projects)
      .set({ status: "GENERATED", updatedAt: new Date() })
      .where(eq(projects.id, id));

    await db
      .update(generationRuns)
      .set({
        status: "COMPLETED",
        provider: "deterministic",
        model: "newsystem-prompt-compiler-v2",
        durationMs: Date.now() - started,
        completedAt: new Date(),
      })
      .where(eq(generationRuns.id, runId));

    await recordHistory({
      projectId: id,
      organizationId: auth.ctx.organizationId,
      userId: auth.ctx.userId,
      eventType: mode === "QUICK_PROTOTYPE" ? "QUICK_PROMPT_GENERATED" : "COMPLETE_PROMPT_GENERATED",
      summary: `Generated ${title}.`,
      artifactId,
      version: nextVersion,
    });

    return NextResponse.json({ artifact: saved }, { status: 201 });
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
    return NextResponse.json({ error: "Failed to generate build prompt." }, { status: 500 });
  }
}
