import type { Agent } from "./agents";
import type { Locale } from "@/lib/i18n/locale";

export type OutputFormatStyle = "concise" | "detailed" | "checklist";

export interface PromptContextInput {
  roleOverride?: string;
  brief: string;
  focusIndex: 0 | 1;
  focusDetail: string;
  outputStyle: OutputFormatStyle;
  audience?: string;
  language: string;
  businessContext?: string;
}

export const CATEGORY_META: Record<
  Agent["category"],
  {
    enTitle: string;
    idTitle: string;
    enDesc: string;
    idDesc: string;
    defaultAudienceEn: string;
    defaultAudienceId: string;
    audienceSuggestionsEn: string[];
    audienceSuggestionsId: string[];
    accent: string;
  }
> = {
  Operations: {
    enTitle: "Business Operations",
    idTitle: "Operasional Bisnis",
    enDesc: "SOPs, warehouse stock, shift handovers, procurement, logistics, and daily workflows.",
    idDesc: "SOP, stok gudang, serah terima shift, pengadaan, pengiriman, dan alur kerja harian.",
    defaultAudienceEn: "Operations managers, supervisors, and frontline staff",
    defaultAudienceId: "Manajer operasional, supervisor, dan staf lapangan",
    audienceSuggestionsEn: ["Operations team", "Warehouse & shift staff", "Management"],
    audienceSuggestionsId: ["Tim operasional", "Staf gudang & shift", "Manajemen"],
    accent: "#1557f9",
  },
  HR: {
    enTitle: "HR & People",
    idTitle: "HR & SDM",
    enDesc: "Recruitment, interview scorecards, onboarding, attendance, payroll review, and training.",
    idDesc: "Rekrutmen, wawancara terstruktur, onboarding karyawan, absensi, penggajian, dan pelatihan.",
    defaultAudienceEn: "HR team, hiring managers, and candidates/employees",
    defaultAudienceId: "Tim HR, hiring manager, dan kandidat/karyawan",
    audienceSuggestionsEn: ["Hiring managers", "Job candidates", "New employees"],
    audienceSuggestionsId: ["Hiring manager", "Kandidat pelamar", "Karyawan baru"],
    accent: "#7c3aed",
  },
  Marketing: {
    enTitle: "Marketing & Growth",
    idTitle: "Pemasaran & Pertumbuhan",
    enDesc: "Campaign plans, content calendars, landing pages, ad angles, and launch positioning.",
    idDesc: "Strategi kampanye, kalender konten, landing page, iklan, dan positioning peluncuran.",
    defaultAudienceEn: "Target buyers, social media followers, and prospective customers",
    defaultAudienceId: "Calon pelanggan, audiens media sosial, dan target pasar utama",
    audienceSuggestionsEn: ["First-time buyers", "B2B decision makers", "Social media audience"],
    audienceSuggestionsId: ["Calon pembeli baru", "Pengambil keputusan B2B", "Audiens media sosial"],
    accent: "#ea580c",
  },
  Sales: {
    enTitle: "Sales & Revenue",
    idTitle: "Penjualan & Prospek",
    enDesc: "Follow-ups, objection handling, discovery prep, proposals, and pipeline outreach.",
    idDesc: "Tindak lanjut prospek, penanganan keberatan, persiapan panggilan, dan proposal klien.",
    defaultAudienceEn: "Prospective buyers, clients, and business decision makers",
    defaultAudienceId: "Calon klien, prospek bisnis, dan pengambil keputusan",
    audienceSuggestionsEn: ["Warm prospects", "Cold B2B leads", "Existing clients"],
    audienceSuggestionsId: ["Prospek hangat", "Klien B2B baru", "Pelanggan lama"],
    accent: "#0891b2",
  },
  Productivity: {
    enTitle: "Productivity & Admin",
    idTitle: "Produktivitas & Admin",
    enDesc: "Meeting recaps, priority lists, weekly briefings, email cleanup, and personal focus.",
    idDesc: "Ringkasan rapat, prioritas kerja, laporan mingguan, dan pengelolaan tugas harian.",
    defaultAudienceEn: "Team members, stakeholders, and project owners",
    defaultAudienceId: "Anggota tim, pemangku kepentingan, dan penanggung jawab tugas",
    audienceSuggestionsEn: ["Internal team", "Executives / leadership", "External clients"],
    audienceSuggestionsId: ["Tim internal", "Pimpinan / manajemen", "Klien eksternal"],
    accent: "#2563eb",
  },
  Finance: {
    enTitle: "Finance & Pricing",
    idTitle: "Keuangan & Harga",
    enDesc: "Unit economics, cash flow checks, pricing models, budgets, and financial summaries.",
    idDesc: "Arus kas, perhitungan harga, anggaran, unit ekonomi, dan ringkasan keuangan.",
    defaultAudienceEn: "Founders, finance leads, and business owners",
    defaultAudienceId: "Pemilik bisnis, tim keuangan, dan manajemen",
    audienceSuggestionsEn: ["Business owner", "Finance & accounting", "Investors"],
    audienceSuggestionsId: ["Pemilik bisnis", "Tim keuangan", "Investor"],
    accent: "#059669",
  },
  Product: {
    enTitle: "Product Management",
    idTitle: "Pengembangan Produk",
    enDesc: "PRDs, MVP scoping, user feedback triage, release notes, and feature prioritization.",
    idDesc: "Spesifikasi produk, ruang lingkup MVP, evaluasi masukan pengguna, dan prioritas fitur.",
    defaultAudienceEn: "Product, engineering, design teams, and end users",
    defaultAudienceId: "Tim produk, developer, desain, dan pengguna akhir",
    audienceSuggestionsEn: ["Engineering & design", "Product stakeholders", "End users"],
    audienceSuggestionsId: ["Tim developer & desain", "Stakeholder produk", "Pengguna aplikasi"],
    accent: "#4f46e5",
  },
  Strategy: {
    enTitle: "Business Strategy",
    idTitle: "Strategi Bisnis",
    enDesc: "Positioning, offers, quarterly plans, risk audits, and solo founder decisions.",
    idDesc: "Positioning, desain penawaran, target kuartalan, audit risiko, dan keputusan bisnis.",
    defaultAudienceEn: "Founders, executives, and leadership teams",
    defaultAudienceId: "Pendiri bisnis, direksi, dan tim pimpinan",
    audienceSuggestionsEn: ["Solo founder", "Leadership team", "Board / investors"],
    audienceSuggestionsId: ["Pendiri solo", "Tim pimpinan", "Investor / mitra"],
    accent: "#0f766e",
  },
  Writing: {
    enTitle: "Writing & Copy",
    idTitle: "Penulisan & Copywriting",
    enDesc: "Tone polishing, newsletters, articles, executive memos, and persuasive messaging.",
    idDesc: "Perbaikan gaya bahasa, buletin, artikel, memo eksekutif, dan pesan persuasif.",
    defaultAudienceEn: "Readers, subscribers, clients, and business partners",
    defaultAudienceId: "Pembaca, pelanggan buletin, klien, dan mitra bisnis",
    audienceSuggestionsEn: ["Customers & readers", "Executive stakeholders", "Newsletter subscribers"],
    audienceSuggestionsId: ["Pelanggan & pembaca", "Pimpinan perusahaan", "Pelanggan buletin"],
    accent: "#db2777",
  },
  Research: {
    enTitle: "Market Research",
    idTitle: "Riset Pasar",
    enDesc: "Competitor comparisons, customer insights, demand checks, and interview guides.",
    idDesc: "Perbandingan kompetitor, wawasan pelanggan, validasi pasar, dan panduan riset.",
    defaultAudienceEn: "Product strategists, founders, and marketing teams",
    defaultAudienceId: "Tim strategi, pendiri bisnis, dan tim pemasaran",
    audienceSuggestionsEn: ["Founders & strategy", "Marketing team", "Research participants"],
    audienceSuggestionsId: ["Founder & strategi", "Tim pemasaran", "Responden riset"],
    accent: "#0284c7",
  },
  Data: {
    enTitle: "Data & Analysis",
    idTitle: "Data & Analitik",
    enDesc: "Spreadsheet audits, KPI tracking, trend spotting, and plain-language data summaries.",
    idDesc: "Audit data spreadsheet, pelacakan KPI, analisis tren, dan ringkasan angka bisnis.",
    defaultAudienceEn: "Non-technical managers, analysts, and business owners",
    defaultAudienceId: "Manajer non-teknis, analis, dan pemilik bisnis",
    audienceSuggestionsEn: ["Business leaders", "Operations managers", "Data analysts"],
    audienceSuggestionsId: ["Pimpinan bisnis", "Manajer operasional", "Analis data"],
    accent: "#0d9488",
  },
  Development: {
    enTitle: "Development & Tech",
    idTitle: "Pengembangan & Teknologi",
    enDesc: "Code reviews, bug diagnosis, architecture drafts, testing checklists, and docs.",
    idDesc: "Review kode, analisis bug, rancangan arsitektur, pengujian, dan dokumentasi teknis.",
    defaultAudienceEn: "Software engineers, tech leads, and QA teams",
    defaultAudienceId: "Software engineer, tech lead, dan tim QA",
    audienceSuggestionsEn: ["Software developers", "Tech leads / CTO", "QA & DevOps"],
    audienceSuggestionsId: ["Tim developer", "Tech lead / CTO", "Tim QA & DevOps"],
    accent: "#334155",
  },
  Design: {
    enTitle: "Brand & Design",
    idTitle: "Brand & Desain",
    enDesc: "Visual direction, UI critique, brand voice, thumbnails, and creative briefs.",
    idDesc: "Arahan visual, kritik antarmuka, identitas brand, dan brief desain kreatif.",
    defaultAudienceEn: "Designers, creative teams, and target brand customers",
    defaultAudienceId: "Desainer, tim kreatif, dan pelanggan target brand",
    audienceSuggestionsEn: ["UI/UX designers", "Creative team", "Target consumers"],
    audienceSuggestionsId: ["Desainer UI/UX", "Tim kreatif", "Konsumen target"],
    accent: "#c026d3",
  },
  Support: {
    enTitle: "Customer Support",
    idTitle: "Layanan Pelanggan",
    enDesc: "Empathetic replies, escalation triage, help docs, and policy-safe responses.",
    idDesc: "Balasan pelanggan, eskalasi masalah, panduan bantuan, dan respons sesuai kebijakan.",
    defaultAudienceEn: "Customers seeking help, frustrated buyers, and support agents",
    defaultAudienceId: "Pelanggan yang membutuhkan bantuan dan tim customer service",
    audienceSuggestionsEn: ["Paying customers", "Escalated / upset customer", "Support team"],
    audienceSuggestionsId: ["Pelanggan aktif", "Pelanggan komplain", "Tim customer service"],
    accent: "#16a34a",
  },
  Education: {
    enTitle: "Education & Training",
    idTitle: "Edukasi & Pelatihan",
    enDesc: "Lesson plans, learning guides, quizzes, coaching exercises, and study outlines.",
    idDesc: "Rencana ajar, panduan belajar, kuis evaluasi, dan materi pelatihan tim.",
    defaultAudienceEn: "Students, trainees, workshop participants, and instructors",
    defaultAudienceId: "Peserta pelatihan, siswa, peserta workshop, dan pengajar",
    audienceSuggestionsEn: ["Beginners / students", "Company trainees", "Workshop participants"],
    audienceSuggestionsId: ["Pemula / siswa", "Karyawan peserta training", "Peserta workshop"],
    accent: "#d97706",
  },
};

