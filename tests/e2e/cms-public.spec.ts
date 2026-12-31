import { test, expect } from "@playwright/test";
test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "ns_locale", value: "en", url: baseURL! }]);
});

import { readFile } from "node:fs/promises";
test("public agent exports a personalized Markdown file without a session", async ({
  page,
}) => {
  await page.goto("/login");
  await expect(page).toHaveURL(/ai-agents-toolkit$/);
  await page.goto("/ai-agents-toolkit/meeting-assistant");
  await page.locator("textarea").fill("Workshop planning");
  await page.getByText("Continue", { exact: true }).click();
  await page.getByText("Action list", { exact: true }).click();
  await page.locator("textarea").fill("Jo owns the draft");
  await page
    .getByRole("button", { name: "Review", exact: true })
    .last()
    .click();
  await expect(page.locator(".ns-brief")).toContainText("Workshop planning");
  const download = page.waitForEvent("download");
  await page.getByText("Download .md").click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("meeting-assistant.md");
  const md = await readFile(await file.path(), "utf8");
  expect(md).toContain("Jo owns the draft");
  expect(md).toContain("# Meeting Assistant");
});
test("visitors can read posts but cannot open the editor", async ({ page }) => {
  await page.goto("/admin/catalog");
  await expect(page).toHaveURL(/admin\/login$/);
  await page.goto("/blog");
  await page.locator(".journal-hero").click();
  await expect(page.locator(".journal-prose")).toBeVisible();
});
