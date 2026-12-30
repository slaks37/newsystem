import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { agents, examples } from "../../lib/data/agents";

test("search, save, customize, copy, download and remove an agent", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ai-agents-toolkit");
  await page.getByRole("button", { name: "Productivity", exact: true }).click();
  await expect(page.locator(".ns-card")).toHaveCount(3);
  await page.getByRole("searchbox").fill("unmatched query");
  await page.getByText("Clear filters").click();
  await page.getByRole("searchbox").fill("meeting assistant");
  await expect(page.locator(".ns-card")).toHaveCount(1);
  await page.getByLabel("Save Meeting Assistant").click();
  await page.locator(".ns-card a").click();
  await page.getByText("Use example brief").click();
  await expect(page.locator(".ns-output")).toContainText("Monday check-in");
  const input = "Kai confirms the draft on Monday. 東京";
  await page.locator("textarea").fill(input);
  await page.getByText("Copy instructions").click();
  await expect(page.getByText("Copied!")).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain(input);
  const ready = page.waitForEvent("download");
  await page.getByText("Download", { exact: true }).click();
  const downloaded = await ready;
  expect(await readFile(await downloaded.path(), "utf8")).toEqual(copied);
  await page.goto("/saved");
  await expect(page.locator(".ns-card")).toHaveCount(1);
  await page.getByRole("button", { name: /Remove from saved/ }).click();
  await expect(page.locator(".ns-empty")).toBeVisible();
});
test("mobile navigation and quick prompts", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByLabel("Navigation menu").click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByText("Prompt Library")
    .click();
  await expect(page.locator(".ns-prompts article")).toHaveCount(
    examples.length,
  );
  await page.getByRole("button", { name: "Research", exact: true }).click();
  await expect(page.locator(".ns-prompts article")).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
test("toolkit links, text and downloads work without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".ns-bot img")).toBeVisible();
  await page.getByText("Explore AI agents").click();
  await expect(page.locator(".ns-card")).toHaveCount(agents.length);
  await page.getByText("Test Planner", { exact: true }).click();
  await expect(page.locator(".ns-output")).toContainText("test matrix");
  await expect(page.getByText("Download", { exact: true })).toBeVisible();
  await context.close();
});
test("sitemap and initial HTML expose every canonical template", async ({
  request,
}) => {
  const map = await (await request.get("/sitemap.xml")).text();
  for (const a of agents) {
    const url = "/ai-agents-toolkit/" + a.slug;
    expect(map).toContain("https://newsystem.space" + url + "</loc>");
    const r = await request.get(url);
    expect(r.status()).toBe(200);
    const html = (await r.text()).split("</main>")[0];
    expect(html).toContain(
      'rel="canonical" href="https://newsystem.space' + url + '"',
    );
    expect(html).toContain(a.name + " AI Agent Template");
    expect(html).toContain("BreadcrumbList");
    expect(html).toContain(a.workflow.slice(0, 22));
  }
  expect(
    (await request.get("/ai-agents-toolkit/does-not-exist")).status(),
  ).toBe(404);
});
