import occupations from "./occupations.json";
import { jobTitleId } from "./job-language";
import { specialists } from "./specialists";
import type { Agent } from "./agents";
export type Occupation = (typeof occupations)[number];
export const attribution =
  "Job profile adapted from the O*NET® 31.1 Database (https://www.onetcenter.org/database.html) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). NewSystem selected highlights and added search terms and interview guides. USDOL/ETA has not approved, endorsed or tested these changes. O*NET® is a trademark of USDOL/ETA.";
type Guide = [
  name: string,
  category: Agent["category"],
  task: string,
  focus: string,
  question: string,
  deliverable: string,
];
export const families: Record<string, Guide> = {
  11: [
    "Management",
    "Strategy",
    "a decision for your team",
    "Decision memo",
    "Which tradeoff needs a decision and who can approve it?",
    "compare options, resource limits, risks and a dated review point",
  ],
  13: [
    "Business & finance",
    "Finance",
    "a business review",
    "Reconcile evidence",
    "Which totals or business assumptions need independent checks?",
    "reconcile source periods and definitions, list exceptions and prepare reviewer questions",
  ],
  15: [
    "Computing & mathematics",
    "Development",
    "a requirements review",
    "Clarify scope",
    "Which user need or data assumption is easiest to misunderstand?",
    "outline requirements, sample inputs, expected outcomes, limitations and acceptance criteria",
  ],
  17: [
    "Architecture & engineering",
    "Design",
    "a design review",
    "Review comments",
    "Which version and stakeholder comments belong in the review?",
    "log requirements, version differences, unresolved comments and designated signatories",
  ],
  19: [
    "Life, physical & social sciences",
    "Research",
    "a research summary",
    "Evidence summary",
    "Which published findings should a nontechnical audience understand?",
    "summarize public findings, uncertainty and source dates for a nontechnical audience without procedures",
  ],
  21: [
    "Community & social services",
    "Support",
    "a service directory",
    "Referral information",
    "Which published services and access criteria need checking?",
    "list verified service descriptions, access information, referral contacts and details to reconfirm",
  ],
  23: [
    "Legal services",
    "Writing",
    "a document index",
    "Organize records",
    "Which document dates or versions are disputed?",
    "index redacted records by date and source and prepare unresolved questions for counsel",
  ],
  25: [
    "Education & libraries",
    "Education",
    "a learning session",
    "Plan a lesson",
    "What should the learner demonstrate without assistance?",
    "sequence a learning objective, example, guided activity, accessible alternative and exit check",
  ],
  27: [
    "Arts, media & sports",
    "Design",
    "a creative brief",
    "Production schedule",
    "Which audience, assets and approvals are already confirmed?",
    "build a production calendar with audience, deliverables, rights checks and feedback milestones",
  ],
  29: [
    "Healthcare practitioners",
    "Productivity",
    "an administrative handover",
    "Organize handover",
    "Which nonclinical updates need acknowledgment from the next team?",
    "organize anonymous scheduling and documentation issues for authorized staff, excluding medical advice",
  ],
  31: [
    "Healthcare support",
    "Support",
    "a service schedule",
    "Schedule support",
    "What support coverage has already been approved?",
    "map nonclinical requests to available slots, missing confirmations and staff review",
  ],
  33: [
    "Protective services",
    "Writing",
    "a public-facing update",
    "Draft notice",
    "Which facts have been cleared for public release?",
    "write a non-sensitive notice using approved facts, review roles and public contact channels",
  ],
  35: [
    "Food preparation & service",
    "Operations",
    "a service shift",
    "Plan coverage",
    "When do bookings peak and which stations need support?",
    "map bookings to staffing windows, service roles and gaps for the shift lead",
  ],
  37: [
    "Cleaning & grounds",
    "Operations",
    "a service checklist",
    "Check completion",
    "Which zones need sign-off and when are they available?",
    "build a zone calendar with service windows, completion evidence and unresolved requests",
  ],
  39: [
    "Personal care & service",
    "Support",
    "an appointment list",
    "Manage appointments",
    "Which time windows and preferences have been confirmed?",
    "draft a booking log, availability check, confirmation message and cancellation follow-up",
  ],
  41: [
    "Sales & retail",
    "Sales",
    "a buyer conversation",
    "Prepare outreach",
    "Which purchase question did the buyer leave open?",
    "draft a consent-aware follow-up with evidence, unresolved objections and a next step",
  ],
  43: [
    "Office & administration",
    "Productivity",
    "an administrative queue",
    "Triage requests",
    "Which requests have a deadline or missing attachment?",
    "sort requests by confirmed due date, missing records, reviewer and acknowledgment status",
  ],
  45: [
    "Agriculture, fishing & forestry",
    "Operations",
    "a seasonal work calendar",
    "Plan resources",
    "What timing and staffing commitments are already approved?",
    "map confirmed seasonal windows, staffing needs, supplier dates and reporting milestones",
  ],
  47: [
    "Construction & extraction",
    "Operations",
    "a progress report",
    "Track milestones",
    "What was signed off and what is waiting for inspection?",
    "compare planned and reported progress by milestone and log outstanding approvals for the site lead",
  ],
  49: [
    "Installation & maintenance",
    "Operations",
    "a service ticket log",
    "Track tickets",
    "Which service dates and technician assignments are confirmed?",
    "organize service requests by asset alias, authorized owner, appointment and unresolved sign-off",
  ],
  51: [
    "Production",
    "Operations",
    "an output report",
    "Review throughput",
    "What were the planned and accepted quantities for this period?",
    "compare planned and accepted volume, separate rework and document unknown causes for review",
  ],
  53: [
    "Transportation & logistics",
    "Operations",
    "a delivery handover",
    "Check commitments",
    "Which pickup windows or receipt confirmations are still open?",
    "list anonymous consignment references, promised windows, exceptions and customer update drafts",
  ],
  55: [
    "Military occupations",
    "Writing",
    "a civilian career transition",
    "Translate experience",
    "Which publicly shareable responsibilities fit your civilian goal?",
    "draft a civilian skills summary from non-sensitive examples, excluding tactical and operational details",
  ],
};
export const local: Record<string, string> = {
  "11-1021":
    "manajer operasional kepala cabang kepala operasional general manager",
  "11-3121": "hr hrd personalia manajer sdm kepala sumber daya manusia",
  "11-2021": "pemasaran manajer marketing",
  "11-3031": "manajer keuangan",
  "13-1071":
    "hr hrd staf hr staff hr rekrutmen personalia perekrutan sdm recruiter talent acquisition",
  "13-1081": "staf logistik logistik rantai pasok supply chain",
  "13-1082": "manajer proyek pengelola proyek",
  "13-1151": "pelatihan dan pengembangan sdm",
  "13-1023": "pengadaan staf pembelian staff purchasing",
  "13-2011": "akuntan auditor akuntansi",
  "13-1161": "riset pasar pemasaran media sosial digital marketing",
  "43-4161": "admin hr hrd administrasi personalia sdm",
  "43-3051": "hr payroll penggajian gaji absensi",
  "43-5071":
    "admin gudang staf gudang stock opname stok opname inventaris persediaan penerimaan barang warehouse staff",
  "43-4051": "layanan pelanggan cs",
  "43-9061": "staf administrasi staff admin kantor",
  "43-3031": "pembukuan staf keuangan",
  "43-4171": "resepsionis",
  "43-5032": "pengiriman ekspedisi",
  "53-7065":
    "petugas gudang staf gudang staff gudang operator gudang stok barang warehouse picker",
  "53-3032": "sopir truk pengemudi",
  "53-3033": "kurir pengiriman pengemudi",
  "41-2031": "pramuniaga penjaga toko sales toko",
  "41-2011": "kasir",
  "41-3091": "tenaga penjualan jasa",
  "35-1011": "koki kepala dapur juru masak",
  "35-2014": "koki restoran juru masak",
  "35-3031": "pelayan restoran",
  "35-3023": "barista kedai kopi",
  "35-2021": "asisten dapur",
  "51-9061": "quality control kendali mutu qc",
  "51-2092": "operator produksi perakitan pabrik",
  "49-9071": "teknisi pemeliharaan perawatan",
  "15-1252": "pengembang perangkat lunak programmer",
  "15-2051": "ilmuwan data analis data",
  "15-1254": "pengembang web",
  "27-1024": "desainer grafis desain grafis",
  "27-4021": "fotografer",
  "27-3043": "penulis konten content creator",
  "27-4032": "penyunting video",
  "25-2021": "guru sd sekolah dasar",
  "25-2022": "guru smp",
  "25-2031": "guru sma smk",
  "29-1141": "perawat",
  "29-1215": "dokter umum",
  "29-1051": "apoteker",
  "23-1011": "pengacara advokat",
  "17-1011": "arsitek",
  "17-2051": "teknik sipil",
  "37-2011": "petugas kebersihan cleaning service",
  "45-2092": "petani pekerja kebun",
  "47-2061": "buruh bangunan pekerja konstruksi",
};
const specialist: Record<string, string> = {
  "11-3121": "workforce-planner",
  "13-1071": "recruitment-planner",
  "43-4161": "hr-administration",
  "43-3051": "payroll-review",
  "13-1151": "training-needs-analyst",
  "11-3131": "training-needs-analyst",
  "11-1021": "branch-operations-report",
  "43-5071": "warehouse-reconciliation",
  "53-7065": "goods-receiving",
  "13-1081": "dispatch-coordinator",
  "43-5032": "dispatch-coordinator",
  "13-1023": "purchase-request-planner",
  "49-9071": "maintenance-log-coordinator",
  "51-1011": "production-capacity-planner",
  "51-9061": "quality-assurance",
  "43-4051": "customer-management",
  "11-2021": "marketing-campaign-planner",
  "13-1161": "industry-research",
};
// Local guides take precedence over the broader occupational family.
const specific: Record<string, Guide> = {
  "35-3023.01": [
    "Coffee service",
    "Operations",
    "a morning counter plan",
    "Plan the rush",
    "Which drinks dominate the queue and how many people are on shift?",
    "group orders by demand window, assign counter roles and agree on a queue check",
  ],
  "41-2011.00": [
    "Checkout",
    "Operations",
    "a register closing report",
    "Check totals",
    "Which tender type differs from the reported total?",
    "reconcile cash and noncash totals against receipts, list discrepancies and request a second check",
  ],
  "41-2031.00": [
    "Retail",
    "Sales",
    "a customer recommendation",
    "Compare products",
    "Which preferences and budget did the customer actually give?",
    "match preferences to verified features, explain tradeoffs and draft a follow-up question",
  ],
  "25-2021.00": [
    "Elementary education",
    "Education",
    "a short classroom activity",
    "Design activity",
    "What must children demonstrate by the end of the activity?",
    "outline materials, a worked example, a paired activity and a quick comprehension check",
  ],
  "27-4021.00": [
    "Photography",
    "Design",
    "a client shot list",
    "Plan coverage",
    "Which moments or products are essential to the client?",
    "sequence must-have shots by location, light window, permissions and delivery format",
  ],
  "27-1024.00": [
    "Graphic design",
    "Design",
    "a design handoff",
    "Handoff checklist",
    "What dimensions, formats and usage rights has the client confirmed?",
    "document file variants, typography, accessibility checks, asset rights and missing approvals",
  ],
  "15-1252.00": [
    "Software development",
    "Development",
    "a feature specification",
    "Define acceptance",
    "Which observable outcome should remain true for returning users?",
    "describe the user story, boundaries, compatibility needs and testable acceptance scenarios",
  ],
  "13-1082.00": [
    "Project coordination",
    "Productivity",
    "a project status update",
    "Review dependencies",
    "Which milestone depends on another team’s decision?",
    "map milestones to owners, decisions and dates and flag dependencies with no confirmed owner",
  ],
  "53-3033.00": [
    "Delivery",
    "Operations",
    "a delivery exception report",
    "Report delay",
    "Which delivery commitments still need a receipt or a revised time window?",
    "build a redacted delivery log and draft a customer update with verified information",
  ],
  "43-3031.00": [
    "Bookkeeping",
    "Finance",
    "a month-end reconciliation",
    "Match records",
    "Which ledger entries are still missing a supporting record?",
    "pair redacted entries with supporting references and flag unresolved differences for review",
  ],
  "13-2011.00": [
    "Accounting",
    "Finance",
    "a review schedule",
    "Review balances",
    "Which balances changed unexpectedly between periods?",
    "compare signed balances, reconcile movements, flag inconsistent dates and request reviewer checks",
  ],
  "29-1141.00": [
    "Nursing",
    "Support",
    "a shift coordination note",
    "Review coverage",
    "Which nonclinical tasks are still waiting on a staff confirmation?",
    "organize shift coverage and pending administrative items without patient data or treatment instructions",
  ],
};
export const jobs = occupations;
export function searchJobs(query: string, family: string, source = jobs) {
  const words = query
    .toLowerCase()
    .slice(0, 100)
    .split(/[^a-z0-9.-]+/)
    .filter(Boolean);
  return source.filter((job) => {
    if (family && job.code.slice(0, 2) !== family) return false;
    if (!words[0]) return true;
    const index = [
      job.code,
      job.title.toLowerCase(),
      jobTitleId(job.code, job.title).toLowerCase(),
      local[job.code.slice(0, 7)],
      job.aliases,
    ].join(" ");
    return words.every((word) =>
      word.length <= 2
        ? index.split(/[^a-z0-9]+/).includes(word)
        : index.includes(word),
    );
  });
}
export function profession(job: Occupation): Agent {
  const [family, category, task, focus, question, output] =
    specific[job.code] ?? families[job.code.slice(0, 2)];
  const template =
    job.code.endsWith(".00") && specialist[job.code.slice(0, 7)]
      ? specialists.find((a) => a.slug === specialist[job.code.slice(0, 7)])
      : undefined;
  const skills = job.skills.join(", ");
  const activity = job.activities[0];
  const goal =
    template?.summary ||
    "Prepare " +
      task +
      " or practice a skill using a real example from your work.";
  return {
    slug: "job-" + job.code,
    name: job.title + " Assistant",
    category: template?.category || category,
    summary: goal,
    opening:
      template?.opening ||
      "What would you like help with in your work (" + job.title + ")?",
    paths: template?.paths || [
      {
        focus,
        question: activity
          ? "Thinking about “" +
            activity +
            "”, " +
            question[0].toLowerCase() +
            question.slice(1)
          : question,
      },
      {
        focus: "Practice a skill",
        question: skills
          ? "Which skill would you like to practice for this role?"
          : "Which workplace skill matters most in your specific role, and who can give feedback?",
      },
    ],
    example:
      template?.example ||
      "I need " +
        task +
        " for a team review on Friday. Help me separate confirmed information from open questions.",
    result:
      template?.result ||
      "For " + family.toLowerCase() + ", we’ll " + output + ".",
    workflow:
      "Limit assistance to workplace communication, planning and skills coaching. Never provide hazardous procedures, operational security details, medical instructions or decisions about people. Leave regulated decisions and sign-off to qualified reviewers. Ask about local duties before relying on the occupation title. " +
      (skills
        ? "Explore relevance of these skill examples in the user’s setting: " +
          skills +
          ". "
        : "Ask which skills actually apply to this role. ") +
      (job.activities.length
        ? "Check these activity examples against the user’s actual duties: " +
          job.activities.join(" / ") +
          ". "
        : "") +
      (template?.workflow ||
        "For the work brief, " +
          output +
          ". For practice, agree on one observable skill, simulate a safe workplace conversation, wait for the reply, give specific feedback and try again with a new constraint."),
    practiceSkills: template ? undefined : job.skills,
    attribution,
  };
}
