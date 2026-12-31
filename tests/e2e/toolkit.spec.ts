import { test, expect } from "@playwright/test";
test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "ns_locale", value: "en", url: baseURL! }]);
});

import { readFile } from "node:fs/promises";
import { agents } from "../../lib/data/agents";

test("search, save, customize, copy, download and remove an agent", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ai-agents-toolkit");
  await page.locator(".wk-side a").filter({ hasText: "Productivity" }).click();
  await expect(page.locator(".ns-card")).toHaveCount(5);
  await page.getByRole("searchbox").fill("unmatched query");
  await page.getByRole("searchbox").press("Enter");
  await page.locator(".wk-empty").getByText("Clear filters").click();
  await page.getByRole("searchbox").fill("meeting assistant");
  await page.getByRole("searchbox").press("Enter");
  await expect(page.locator(".ns-card")).toHaveCount(1);
  await page.getByLabel("Save Meeting Assistant").click();
  await page.locator(".ns-card a").click();
  await page.getByText("Use example brief").click();
  await expect(page.locator("textarea")).toHaveValue(/Monday check-in/);
  const input = "Kai confirms the draft on Monday. 東京";
  await page.locator("textarea").fill(input);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByText("Action list", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("confirmed owner");
  await page.locator("textarea").fill("Kai owns the draft");
  await page
    .getByRole("button", { name: "Review", exact: true })
    .last()
    .click();
  await page.locator(".wk-settings summary").click();
  await page.getByLabel("Response language").selectOption("Bahasa Indonesia");
  await page.getByRole("button", { name: "Expert", exact: true }).click();
  await page.getByLabel("Skill exercise").selectOption("quality");
  await page.locator(".wk-actions button").click();
  await expect(page.getByText("Copied!")).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain(input);
  expect(copied).toContain("Bahasa Indonesia");
  expect(copied).toContain("Kai owns the draft");
  expect(copied).toContain("Trace conflicting decisions");
  expect(copied).toContain("three acceptance criteria");
  await expect(page.locator(".wk-apps a img")).toHaveCount(4);
  for (const link of await page.locator(".wk-apps a").all()) {
    expect(new URL((await link.getAttribute("href"))!).search).toBe("");
  }
  const ready = page.waitForEvent("download");
  await page.getByText("Download .md", { exact: true }).click();
  const downloaded = await ready;
  expect(await readFile(await downloaded.path(), "utf8")).toEqual(copied);
  await page.goto("/saved");
  await expect(page.locator(".ns-card")).toHaveCount(1);
  await page.getByRole("button", { name: /Remove from saved/ }).click();
  await expect(page.locator(".ns-empty")).toBeVisible();
});
test("mobile navigation, new categories and old link migration", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByLabel("Navigation menu").click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByText("Agent Library")
    .click();
  await expect(page.locator(".ns-card")).toHaveCount(12);
  await page
    .getByRole("combobox", { name: "Category", exact: true })
    .selectOption("/ai-agents-toolkit?category=Education");
  await expect(page.locator(".ns-card")).toHaveCount(3);
  await page.goto("/prompt-library");
  await expect(page).toHaveURL(/ai-agents-toolkit$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
test("toolkit links, text and downloads work without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.addCookies([{ name: "ns_locale", value: "en", url: baseURL! }]);
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".ns-mark img")).toBeVisible();
  await page.getByText("Explore AI agents").click();
  await expect(page.locator(".ns-card")).toHaveCount(12);
  await page.getByText("Test Planner", { exact: true }).click();
  await expect(page.locator(".ns-output")).toContainText("test matrix");
  await expect(page.getByText("Download .md", { exact: true })).toBeVisible();
  await context.close();
});
test("sitemap and initial HTML expose every canonical template", async ({
  request,
}) => {
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).not.toContain("/prompt-library");
  const moved = await request.get("/prompt-library", { maxRedirects: 0 });
  expect(moved.status()).toBe(308);
  for (const a of agents) {
    const url = "/ai-agents-toolkit/" + a.slug;
    expect(map).toContain("https://newsystem.space" + url + "</loc>");
    const r = await request.get(url, { headers: { Cookie: "ns_locale=en" } });
    expect(r.status()).toBe(200);
    const html = (await r.text())
      .replaceAll("&amp;", "&")
      .replaceAll("&#x27;", "\x27");
    expect(html).toContain(
      'rel="canonical" href="https://newsystem.space' + url + '"',
    );
    expect(html).toContain(a.name + " — AI Prompt Template");
    expect(html).toContain("BreadcrumbList");
    expect(html).toContain(a.workflow.slice(0, 22));
  }
  expect(
    (await request.get("/ai-agents-toolkit/does-not-exist")).status(),
  ).toBe(404);
});

test("changing an earlier answer removes the old branch and no replies go to a server", async ({
  page,
}) => {
  const posts: string[] = [];
  page.on("request", (req) => {
    if (
      req.method() === "POST" &&
      (!req.url().endsWith("/api/analytics/track") ||
        req.postData()?.includes("Private discussion"))
    )
      posts.push(req.url());
  });
  await page.goto("/ai-agents-toolkit/meeting-assistant");
  await page.locator("textarea").fill("Private discussion");
  await page.getByText("Continue", { exact: true }).click();
  await page.getByText("Decision recap", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("final");
  await page.locator("#more").fill("This reply should disappear");
  await page.getByText("Action list", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("owner");
  await expect(page.locator("#more")).toHaveValue("");
  await expect(page.locator(".ns-output")).not.toContainText(
    "This reply should disappear",
  );
  await page.getByLabel("Restart").click();
  await expect(page.locator(".ns-output")).not.toContainText(
    "Private discussion",
  );
  expect(posts).toEqual([]);
});
