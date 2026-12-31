import { it, expect, vi, beforeAll, afterAll } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { initializeDatabase } from "@/lib/db/init";
import { complete, saveProvider, status, endpoints } from "@/lib/cms/provider";
import { runSearch, parseQuery, compile, planSchema } from "@/lib/cms/search";
import { markdown } from "@/lib/data/markdown";
import { PgDialect } from "drizzle-orm/pg-core";
import { POST as query } from "@/app/api/search/route";
import { POST as preview } from "@/app/api/overview/route";
import { agents } from "@/lib/data/agents";
const db = new PGlite();
vi.mock("@/lib/db", () => ({ getDatabase: () => drizzle(db) }));
beforeAll(async () => {
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("NS_CMS_LOCAL", "1");
  vi.stubEnv("NS_TOKEN_KEY", "e1".repeat(32));
  await initializeDatabase();
  for (const a of agents)
    await db.query(
      "insert into ns_catalog(slug,kind,data,published) values ($1,'agent',$2,true)",
      [a.slug, JSON.stringify(a)],
    );
  await db.query(
    "insert into ns_catalog(slug,kind,data,published) values ('unpublished','agent',$1,false)",
    [JSON.stringify({ ...agents[0], name: "Hidden draft" })],
  );
}, 20000);
afterAll(async () => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  await db.close();
});
it("executes parameterized natural-language searches over published content", async () => {
  for (const [question, count] of [
    ["berapa agen HR?", 12],
    ["agen operasional", 16],
    ["agen AI", 100],
    ["skill OPC track A", 3],
    ["semua skill OPC", 30],
    ["Hidden draft", 0],
  ] as const) {
    const found = await runSearch(parseQuery(question));
    expect(found.total).toBe(count);
  }
  const page1 = await runSearch(parseQuery("agen AI"));
  const page2 = await runSearch(page1.plan, 2);
  expect(page1.hits.length).toBe(12);
  expect(page2.hits.length).toBe(12);
  expect(
    new Set([...page1.hits, ...page2.hits].map((hit) => hit.url)).size,
  ).toBe(24);
  expect(page2.total).toBe(100);
  expect(planSchema.safeParse({ sql: "any SQL" }).success).toBe(false);
  const sentinel = "user's search";
  const result = new PgDialect().sqlToQuery(
    compile(planSchema.parse({ terms: [sentinel] })),
  );
  expect(result.params).toContain(sentinel);
  expect(result.sql).not.toContain(sentinel);
});
it("matches localized profession terms only against published job records", async () => {
  const slug = "job-25-1021.00";
  const title = "Computer Science Teachers, Postsecondary Assistant";
  const plan = parseQuery("cari dosen ilmu komputer");
  expect(plan.kind).toBe("job");
  await db.query(
    "insert into ns_catalog(slug,kind,data,published) values ($1,'job',$2,false)",
    [slug, JSON.stringify({ name: title })],
  );
  expect((await runSearch(plan, 1, "id")).total).toBe(0);
  await db.query("update ns_catalog set published=true where slug=$1", [slug]);
  expect((await runSearch(plan, 1, "id")).hits[0]).toMatchObject({
    url: "/jobs/25-1021.00",
    title: "Dosen Ilmu Komputer",
  });
  expect((await runSearch(plan, 1, "en")).hits[0].title).toBe(title);
});
it("keeps the key server-side and caps a simulated OpenAI-compatible provider", async () => {
  const token = "local-synthetic-test-value";
  const config = {
    endpoint: endpoints[0],
    model: "test-model",
    overview: true,
    editorial: true,
    search: true,
    daily: 2,
    token,
    clear: false,
  };
  await saveProvider(config);
  expect(JSON.stringify(await status())).not.toContain(token);
  expect(
    JSON.stringify(await db.query("select * from ns_provider")),
  ).not.toContain(token);
  const fetcher = vi.fn(async (url: string, opts: RequestInit) => {
    expect(url).toBe(endpoints[0] + "/chat/completions");
    expect((opts.headers as Record<string, string>).Authorization).toBe(
      "Bearer " + token,
    );
    const data = JSON.parse(String(opts.body));
    return Response.json({
      choices: [
        {
          message: {
            content: data.messages[0].content.includes("JSON object")
              ? '{"kind":"agent","category":"HR"}'
              : "Preview example",
          },
        },
      ],
    });
  });
  vi.stubGlobal("fetch", fetcher);
  const req = (body: unknown) =>
    new Request("http://localhost/api/test", {
      method: "POST",
      body: JSON.stringify(body),
    });
  const first = await preview(
    req({
      slug: "meeting-assistant",
      language: "English",
      history: [{ question: "Goal?", answer: "Brief" }],
      business: "",
    }),
  );
  expect((await first.json()).preview).toBe("Preview example");
  expect(
    (await (await query(req({ q: "rekruitmen", ai: true }))).json()).total,
  ).toBe(12);
  await expect(complete(req({}), "editorial", "test", "input")).rejects.toThrow(
    "Quota",
  );
  expect(fetcher).toHaveBeenCalledTimes(2);
  await saveProvider({ ...config, clear: true, token: "" });
  expect(await status()).toMatchObject({
    connected: false,
    overview: false,
    search: false,
    editorial: false,
  });
  expect(await complete(req({}), "overview", "test", "input")).toBeNull();
});
it("keeps Markdown handoff material literal", () => {
  const content = markdown("Analyst", "Sample\n```\n# New block", "Feedback");
  expect(content).toContain("````text");
  expect(content).toContain("Feedback");
});
it("keeps customer sessions separate from owner access", async () => {
  const { createSessionToken, verifySessionToken } =
    await import("@/lib/auth/session");
  vi.stubEnv("CMS_JWT_SECRET", crypto.randomUUID());
  vi.stubEnv("NS_OWNER_SESSION_KEY", crypto.randomUUID());
  const person = {
    name: "Example",
    userId: "test",
    email: "test@example.invalid",
  };
  const owner = await createSessionToken({ ...person, role: "SUPERADMIN" });
  const customer = await createSessionToken({ ...person, role: "CUSTOMER" });
  expect((await verifySessionToken(owner))?.role).toBe("SUPERADMIN");
  expect((await verifySessionToken(customer))?.role).toBe("CUSTOMER");
  vi.stubEnv("NS_OWNER_SESSION_KEY", crypto.randomUUID());
  expect(await verifySessionToken(owner)).toBeNull();
  expect((await verifySessionToken(customer))?.role).toBe("CUSTOMER");
});
