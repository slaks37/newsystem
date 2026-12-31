import { test, expect } from "@playwright/test";
test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "ns_locale", value: "en", url: baseURL! }]);
});

test("founder tracks and optional business memory span divisions and can be cleared", async ({
  page,
}) => {
  await page.goto("/opc");
  const skills = page.locator(".wk-card h3 a");
  const count = page.locator(".wk-tools h2 small");
  await expect(count).toHaveText("30");
  await page.getByText(/A · Physical goods/).click();
  await expect(count).toHaveText("27");
  await page.locator(".wk-side a").filter({ hasText: "Product" }).click();
  await expect(count).toHaveText("2");
  await expect(skills.filter({ hasText: "Product Selection" })).toHaveCount(1);
  await expect(skills.filter({ hasText: "Solution Blueprint" })).toHaveCount(0);
  await page.getByText(/B · Digital solutions/).click();
  await expect(page).toHaveURL(/track=B$/);
  await expect(count).toHaveText("27");
  await page.locator(".wk-side a").filter({ hasText: "Product" }).click();
  await expect(skills.filter({ hasText: "Solution Blueprint" })).toHaveCount(1);
  await expect(skills.filter({ hasText: "Product Selection" })).toHaveCount(0);
  await page.locator(".ns-memory summary").click();
  await page.getByLabel("Current goal").fill("Twelve new customers");
  await page.getByText("Save context", { exact: true }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Saved on this browser." }),
  ).toBeVisible();
  for (const name of ["Solution Blueprint", "Pricing Strategy"]) {
    await page.goto("/opc?q=" + encodeURIComponent(name));
    await skills.filter({ hasText: name }).click();

    await expect(page.locator(".ns-output")).not.toContainText(
      "Twelve new customers",
    );
    await page.getByLabel("Include saved business context").check();
    await expect(page.locator(".ns-output")).toContainText(
      "Twelve new customers",
    );
    await page.goto("/opc");
  }
  await page.locator(".ns-memory summary").click();
  await page.getByText("Clear context").click();
  await skills.first().click();
  await expect(
    page.getByText("Set up optional business context"),
  ).toBeVisible();
  await expect(page.getByLabel("Include saved business context")).toHaveCount(
    0,
  );
});
test("HR and operations filters have direct links and local terms", async ({
  page,
}) => {
  await page.goto("/ai-agents-toolkit?category=HR");
  await expect(page.locator(".ns-card")).toHaveCount(12);
  await page
    .locator(".wk-side a")
    .filter({ hasText: "Business Operations" })
    .click();
  await expect(page.locator(".wk-tools h2 small")).toHaveText("16");
  await page.getByLabel("Next page").click();
  await expect(page.locator(".ns-card")).toHaveCount(4);
  await expect(page).toHaveURL(
    /category=Operations.*page=2|page=2.*category=Operations/,
  );
  await page.getByRole("searchbox").fill("stok opname");
  await page.getByRole("searchbox").press("Enter");
  await expect(page.locator(".ns-card")).toHaveCount(1);
  await page.getByText("Warehouse Reconciliation", { exact: true }).click();
  await expect(page.locator(".wk-chat h2")).toContainText("SKU");
});
test("mobile occupation search and skill coaching", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 830 });
  await page.goto("/jobs");
  await expect(page.locator(".wk-jobs-grid a")).toHaveCount(24);
  await expect(page.locator("#results h2")).toContainText("1,016");
  await page.getByRole("searchbox").fill("kasir");
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByText("Cashiers", { exact: true }).click();
  await page.locator("textarea").fill("Toko buku");
  await page.getByText("Continue", { exact: true }).click();
  await page.getByText("Practice a skill", { exact: true }).click();
  const skill = page.locator(".wk-skills button").first();
  const value = await skill.innerText();
  await skill.click();
  await expect(page.locator(".ns-output")).toContainText(value);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
  await page.goto("/jobs/custom");
  await page.locator("textarea").fill("Event photographer and coordinator");
  await page.getByText("Continue", { exact: true }).click();
  await page.getByText("Prepare a deliverable", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("Who uses");
});
test("profession links and downloads without JS", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.addCookies([{ name: "ns_locale", value: "en", url: baseURL! }]);
  const page = await context.newPage();
  await page.goto("/jobs");
  await page.getByRole("searchbox").fill("admin gudang");
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByRole("link", { name: /Shipping, Receiving/ }).click();
  await expect(page.locator(".ns-output")).toContainText("CC BY 4.0");
  await expect(page.getByText("Download .md", { exact: true })).toBeVisible();
  await context.close();
});

test("the first reply waits for the interview to become interactive", async ({
  page,
}) => {
  let resume!: () => void;
  const blocked = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route("**/_next/static/**/*.js", async (route) => {
    await blocked;
    await route.continue();
  });
  try {
    await page.goto("/jobs/41-2011.00", { waitUntil: "commit" });
    await expect(page.locator("textarea")).toBeDisabled();
  } finally {
    resume();
  }
  await page.locator("textarea").fill("Toko buku");
  await expect(
    page.getByRole("button", { name: "Continue", exact: true }),
  ).toBeEnabled();
});
