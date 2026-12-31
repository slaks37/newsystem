import { cache } from "react";
import { sql, type SQL } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { catalog, featured, type Agent } from "@/lib/data/agents";
import { jobs, profession } from "@/lib/data/jobs";
import { custom } from "./custom";
export const configured = () =>
  Boolean(
    process.env.DATABASE_URL &&
    !process.env.DATABASE_URL.includes("user:password@localhost:5432"),
  ) || process.env.NS_CMS_LOCAL === "1";
export async function rows<T>(query: SQL): Promise<T[]> {
  const result = await getDatabase().execute(query);
  return result.rows as T[];
}
export type Entry = {
  slug: string;
  kind: "agent" | "job" | "custom";
  data: Agent;
  published: boolean;
  featured: boolean;
  keywords: string;
  revision: number;
};
export const readCatalog = cache(async () => {
  if (!configured()) return catalog;
  const list = await rows<{ data: Agent }>(
    sql`select data from ns_catalog where kind='agent' and published order by featured desc, position,slug`,
  );
  return list.map((i) => i.data);
});
export const readFeatured = cache(async () => {
  if (!configured()) return featured;
  return (
    await rows<{ data: Agent }>(
      sql`select data from ns_catalog where kind='agent' and published and featured order by position,slug limit 4`,
    )
  ).map((i) => i.data);
});
export const readEntry = cache(async (slug: string, kind: Entry["kind"]) => {
  if (!configured()) {
    if (kind === "custom") return custom;
    if (kind === "agent") return catalog.find((a) => a.slug === slug);
    const job = jobs.find((j) => "job-" + j.code === slug);
    return job ? profession(job) : undefined;
  }
  const [item] = await rows<{ data: Agent }>(
    sql`select data from ns_catalog where published and kind=${kind} and slug=${slug} limit 1`,
  );
  return item?.data;
});
export const jobCount = cache(async () =>
  configured()
    ? (
        await rows<{ n: number }>(
          sql`select count(*)::int as n from ns_catalog where kind='job' and published`,
        )
      )[0].n
    : jobs.length,
);
export const jobIndex = cache(async (search = false) => {
  if (!configured()) return jobs;
  const entries = await rows<{ slug: string; name: string; keywords: string }>(
    sql`select slug,data->>'name' as name,${search ? sql`keywords` : sql`''`} as keywords from ns_catalog where published and kind='job'`,
  );
  const map = new Map(entries.map((e) => [e.slug, e]));
  return jobs.flatMap((j) => {
    const item = map.get("job-" + j.code);
    return item
      ? [
          {
            ...j,
            title: item.name.replace(/ Assistant$/, ""),
            aliases: item.keywords.toLowerCase(),
          },
        ]
      : [];
  });
});
export const defaults = {
  ...{
    question0: "How do these agents ask follow-up questions?",
    answer0:
      "NewSystem guides you through a short interview. Your answers determine which questions come next. Paste the resulting instructions into your AI app to continue the conversation, check assumptions and revise the draft.",
    question1: "Which AI apps can I use?",
    answer1:
      "Paste the text into a chat in ChatGPT, Claude, Gemini, Perplexity or another assistant that accepts text. Results and available tools depend on your app and plan.",
    question2: "Is the toolkit free?",
    answer2:
      "You can browse, customize, copy and download these templates without an account. Your AI provider may charge for its own services.",
    question3: "Can these agents run on a schedule?",
    answer3:
      "NewSystem prepares the instructions. They run when you submit them in your AI app. Scheduling, file access and external actions require separate setup and permissions in that app.",
    homeTitle: "AI Agents Toolkit for Two-Way Conversations | NewSystem",
    homeDescription:
      "Explore conversational AI agents for HR, operations, marketing and solo founders. Answer a few questions and continue in ChatGPT, Claude or Gemini.",
    explore: "Explore AI agents",
    how: "How it works",
    perk1: "Free to use",
    perk2: "No sign-up required",
    featuredTitle: "Featured AI agents",
    all: "View all agents",
    faqTitle: "Common questions",
    find: "Find an agent",
    tryAgent: "Try this agent",
    demoQ: "Would you like an action list or a recap of the decisions?",
    demoA: "An action list for the team.",
    step00: "Pick a job",
    step01:
      "Choose an agent for the work in front of you, like turning meeting notes into a follow-up.",
    step10: "Answer one question at a time",
    step11:
      "Tell the agent what you need. Your priorities shape the next question. You can always go back and refine an answer.",
    step20: "Run it in your AI app",
    step21:
      "Paste the agent into your chat. It checks what’s missing, confirms the plan with you and asks how to improve the result.",
    demoFollow:
      "Jo owns the menu update. Who should confirm printing costs, or should I leave that open?",
    searchTitle: "Ask the catalog",
    searchIntro:
      "Search agents, professions and articles in English or Indonesian. Ask for a task, a job title or a count.",
    opcIntro: "You set the goal and approve the work.",
    jobIntro:
      "Each guide pairs your role with questions about the work you do. Try an English job title or an Indonesian keyword.",
    catalogIntro:
      "Choose a task, answer a few questions and take your personalized agent into your AI chat.",
  },
  headline: "Your AI team,",
  accent: "ready to work.",
  intro:
    "Choose an agent for your task. Answer a few questions, then continue the conversation in ChatGPT, Claude, or Gemini.",
  library: "AI Agent Library",
  opc: "One founder, eight divisions",
  jobs: "AI agents by profession",
  blog: "Panduan AI dan Operasional Bisnis",
  blogIntro:
    "Coba satu cara kerja baru. Lihat contoh percakapan, jalankan agennya, lalu bawa hasilnya ke aplikasi AI pilihanmu.",
};
export const pageCopy = cache(async (): Promise<typeof defaults> => {
  if (!configured()) return defaults;
  const [row] = await rows<{ value: typeof defaults }>(
    sql`select value from ns_pages where id=1`,
  );
  return { ...defaults, ...row?.value };
});

