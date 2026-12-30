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
