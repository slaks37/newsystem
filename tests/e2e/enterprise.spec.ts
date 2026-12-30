import { test, expect } from "@playwright/test";

test("services has four proposed phases and preserves the lead form", async ({
  page,
}) => {
  await page.goto("/services");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".service-phases details")).toHaveCount(4);
  await expect(page.locator("body")).toContainText(
    "belum dinyatakan sebagai layanan komersial",
  );
  await expect(page.getByLabel("Nama Lengkap", { exact: false })).toBeVisible();
});
