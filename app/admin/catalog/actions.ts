"use server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { rows, defaults, type Entry } from "@/lib/cms/store";
import { roles, type Agent } from "@/lib/data/agents";
import { saveProvider, looksSensitive } from "@/lib/cms/provider";
const divisions = [
  "Strategy",
  "Market Research",
  "Product",
  "Marketing",
  "Content",
  "Sales",
  "Operations & Customers",
  "Finance",
] as const;
const text = z.string().trim().min(1);
const path = z.object({ focus: text.max(80), question: text.max(600) });
const goal = z.string().trim().max(420);
const outcomes = z.tuple([goal, goal, goal]);
const schema = z.object({
  goals: z.object({ id: outcomes, en: outcomes }).optional(),
  slug: text.regex(/^[a-z0-9][a-z0-9.-]{0,92}$/),
  name: text.max(240),
  category: z.enum(roles),
  summary: text.max(800),
  opening: text.max(600),
  example: text.max(2200),
  result: text.max(2500),
  workflow: text.max(6000),
  paths: z.tuple([path, path]),
  opc: z
    .object({
      division: z.enum(divisions),
      track: z.enum(["A", "B"]).optional(),
    })
    .optional(),
});
export async function save(form: FormData) {
  const user = await getCurrentUser();
  if (user?.role !== "SUPERADMIN") redirect("/admin/login");
  const read = (name: string) => String(form.get(name) || "").trim();
  const tab = read("tab");
  let back = "/admin/catalog";
  try {
    if (tab === "ai") {
      back += "?tab=ai";
      await saveProvider({
        token: read("token"),
        endpoint: read("endpoint"),
        model: read("model"),
        daily: Number(read("daily")),
        search: form.has("search"),
        editorial: form.has("editorial"),
        overview: form.has("overview"),
        clear: form.has("clear"),
      });
    } else if (tab === "pages") {
      back += "?tab=pages";
      const data = Object.fromEntries(
        Object.keys(defaults).map((k) => [k, text.max(500).parse(read(k))]),
      );
      if (looksSensitive(JSON.stringify(data))) throw Error();
      await rows(
        sql`insert into ns_pages values (1,${JSON.stringify(data)}::jsonb) on conflict(id) do update set value=excluded.value`,
      );
    } else {
      const slug = read("slug");
      const isNew = read("revision") === "0";
      back += "?edit=" + (isNew ? "new" : encodeURIComponent(slug));
      const [original] = await rows<Entry>(
        sql`select * from ns_catalog where slug=${slug}`,
      );
      if (
        isNew
          ? original ||
            slug.startsWith("job-") ||
            slug.includes(".") ||
            slug === "new"
          : !original
      )
        throw Error();
      const kind = original?.kind || "agent";
      const data: Agent = {
        ...original?.data,
        ...schema.parse({
          slug,
          name: read("name"),
          category: read("category"),
          summary: read("summary"),
          opening: read("opening"),
          example: read("example"),
          result: read("result"),
          workflow: read("workflow"),
          goals: form.has("goal-id-0")
            ? {
                id: [0, 1, 2].map((n) => read("goal-id-" + n)),
                en: [0, 1, 2].map((n) => read("goal-en-" + n)),
              }
            : original?.data.goals,
          paths: [0, 1].map((n) => ({
            focus: read("focus" + n),
            question: read("question" + n),
          })),
          opc:
            kind === "agent" && read("division")
              ? {
                  division: read("division"),
                  track: read("track") || undefined,
                }
              : undefined,
        }),
      };
      const keywords = z.string().max(24000).parse(read("keywords"));
      if (
        looksSensitive(JSON.stringify(data) + keywords) ||
        data.paths[0].focus.toLowerCase() === data.paths[1].focus.toLowerCase()
      )
        throw Error();
      const encoded = JSON.stringify(data);
      const featured = kind === "agent" && form.has("featured");
      const visible = form.has("published");
      const result = isNew
        ? await rows(sql`insert into ns_catalog (slug,kind,data,keywords,featured,published)
 values(${slug},'agent',${encoded}::jsonb,${keywords},${featured},${visible}) returning slug`)
        : await rows(sql`update ns_catalog set data=${encoded}::jsonb,keywords=${keywords},featured=${featured},published=${visible},revision=revision+1
 where slug=${slug} and revision=${Number(read("revision"))} returning slug`);
      if (!result.length) throw Error();
      back = "/admin/catalog?edit=" + encodeURIComponent(slug);
    }
    await rows(sql`insert into audit_logs(id,user_id,user_email,action,target_type,target_id)
 values(${crypto.randomUUID()},${user.userId},${user.email},'CMS_SAVED','CATALOG',${tab === "ai" || tab === "pages" ? tab : read("slug")})`);
  } catch {
    redirect(back + "&error=1");
  }
  redirect(back + "&saved=1");
}
