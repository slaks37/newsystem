import { eq, and } from "drizzle-orm";
import { getDatabase } from "./index";
import { ensureDatabaseInitialized } from "./init";
import {
  aiDestinations,
  businessProfiles,
  intakeQuestions,
  intakeResponses,
  intakeSections,
  projects,
  promptTemplates,
} from "./schema";
import { INTAKE_QUESTIONS, INTAKE_SECTIONS } from "@/lib/intake/questions";
import { AI_DESTINATIONS } from "@/lib/data/ai-destinations";
import { NEWSYSTEM_POC_ANSWERS, NEWSYSTEM_POC_META } from "@/lib/intake/poc-newsystem";
import { generateId, slugify } from "@/lib/security/sanitize";
import { recordHistory } from "@/lib/auth/customer";

let seededCatalog = false;

export async function ensureBuilderCatalogSeeded(): Promise<void> {
  if (seededCatalog) return;
  await ensureDatabaseInitialized();
  const db = getDatabase();

  const existingSec = await db.select({ id: intakeSections.id }).from(intakeSections).limit(1);
  if (existingSec.length === 0) {
    for (const sec of INTAKE_SECTIONS) {
      await db
        .insert(intakeSections)
        .values({
          id: `sec_${sec.number}`,
          key: sec.key,
          number: sec.number,
          title: sec.title,
          description: sec.description,
          sortOrder: sec.number,
        })
        .onConflictDoNothing();
    }

    for (const q of INTAKE_QUESTIONS) {
      await db
        .insert(intakeQuestions)
        .values({
          id: `q_${q.number}`,
          sectionId: `sec_${q.sectionNumber}`,
          number: q.number,
          code: q.code,
          prompt: q.prompt,
          helpText: q.helpText,
          example: q.example,
          fieldType: q.fieldType,
          optionsJson: q.options ?? null,
          defaultValue: q.defaultValue ?? null,
          required: Boolean(q.required),
          conditionalOnJson: (q.conditionalOn as unknown as Record<string, unknown>) ?? null,
          industriesJson: null,
          sortOrder: q.number,
        })
        .onConflictDoNothing();
    }
  }

  const existingDest = await db.select({ id: aiDestinations.id }).from(aiDestinations).limit(1);
  if (existingDest.length === 0) {
    for (let i = 0; i < AI_DESTINATIONS.length; i++) {
      const d = AI_DESTINATIONS[i];
      await db
        .insert(aiDestinations)
        .values({
          id: `dest_${d.key}`,
          key: d.key,
          name: d.name,
          tagline: d.tagline,
          description: d.description,
          officialUrl: d.officialUrl,
          setupSteps: d.setupSteps,
          promptFormat: d.promptFormat,
          packageInstructions: d.packageInstructions,
          limitations: d.limitations,
          supportsDirectBuild: d.supportsDirectBuild,
          sortOrder: i + 1,
          active: true,
        })
        .onConflictDoNothing();
    }
  }

  const existingTpl = await db.select({ id: promptTemplates.id }).from(promptTemplates).limit(1);
  if (existingTpl.length === 0) {
    await db
      .insert(promptTemplates)
      .values([
        {
          id: "tpl_quick_default",
          key: "quick-prototype-default",
          name: "Quick Prototype Prompt (Sections A–K)",
          mode: "QUICK_PROTOTYPE",
          destinationKey: "google-ai-studio",
          version: 1,
          templateBody:
            "Generates a self-contained, interactive prototype prompt optimized for Google AI Studio Build with clearly labeled sample data and simulated integrations.",
          active: true,
        },
        {
          id: "tpl_complete_default",
          key: "complete-system-default",
          name: "Complete System Prompt (Sections A–K)",
          mode: "COMPLETE_SYSTEM",
          destinationKey: "all",
          version: 1,
          templateBody:
            "Generates a production-oriented full-stack system prompt covering database schema, auth, RBAC, tenant isolation, workflows, audit logs, tests, and deployment.",
          active: true,
        },
      ])
      .onConflictDoNothing();
  }

  seededCatalog = true;
}

export async function createPocProjectForOrg(organizationId: string, userId: string) {
  await ensureDatabaseInitialized();
  const db = getDatabase();

  const existing = await db
    .select()
    .from(projects)
    .where(and(eq(projects.organizationId, organizationId), eq(projects.isSample, true)))
    .limit(1);
  if (existing.length > 0) return existing[0];

  const projectId = generateId("prj");
  const slug = `${slugify(NEWSYSTEM_POC_META.name)}-${projectId.slice(-5)}`;

  const [created] = await db
    .insert(projects)
    .values({
      id: projectId,
      organizationId,
      ownerUserId: userId,
      name: NEWSYSTEM_POC_META.name,
      slug,
      industry: NEWSYSTEM_POC_META.industry,
      customIndustry: NEWSYSTEM_POC_META.customIndustry,
      description: NEWSYSTEM_POC_META.description,
      status: "INTAKE_IN_PROGRESS",
      maturityLabel: "PROTOTYPE",
      isSample: true,
      privacyConsent: true,
      answeredCount: 70,
    })
    .returning();

  await db.insert(businessProfiles).values({
    id: generateId("bp"),
    projectId,
    organizationId,
    businessName: String(NEWSYSTEM_POC_ANSWERS[1]),
    ownerContact: String(NEWSYSTEM_POC_ANSWERS[2]),
    industry: NEWSYSTEM_POC_META.customIndustry,
    description: String(NEWSYSTEM_POC_ANSWERS[4]),
    mainProducts: String(NEWSYSTEM_POC_ANSWERS[5]),
    branchCount: String(NEWSYSTEM_POC_ANSWERS[6]),
    employeeCount: String(NEWSYSTEM_POC_ANSWERS[7]),
    locationTimezone: String(NEWSYSTEM_POC_ANSWERS[8]),
    websiteOrSocial: String(NEWSYSTEM_POC_ANSWERS[9]),
  });

  for (const q of INTAKE_QUESTIONS) {
    await db.insert(intakeResponses).values({
      id: generateId("ans"),
      projectId,
      organizationId,
      questionNumber: q.number,
      sectionNumber: q.sectionNumber,
      answerValue: NEWSYSTEM_POC_ANSWERS[q.number] ?? "",
      skipped: false,
      updatedByUserId: userId,
    });
  }

  await recordHistory({
    projectId,
    organizationId,
    userId,
    eventType: "POC_CREATED",
    summary: "Created flagship sample project 'NewSystem Built With NewSystem' with all 70 intake answers pre-populated.",
  });

  return created;
}