export const OPC_DIVISION_META: Record<
  string,
  { enDesc: string; idDesc: string }
> = {
  Strategy: {
    enDesc: "Set direction, positioning, offers, and weekly priorities as a solo founder.",
    idDesc: "Tetapkan arah, positioning, penawaran, dan prioritas mingguan sebagai pendiri solo.",
  },
  "Market Research": {
    enDesc: "Validate demand, compare competitors, and uncover real buyer pain points.",
    idDesc: "Validasi permintaan, bandingkan kompetitor, dan temukan masalah nyata pelanggan.",
  },
  Product: {
    enDesc: "Scope MVPs, refine features, and ship improvements without a large team.",
    idDesc: "Susun ruang lingkup MVP, sempurnakan fitur, dan rilis lebih cepat tanpa tim besar.",
  },
  Marketing: {
    enDesc: "Plan acquisition channels, landing pages, and campaigns that convert.",
    idDesc: "Rancang kanal akuisisi, landing page, dan kampanye yang menghasilkan konversi.",
  },
  Content: {
    enDesc: "Turn ideas into consistent posts, newsletters, and authority-building guides.",
    idDesc: "Ubah ide menjadi konten rutin, buletin, dan panduan yang membangun kepercayaan.",
  },
  Sales: {
    enDesc: "Write tailored outreach, handle objections, and close deals smoothly.",
    idDesc: "Buat pesan prospek personal, atasi keberatan, dan tutup penjualan dengan rapi.",
  },
  "Operations & Customers": {
    enDesc: "Document SOPs, onboard clients, and automate repetitive admin work.",
    idDesc: "Dokumentasikan SOP, onboarding klien, dan rapikan operasional harian.",
  },
  Finance: {
    enDesc: "Track margins, pricing tiers, cash flow, and lean solo-business budgets.",
    idDesc: "Pantau margin, paket harga, arus kas, dan anggaran bisnis solo yang sehat.",
  },
};

