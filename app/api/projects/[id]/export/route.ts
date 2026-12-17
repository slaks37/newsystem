import { NextRequest, NextResponse } from "next/server";
import { and, asc, desc, eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import {
  buildArtifacts,
  businessAnalyses,
  documentAnalysis,
  intakeResponses,
  systemBlueprints,
  systemModules,
  uploadedDocuments,
} from "@/lib/db/schema";
import { requireCustomerContext, requireProjectAccess, recordHistory } from "@/lib/auth/customer";
import { BlueprintOutput, generateSystemBlueprint } from "@/lib/ai/blueprint-generator";
import { buildSpecificationPackage, createPackageZip } from "@/lib/ai/package-builder";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireCustomerContext();
  if (auth.errorResponse) return auth.errorResponse;
  const { id } = await context.params;

  const project = await requireProjectAccess(id, auth.ctx.organizationId);
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  const format = (req.nextUrl.searchParams.get("format") || "zip").toLowerCase();
  const destinationKey = req.nextUrl.searchParams.get("destination") || "google-ai-studio";

  const db = getDatabase();
  const [respRows, analyses, bpRows, docRows, docAnalyses, artifacts] = await Promise.all([
    db.select().from(intakeResponses).where(and(eq(intakeResponses.projectId, id), eq(intakeResponses.organizationId, auth.ctx.organizationId))),
    db.select().from(businessAnalyses).where(and(eq(businessAnalyses.projectId, id), eq(businessAnalyses.organizationId, auth.ctx.organizationId))).orderBy(desc(businessAnalyses.version)).limit(1),
    db.select().from(systemBlueprints).where(and(eq(systemBlueprints.projectId, id), eq(systemBlueprints.organizationId, auth.ctx.organizationId))).orderBy(desc(systemBlueprints.version)).limit(1),
    db.select().from(uploadedDocuments).where(and(eq(uploadedDocuments.projectId, id), eq(uploadedDocuments.organizationId, auth.ctx.organizationId))),
    db.select().from(documentAnalysis).where(and(eq(documentAnalysis.projectId, id), eq(documentAnalysis.organizationId, auth.ctx.organizationId))),
    db.select().from(buildArtifacts).where(and(eq(buildArtifacts.projectId, id), eq(buildArtifacts.organizationId, auth.ctx.organizationId))).orderBy(desc(buildArtifacts.createdAt)),
  ]);

  const answers: Record<number, unknown> = {};
  for (const r of respRows) answers[r.questionNumber] = r.answerValue;

  let blueprint: BlueprintOutput;
  if (bpRows.length > 0) {
    const bp = bpRows[0];
    const modRows = await db.select().from(systemModules).where(eq(systemModules.blueprintId, bp.id)).orderBy(asc(systemModules.sortOrder));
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

  const docNameMap = new Map(docRows.map((d) => [d.id, d.originalName]));
  const docSummaries = docAnalyses.map((da) => ({
    filename: docNameMap.get(da.documentId) || "Document",
    summary: da.summary,
    entities: da.extractedEntities || [],
    workflows: da.workflows || [],
    rules: da.businessRules || [],
    conflicts: da.conflicts || [],
  }));

  const latestQuick = artifacts.find((a) => a.mode === "QUICK_PROTOTYPE" && a.destinationKey === destinationKey)?.content;
  const latestComplete = artifacts.find((a) => a.mode === "COMPLETE_SYSTEM" && a.destinationKey === destinationKey)?.content;

  const pkg = buildSpecificationPackage({
    projectName: project.name,
    industry: project.industry,
    customIndustry: project.customIndustry,
    destinationKey,
    answers,
    analysis: analyses[0] || null,
    blueprint,
    documents: docSummaries,
    quickPromptOverride: latestQuick,
    completePromptOverride: latestComplete,
  });

  if (format === "files") {
    return NextResponse.json({ folderName: pkg.folderName, files: pkg.files });
  }

  if (format === "json") {
    return new NextResponse(JSON.stringify(pkg.systemJson, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="${pkg.folderName}-system.json"`,
      },
    });
  }

  const zipBuf = createPackageZip(pkg.folderName, pkg.files);
  await recordHistory({
    projectId: id,
    organizationId: auth.ctx.organizationId,
    userId: auth.ctx.userId,
    eventType: "PACKAGE_EXPORTED",
    summary: `Downloaded ${pkg.folderName}.zip (${pkg.files.length} files, ${Math.round(zipBuf.length / 1024)} KB).`,
  });

  return new NextResponse(new Uint8Array(zipBuf), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${pkg.folderName}.zip"`,
      "Content-Length": String(zipBuf.length),
    },
  });
}
