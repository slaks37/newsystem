import { test, expect } from "@playwright/test";
test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "ns_locale", value: "en", url: baseURL! }]);
});

test.describe("NewSystem Corporate Website E2E Journeys", () => {
  test("Homepage introduces the toolkit and links directly to featured agents", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/AI Agents Toolkit .* NewSystem/);
    await expect(page.locator("h1")).toContainText("Your AI team");
    await expect(page.locator("#featured article")).toHaveCount(4);
    await page.getByRole("link", { name: "Explore AI agents" }).click();
    await expect(page.locator(".ns-card")).toHaveCount(12);
    await expect(page.locator(".wk-tools h2")).toContainText("100");
  });

  test("Platform architecture page renders multi-plant & security models", async ({
    page,
  }) => {
    await page.goto("/platform");
    await expect(page.locator("h1")).toContainText(
      "Satu Arsitektur Terpadu. Tanpa Kompromi Fragmentasi.",
    );
    await expect(page.locator("body")).toContainText(
      "Multi-Company & Multi-Plant",
    );
  });

  test("Modules and Solutions index pages load all industry categories", async ({
    page,
  }) => {
    await page.goto("/modules");
    await expect(page.locator("h1")).toContainText(
      "Modul Terintegrasi untuk Seluruh Operasi Pabrik",
    );
    await expect(page.locator("body")).toContainText(
      "Enterprise Resource Planning",
    );

    await page.goto("/solutions");
    await expect(page.locator("h1")).toContainText(
      "Solusi Industri yang Menjawab Logika Nyata Pabrik",
    );
    await expect(page.locator("body")).toContainText("Food & Beverage (F&B)");
  });

  test("Blog page lists published articles with category navigation", async ({
    page,
  }) => {
    await page.goto("/blog");
    await expect(page.locator("h1")).toContainText("Panduan AI untuk kerja");

    // Check that at least one article card is rendered
    const articles = page.locator("article");
    await expect(articles.first()).toBeVisible();
  });

  test("Design Partner Program registration page renders form and requirements", async ({
    page,
  }) => {
    await page.goto("/design-partner");
    await expect(page.locator("h1")).toContainText(
      "Bantu Bentuk Masa Depan Sistem Operasi Manufaktur",
    );

    // Ensure lead form is interactive
    const nameInput = page
      .locator('input[placeholder*="Hendra Pratama"]')
      .first();
    await expect(nameInput).toBeVisible();
  });

  test("Admin CMS login page shows sign in without test credentials", async ({
    page,
  }) => {
    await page.goto("/admin/login");
    await expect(page.locator("h1")).toContainText("Portal CMS & Editorial");

    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.getByText("Superadmin", { exact: true })).toHaveCount(0);
  });
});