const FORMAT_INSTRUCTIONS: Record<OutputFormatStyle, string> = {
  concise:
    "Concise and immediately usable: short executive summary, scannable bullet points, and ready-to-send draft with zero filler.",
  detailed:
    "Structured and comprehensive: clear section headings, concrete examples, comparison tables where useful, edge cases, and ready-to-use copy.",
  checklist:
    "Actionable step-by-step checklist: numbered sequence, owner/role, verification checks, dependencies, and quick-start summary at the top.",
};

export function getDefaultAudience(
  category: Agent["category"],
  locale: Locale,
): string {
  const m = CATEGORY_META[category];
  if (!m) return locale === "id" ? "Tim dan pemangku kepentingan terkait" : "Relevant team and stakeholders";
  return locale === "id" ? m.defaultAudienceId : m.defaultAudienceEn;
}

export function getAudienceSuggestions(
  category: Agent["category"],
  locale: Locale,
): string[] {
  const m = CATEGORY_META[category];
  if (!m) return [];
  return locale === "id" ? m.audienceSuggestionsId : m.audienceSuggestionsEn;
}

/**
 * Builds a clean, ready-to-paste Markdown prompt strictly following the
 * 5-part standard framework: Role, Context, Task, Format, Audience.
 */
export function buildReadyPrompt(
  agent: Agent,
  input: Partial<PromptContextInput> = {},
  locale: Locale = "en",
): string {
  const focusIdx: 0 | 1 = input.focusIndex === 1 ? 1 : 0;
  const selectedPath = agent.paths[focusIdx] ?? agent.paths[0];
  const brief = (input.brief || "").trim();
  const focusDetail = (input.focusDetail || "").trim();
  const style: OutputFormatStyle = input.outputStyle || "detailed";
  const language = (input.language || "Match my language").trim();
  const business = (input.businessContext || "").trim();
  const defaultRole = agent.opc
    ? `You are a senior **${agent.name}** supporting a One-Person Company (${agent.opc.division} division). You specialize in ${agent.category} and deliver practical, accurate work ready for immediate execution.`
    : `You are a senior **${agent.name}** specializing in ${agent.category}. You deliver clear, practical, and accurate work ready for immediate use.`;
  const roleText = (input.roleOverride || "").trim() || defaultRole;
  const audienceText =
    (input.audience || "").trim() || getDefaultAudience(agent.category, locale);

  const lines: string[] = [
    "---",
    `name: ${agent.slug}`,
    `framework: Role · Context · Task · Format · Audience`,
    `category: ${agent.category}`,
    ...(agent.opc
      ? [
          `opc_division: ${agent.opc.division}`,
          ...(agent.opc.track ? [`opc_track: ${agent.opc.track}`] : []),
        ]
      : []),
    `language: ${language}`,
    "---",
    "",
    `# ${agent.name}`,
    "",
    "## Role",
    roleText,
    "",
    "## Context",
    `- **Background prompt:** ${agent.opening}`,
    `- **My situation & details:** ${
      brief || `[Fill in your context here — e.g. ${agent.example}]`
    }`,
    `- **Specific details (${selectedPath.question}):** ${
      focusDetail || "[Optional: add specific constraints, data, or deadlines here]"
    }`,
  ];

  if (business) {
    lines.push(`- **Business profile (OPC Memory):**\n${business}`);
  }

  lines.push(
    "",
    "## Task",
    `- **Primary objective:** ${agent.summary}`,
    `- **Priority focus:** ${selectedPath.focus}`,
    `- **Execution workflow:** ${agent.workflow}`,
    "",
    "## Format",
    `- **Output structure:** ${FORMAT_INSTRUCTIONS[style]}`,
    `- **Language:** ${
      language === "Match my language"
        ? "Respond in the exact same language used in the Context section (Bahasa Indonesia or English)."
        : `Write the entire response in ${language}.`
    }`,
    "- **Accuracy rules:** Rely strictly on the facts, figures, and constraints given in Context. Never fabricate numbers, policies, or commitments. Mark missing items as `[Needs confirmation]` and list up to 3 brief follow-up questions at the end if needed.",
    "",
    "## Audience",
    `- **Target audience:** ${audienceText}`,
    "- **Tone & clarity:** Tailor vocabulary, depth, examples, and call-to-action specifically so this audience can read, understand, and act on it immediately.",
  );

  return lines.join("\n");
}

export function getCategoryLabel(
  category: Agent["category"],
  locale: Locale,
): string {
  const m = CATEGORY_META[category];
  if (!m) return category;
  return locale === "id" ? m.idTitle : m.enTitle;
}

export function getCategoryDesc(
  category: Agent["category"],
  locale: Locale,
): string {
  const m = CATEGORY_META[category];
  if (!m) return "";
  return locale === "id" ? m.idDesc : m.enDesc;
}
