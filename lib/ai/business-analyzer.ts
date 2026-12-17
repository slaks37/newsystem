import {
  AnswerMap,
  INTAKE_QUESTIONS,
  formatAnswerForDisplay,
} from "@/lib/intake/questions";
import { isAnswered } from "@/lib/security/sanitize";
import { runExternalAiCompletion } from "./provider";

export interface BusinessAnalysisOutput {
  summary: string;
  businessModel: string;
  operationalStructure: string;
  confirmedInfo: string[];
  userAssumptions: string[];
  aiRecommendations: string[];
  missingInfo: string[];
  conflictingInfo: string[];
  clarifyingQuestions: string[];
  painPoints: string[];
  automationOpportunities: string[];
  reportingNeeds: string[];
  integrationNeeds: string[];
  securityConstraints: string[];
  providerUsed: string;
}

export interface DocumentFindingSummary {
  filename: string;
  summary: string;
  entities: string[];
  workflows: string[];
  rules: string[];
  conflicts: string[];
}

function getStr(answers: AnswerMap, q: number, fallback = ""): string {
  const formatted = formatAnswerForDisplay(answers[q]);
  return formatted.trim() || fallback;
}

function getList(answers: AnswerMap, q: number): string[] {
  const v = answers[q];
  if (Array.isArray(v)) return v.map(String).filter(Boolean);
  if (typeof v === "string" && v.trim()) {
    return v
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export async function generateBusinessAnalysis(params: {
  projectName: string;
  industry: string;
  customIndustry?: string | null;
  answers: AnswerMap;
  documents?: DocumentFindingSummary[];
}): Promise<BusinessAnalysisOutput> {
  const { answers, projectName } = params;
  const effectiveIndustry =
    params.industry === "Other" && params.customIndustry
      ? params.customIndustry
      : getStr(answers, 3, params.industry || "General Business");

  const businessName = getStr(answers, 1, projectName);
  const owner = getStr(answers, 2);
  const desc = getStr(answers, 4);
  const products = getStr(answers, 5);
  const branches = getStr(answers, 6);
  const employees = getStr(answers, 7);
  const location = getStr(answers, 8);
  const whyNow = getStr(answers, 10);
  const problems = getStr(answers, 11);
  const goals = getStr(answers, 13);
  const urgent = getStr(answers, 15);
  const e2e = getStr(answers, 16);
  const manual = getStr(answers, 22);
  const depts = getStr(answers, 23);
  const roles = getStr(answers, 24);
  const essentials = getList(answers, 29);
  const reports = getStr(answers, 31);
  const approvals = getStr(answers, 34);
  const automate = getStr(answers, 35);
  const channels = getList(answers, 45);
  const payment = getStr(answers, 46);
  const accounting = getStr(answers, 47);
  const wantsAi = getStr(answers, 48);
  const aiTasks = getStr(answers, 49);
  const devices = getList(answers, 51);
  const mobile = getStr(answers, 52);
  const offline = getStr(answers, 53);
  const multiBranch = getStr(answers, 54);
  const portal = getStr(answers, 55);
  const confidential = getStr(answers, 58);
  const auditLogs = getStr(answers, 60);
  const txApproval = getStr(answers, 61);
  const regulations = getStr(answers, 62);
  const retention = getStr(answers, 63);
  const timeline = getStr(answers, 70);

  const answeredCount = INTAKE_QUESTIONS.filter((q) => isAnswered(answers[q.number])).length;

  // Build deterministic core first (guarantees 100% factual grounding and zero hallucination)
  const confirmedInfo: string[] = [];
  const userAssumptions: string[] = [];
  const missingInfo: string[] = [];
  const conflictingInfo: string[] = [];
  const clarifyingQuestions: string[] = [];

  for (const q of INTAKE_QUESTIONS) {
    if (isAnswered(answers[q.number])) {
      const val = formatAnswerForDisplay(answers[q.number]);
      const isDefault =
        q.defaultValue !== undefined &&
        formatAnswerForDisplay(q.defaultValue) === val;
      if (isDefault) {
        userAssumptions.push(`[${q.code}] Using recommended default: ${val}`);
      } else if ([1, 2, 3, 4, 5, 6, 7, 10, 11, 15, 16, 23, 24, 29, 34, 46, 54, 58, 60, 67, 70].includes(q.number)) {
        confirmedInfo.push(`[${q.code}] ${q.prompt.replace(/\?$/, "")}: ${val.slice(0, 220)}`);
      }
    } else if ([1, 2, 3, 4, 11, 15, 16, 24, 29, 31, 58, 70].includes(q.number)) {
      missingInfo.push(`[${q.code}] ${q.prompt} — not answered yet.`);
      clarifyingQuestions.push(`(${q.code}) ${q.prompt}`);
    }
  }

  // Document findings
  for (const doc of params.documents || []) {
    confirmedInfo.push(`[DOC: ${doc.filename}] ${doc.summary.slice(0, 200)}`);
    for (const c of doc.conflicts) conflictingInfo.push(`[DOC: ${doc.filename}] ${c}`);
  }

  // Conflict detection
  if (offline.includes("Full offline-first") && mobile.includes("Desktop web only")) {
    conflictingInfo.push("Q52 selects 'Desktop web only' while Q53 requires 'Full offline-first'. Confirm whether offline support is needed on mobile/tablet counters as well.");
  }
  if (branches.includes("2–5") || branches.includes("6–20") || branches.includes("21+")) {
    if (multiBranch.includes("Single branch")) {
      conflictingInfo.push(`Q06 lists "${branches}" while Q54 selects "Single branch / single team". Confirm whether branch-level data separation is needed.`);
    }
  }
  if (confidential && auditLogs === "No") {
    conflictingInfo.push("Q58 lists confidential data while Q60 disables audit logs. For accountability and privacy compliance, basic or full audit logging is strongly recommended.");
  }
  if (timeline.includes("2–4 weeks") && essentials.length >= 8) {
    conflictingInfo.push(`Q70 targets an urgent 2–4 week rollout while Q29 selects ${essentials.length} essential modules. Recommend phasing the release into a Quick Prototype + Core MVP first.`);
  }
  if (approvals && txApproval.includes("No, trusted staff")) {
    conflictingInfo.push("Q34 describes required approval workflows while Q61 says transactions do not require approval. Confirm which specific actions need manager sign-off.");
  }

  const aiRecommendations: string[] = [
    `Start with a **Quick Prototype** in Google AI Studio Build focused on "${urgent || essentials.slice(0, 3).join(", ") || "core order/record workflow"}" to validate screens with your team before building the full backend.`,
    "Keep all external integrations (WhatsApp, payment gateways, accounting exports) clearly labeled as mocked/simulated until real API credentials are stored securely on the server.",
    multiBranch.includes("Single")
      ? "Include a branch_id/organization_id column early in the database schema so expanding to a second branch later does not require a rewrite."
      : "Enforce strict tenant/branch-scoped queries and role-based access control (RBAC) on every API endpoint and file upload.",
    "Maintain immutable audit logs for status transitions, cancellations, discounts, and role changes.",
  ];
  if (getStr(answers, 36).startsWith("Yes")) {
    aiRecommendations.push("Include CSV/Excel import and export helpers so staff can smoothly migrate from existing spreadsheets.");
  }
  if (wantsAi.startsWith("Yes")) {
    aiRecommendations.push("Keep the in-app AI assistant read-only or human-approved for state-changing actions (never auto-post financial changes without confirmation).");
  }

  const painPoints = [
    ...problems.split(/[\n.;]+/).map((s) => s.trim()).filter((s) => s.length > 4),
    ...manual.split(/[\n.;]+/).map((s) => s.trim()).filter((s) => s.length > 4).map((s) => `Manual process: ${s}`),
  ].slice(0, 12);

  const automationOpportunities = [
    ...automate.split(/[\n.;]+/).map((s) => s.trim()).filter((s) => s.length > 4),
    ...(wantsAi.startsWith("Yes") && aiTasks ? [`AI-assisted: ${aiTasks.slice(0, 200)}`] : []),
  ].slice(0, 10);

  const reportingNeeds = reports
    ? reports.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean)
    : ["Daily operational summary dashboard", "Activity & exception log"];

  const integrationNeeds = [
    ...(channels.length > 0 ? [`Messaging: ${channels.join(", ")}`] : []),
    ...(payment && !payment.includes("Not needed") ? [`Payments: ${payment}`] : []),
    ...(accounting && accounting.toLowerCase() !== "none" ? [`Accounting/ERP: ${accounting}`] : []),
    ...(getStr(answers, 44) && !getStr(answers, 44).includes("None") ? [`Email/Calendar: ${getStr(answers, 44)}`] : []),
    ...(portal && !portal.includes("No external") ? [`External Portal: ${portal}`] : []),
  ];

  const securityConstraints = [
    ...(confidential ? [`Confidential assets: ${confidential.slice(0, 220)}`] : ["Protect customer PII, financial totals, and credentials."]),
    `Audit logs: ${auditLogs || "Recommended default (full immutable audit logs)"}`,
    `Transaction approvals: ${txApproval || "Threshold-based approvals"}`,
    `Compliance/standards: ${regulations || "Standard privacy (consent, RBAC, export/delete)"}`,
    `Data retention: ${retention || "5 years (recommended)"}`,
  ];

  const base: BusinessAnalysisOutput = {
    summary: `${businessName} operates in **${effectiveIndustry}**${location ? ` (${location})` : ""} with ${employees || "an unspecified team size"} across ${branches || "its operating site(s)"}. ${answeredCount} of 70 intake questions have been answered. Primary driver: ${whyNow || goals || "replace fragmented manual work with a tailored business system"}. Most urgent need: ${urgent || "core operational workflow & visibility"}.`,
    businessModel: desc || `${businessName} delivers ${products || effectiveIndustry + " products/services"}. (Add more detail in Q04–Q05 for a richer specification.)`,
    operationalStructure: `Departments: ${depts || "Not yet listed (Q23)"}. Roles: ${roles || "Not yet listed (Q24)"}. End-to-end flow: ${e2e || "Not yet described (Q16)"}. Devices: ${devices.join(", ") || "Desktop & Mobile web"}.`,
    confirmedInfo: confirmedInfo.length > 0 ? confirmedInfo : ["No specific business details answered beyond project name yet."],
    userAssumptions,
    aiRecommendations,
    missingInfo,
    conflictingInfo,
    clarifyingQuestions: clarifyingQuestions.slice(0, 10),
    painPoints: painPoints.length > 0 ? painPoints : ["No specific pain points entered yet (see Q11 and Q22)."],
    automationOpportunities: automationOpportunities.length > 0 ? automationOpportunities : ["Digitalize manual intake, status tracking, and summary reporting (see Q35)."],
    reportingNeeds,
    integrationNeeds: integrationNeeds.length > 0 ? integrationNeeds : ["No external integrations requested yet; start with internal workflows and CSV export."],
    securityConstraints,
    providerUsed: "deterministic:newsystem-rule-engine-v2",
  };

  // Optional external LLM enrichment (keeps strict honesty & JSON schema)
  const aiRes = await runExternalAiCompletion({
    jsonMode: true,
    system: `You are a Principal Business Analyst at NewSystem. Refine the draft business analysis into crisp, executive-ready English without inventing facts or processes not present in the provided answers. Preserve strict separation between confirmedInfo, userAssumptions, aiRecommendations, missingInfo, and conflictingInfo. Return valid JSON matching the exact keys of the input draft (excluding providerUsed).`,
    user: JSON.stringify({
      businessName,
      industry: effectiveIndustry,
      owner,
      answeredCount,
      draft: base,
    }),
  });

  if (aiRes) {
    try {
      const parsed = JSON.parse(aiRes.text);
      return {
        ...base,
        summary: typeof parsed.summary === "string" ? parsed.summary : base.summary,
        businessModel: typeof parsed.businessModel === "string" ? parsed.businessModel : base.businessModel,
        operationalStructure: typeof parsed.operationalStructure === "string" ? parsed.operationalStructure : base.operationalStructure,
        aiRecommendations: Array.isArray(parsed.aiRecommendations) ? parsed.aiRecommendations.map(String) : base.aiRecommendations,
        clarifyingQuestions: Array.isArray(parsed.clarifyingQuestions) ? parsed.clarifyingQuestions.map(String) : base.clarifyingQuestions,
        providerUsed: `${aiRes.provider}:${aiRes.model}`,
      };
    } catch {
      // Keep deterministic base
    }
  }

  return base;
}
