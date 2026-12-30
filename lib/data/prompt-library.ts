import type { Agent } from "./agents";
import type { Locale } from "@/lib/i18n/locale";

export type OutputFormatStyle = "concise" | "detailed" | "checklist";

export interface PromptContextInput {
  brief: string;
  focusIndex: 0 | 1;
  focusDetail: string;
  outputStyle: OutputFormatStyle;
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
    accent: string;
  }
> = {
  Operations: {
    enTitle: "Business Operations",
    idTitle: "Operasional Bisnis",
    enDesc: "SOPs, warehouse stock, shift handovers, procurement, logistics, and daily workflows.",
    idDesc: "SOP, stok gudang, serah terima shift, pengadaan, pengiriman, dan alur kerja harian.",
    accent: "#1557f9",
  },
  HR: {
    enTitle: "HR & People",
    idTitle: "HR & SDM",
    enDesc: "Recruitment, interview scorecards, onboarding, attendance, payroll review, and training.",
    idDesc: "Rekrutmen, wawancara terstruktur, onboarding karyawan, absensi, penggajian, dan pelatihan.",
    accent: "#7c3aed",
  },
  Marketing: {
    enTitle: "Marketing & Growth",
    idTitle: "Pemasaran & Pertumbuhan",
    enDesc: "Campaign plans, content calendars, landing pages, ad angles, and launch positioning.",
    idDesc: "Strategi kampanye, kalender konten, landing page, iklan, dan positioning peluncuran.",
    accent: "#ea580c",
  },
  Sales: {
    enTitle: "Sales & Revenue",
    idTitle: "Penjualan & Prospek",
    enDesc: "Follow-ups, objection handling, discovery prep, proposals, and pipeline outreach.",
    idDesc: "Tindak lanjut prospek, penanganan keberatan, persiapan panggilan, dan proposal klien.",
    accent: "#0891b2",
  },
  Productivity: {
    enTitle: "Productivity & Admin",
    idTitle: "Produktivitas & Admin",
    enDesc: "Meeting recaps, priority lists, weekly briefings, email cleanup, and personal focus.",
    idDesc: "Ringkasan rapat, prioritas kerja, laporan mingguan, dan pengelolaan tugas harian.",
    accent: "#2563eb",
  },
  Finance: {
    enTitle: "Finance & Pricing",
    idTitle: "Keuangan & Harga",
    enDesc: "Unit economics, cash flow checks, pricing models, budgets, and financial summaries.",
    idDesc: "Arus kas, perhitungan harga, anggaran, unit ekonomi, dan ringkasan keuangan.",
    accent: "#059669",
  },
  Product: {
    enTitle: "Product Management",
    idTitle: "Pengembangan Produk",
    enDesc: "PRDs, MVP scoping, user feedback triage, release notes, and feature prioritization.",
    idDesc: "Spesifikasi produk, ruang lingkup MVP, evaluasi masukan pengguna, dan prioritas fitur.",
    accent: "#4f46e5",
  },
  Strategy: {
    enTitle: "Business Strategy",
    idTitle: "Strategi Bisnis",
    enDesc: "Positioning, offers, quarterly plans, risk audits, and solo founder decisions.",
    idDesc: "Positioning, desain penawaran, target kuartalan, audit risiko, dan keputusan bisnis.",
    accent: "#0f766e",
  },
  Writing: {
    enTitle: "Writing & Copy",
    idTitle: "Penulisan & Copywriting",
    enDesc: "Tone polishing, newsletters, articles, executive memos, and persuasive messaging.",
    idDesc: "Perbaikan gaya bahasa, buletin, artikel, memo eksekutif, dan pesan persuasif.",
    accent: "#db2777",
  },
  Research: {
    enTitle: "Market Research",
    idTitle: "Riset Pasar",
    enDesc: "Competitor comparisons, customer insights, demand checks, and interview guides.",
    idDesc: "Perbandingan kompetitor, wawasan pelanggan, validasi pasar, dan panduan riset.",
    accent: "#0284c7",
  },
  Data: {
    enTitle: "Data & Analysis",
    idTitle: "Data & Analitik",
    enDesc: "Spreadsheet audits, KPI tracking, trend spotting, and plain-language data summaries.",
    idDesc: "Audit data spreadsheet, pelacakan KPI, analisis tren, dan ringkasan angka bisnis.",
    accent: "#0d9488",
  },
  Development: {
    enTitle: "Development & Tech",
    idTitle: "Pengembangan & Teknologi",
    enDesc: "Code reviews, bug diagnosis, architecture drafts, testing checklists, and docs.",
    idDesc: "Review kode, analisis bug, rancangan arsitektur, pengujian, dan dokumentasi teknis.",
    accent: "#334155",
  },
  Design: {
    enTitle: "Brand & Design",
    idTitle: "Brand & Desain",
    enDesc: "Visual direction, UI critique, brand voice, thumbnails, and creative briefs.",
    idDesc: "Arahan visual, kritik antarmuka, identitas brand, dan brief desain kreatif.",
    accent: "#c026d3",
  },
  Support: {
    enTitle: "Customer Support",
    idTitle: "Layanan Pelanggan",
    enDesc: "Empathetic replies, escalation triage, help docs, and policy-safe responses.",
    idDesc: "Balasan pelanggan, eskalasi masalah, panduan bantuan, dan respons sesuai kebijakan.",
    accent: "#16a34a",
  },
  Education: {
    enTitle: "Education & Training",
    idTitle: "Edukasi & Pelatihan",
    enDesc: "Lesson plans, learning guides, quizzes, coaching exercises, and study outlines.",
    idDesc: "Rencana ajar, panduan belajar, kuis evaluasi, dan materi pelatihan tim.",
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
    "Deliver a concise, immediately usable answer with clear headings and bullet points. Cut filler and get straight to the output.",
  detailed:
    "Deliver a comprehensive, structured breakdown with rationale, concrete examples, edge cases, and ready-to-use copy or tables.",
  checklist:
    "Deliver an actionable step-by-step checklist with owners, sequence, verification checks, and a quick summary at the top.",
};

/**
 * Builds a clean, God-of-Prompt-style ready-to-paste Markdown prompt from any Agent + optional user context.
 */
export function buildReadyPrompt(
  agent: Agent,
  input: Partial<PromptContextInput> = {},
): string {
  const focusIdx: 0 | 1 = input.focusIndex === 1 ? 1 : 0;
  const selectedPath = agent.paths[focusIdx] ?? agent.paths[0];
  const brief = (input.brief || "").trim();
  const focusDetail = (input.focusDetail || "").trim();
  const style: OutputFormatStyle = input.outputStyle || "detailed";
  const language = (input.language || "Match my language").trim();
  const business = (input.businessContext || "").trim();

  const lines: string[] = [
    "---",
    `name: ${agent.slug}`,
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
    "## Role & Goal",
    `You are acting as a specialist **${agent.name}** (${agent.category}).`,
    `Primary objective: ${agent.summary}`,
    "",
    "## My Context",
    `- **Prompt question:** ${agent.opening}`,
    `- **My situation / brief:** ${
      brief || `[Fill in your details here — e.g. ${agent.example}]`
    }`,
    `- **Selected focus:** ${selectedPath.focus}`,
    `- **${selectedPath.question}** ${
      focusDetail || "[Optional: add specific details, constraints, or targets here]"
    }`,
  ];

  if (business) {
    lines.push("", "## My Business Context (OPC Memory)", business);
  }

  lines.push(
    "",
    "## Step-by-Step Workflow",
    agent.workflow,
    "",
    "## Output Guidelines & Quality Rules",
    `- **Format:** ${FORMAT_INSTRUCTIONS[style]}`,
    `- **Language:** ${
      language === "Match my language"
        ? "Reply in the exact same language I used in My Context (Indonesian or English)."
        : `Write the entire response in ${language}.`
    }`,
    "- Use only the facts, numbers, and constraints I provided. Never invent metrics, quotes, policies, or commitments.",
    "- If critical information is missing, clearly mark it as `[Needs confirmation]` and list up to 3 quick clarifying questions at the very end so I can refine the output.",
    "- Keep tone practical, clear, and directly ready to use.",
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