export const pageLabels: Record<string, string> = {
  question0: "FAQ · Pertanyaan 1",
  answer0: "FAQ · Jawaban 1",
  question1: "FAQ · Pertanyaan 2",
  answer1: "FAQ · Jawaban 2",
  question2: "FAQ · Pertanyaan 3",
  answer2: "FAQ · Jawaban 3",
  question3: "FAQ · Pertanyaan 4",
  answer3: "FAQ · Jawaban 4",
  homeTitle: "SEO · Judul beranda",
  homeDescription: "SEO · Deskripsi beranda",
  explore: "Tombol utama",
  how: "Panduan",
  perk1: "Manfaat 1",
  perk2: "Manfaat 2",
  featuredTitle: "Judul unggulan",
  all: "Tautan katalog",
  faqTitle: "Judul FAQ",
  find: "Tautan FAQ",
  tryAgent: "Tombol contoh",
  demoQ: "Contoh · Pertanyaan",
  demoA: "Contoh · Jawaban",
  step00: "Langkah 1 · Judul",
  step01: "Langkah 1 · Isi",
  step10: "Langkah 2 · Judul",
  step11: "Langkah 2 · Isi",
  step20: "Langkah 3 · Judul",
  step21: "Langkah 3 · Isi",
  demoFollow: "Contoh · Tindak lanjut",
  searchTitle: "Pencarian · Judul",
  searchIntro: "Pencarian · Pengantar",
  opcIntro: "OPC · Pengantar",
  jobIntro: "Profesi · Pengantar",
  catalogIntro: "Katalog · Pengantar",
  headline: "Judul beranda",
  accent: "Aksen judul",
  intro: "Pengantar beranda",
  library: "Katalog",
  opc: "OPC",
  jobs: "Profesi",
  blog: "Blog",
  blogIntro: "Pengantar blog",
};
export const relatedAgents = cache(async (slug: string, category: string) => {
  if (!configured())
    return catalog
      .filter((a) => a.slug !== slug && a.category === category)
      .slice(0, 3);
  return (
    await rows<{ data: Agent }>(
      sql`select data from ns_catalog where kind='agent' and published and slug<>${slug} and data->>'category'=${category} order by featured desc,position,slug limit 3`,
    )
  ).map((row) => row.data);
});

export const soloCount = cache(async () =>
  configured()
    ? (
        await rows<{ n: number }>(
          sql`select count(*)::int as n from ns_catalog where kind='agent' and published and data->>'opc' is not null`,
        )
      )[0].n
    : catalog.filter((a) => a.opc).length,
);
