import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { agents } from "../../lib/data/agents";

test("search, save, customize, copy, download and remove an agent", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ai-agents-toolkit");
  await page.getByRole("button", { name: "Productivity", exact: true }).click();
  await expect(page.locator(".ns-card")).toHaveCount(5);
  await page.getByRole("searchbox").fill("unmatched query");
  await page.getByText("Clear filters").click();
  await page.getByRole("searchbox").fill("meeting assistant");
  await expect(page.locator(".ns-card")).toHaveCount(1);
  await page.getByLabel("Save Meeting Assistant").click();
  await page.locator(".ns-card a").click();
  await page.getByText("Use example brief").click();
  await expect(page.locator("textarea")).toHaveValue(/Monday check-in/);
  const input = "Kai confirms the draft on Monday. 東京";
  await page.locator("textarea").fill(input);
  await page.getByRole("button", { name: "Send", exact: true }).click();
  await page.getByText("Action list", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("confirmed owner");
  await page.locator("textarea").fill("Kai owns the draft");
  await page.getByText("Send", { exact: true }).click();
  await page.getByText("Keep all dates fixed").click();
  await page.getByText("Confirm and build agent").click();
  await page.locator(".ns-lang select").selectOption("Bahasa Indonesia");
  await page.getByText("Copy agent", { exact: true }).click();
  await expect(page.getByText("Copied!")).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain(input);
  expect(copied).toContain("Bahasa Indonesia");
  expect(copied).toContain("Keep all dates fixed");
  const ready = page.waitForEvent("download");
  await page.getByText("Download", { exact: true }).click();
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
  await expect(page.locator(".ns-card")).toHaveCount(agents.length);
  await page.getByRole("button", { name: "Education", exact: true }).click();
  await expect(page.locator(".ns-card")).toHaveCount(3);
  await page.goto("/prompt-library");
  await expect(page).toHaveURL(/ai-agents-toolkit$/);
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
  await expect(page.locator(".ns-mark img")).toBeVisible();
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
  expect(map).not.toContain("/prompt-library");
  const moved = await request.get("/prompt-library", { maxRedirects: 0 });
  expect(moved.status()).toBe(308);
  for (const a of agents) {
    const url = "/ai-agents-toolkit/" + a.slug;
    expect(map).toContain("https://newsystem.space" + url + "</loc>");
    const r = await request.get(url);
    expect(r.status()).toBe(200);
    const html = (await r.text()).split("</main>")[0].replaceAll("&amp;", "&");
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

test("changing an earlier answer removes the old branch and no replies go to a server", async ({
  page,
}) => {
  const posts: string[] = [];
  page.on("request", (req) => {
    if (req.method() === "POST") posts.push(req.url());
  });
  await page.goto("/ai-agents-toolkit/meeting-assistant");
  await page.locator("textarea").fill("Private discussion");
  await page.getByText("Send", { exact: true }).click();
  await page.getByText("Decision recap", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("final");
  await page.getByLabel("Edit answer 2").click();
  await page.getByText("Action list", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("owner");
  await page.getByText("I’m not sure").click();
  await page.getByText("Suggest two options").click();
  await page.getByText("Confirm and build agent").click();
  await expect(page.locator(".ns-output")).not.toContainText(
    '"answer": "Decision recap"',
  );
  await page.getByText("Restart").click();
  await page.getByText("Start the interview in my AI app").click();
  await expect(page.locator(".ns-output")).not.toContainText("Private discussion");
  expect(posts).toEqual([]);
});
