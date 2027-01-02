import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "ns_locale", value: "id", url: baseURL! }]);
});
test("Indonesian brief follows a real detail, can be reviewed and travels into the export", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ai-agents-toolkit/meeting-assistant");
  await page.locator("#brief").fill("Budi akan kirim menu cetak besok.");
  await page.getByText("Lanjut", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText(
    "Budi akan kirim menu",
  );
  await page.locator("#more").fill("Sudah disepakati pada rapat hari ini");
  await page.getByText("Tinjau", { exact: true }).last().click();
  await page.getByRole("button", { name: "Ahli", exact: true }).click();
  await page.getByLabel("Latihan keterampilan").selectOption("ai");
  await expect(page.locator(".wk-apps a img")).toHaveCount(4);
  expect(
    await page
      .locator(".wk-apps img")
      .evaluateAll((images) =>
        images.every((n) => (n as HTMLImageElement).naturalWidth > 0),
      ),
  ).toBe(true);
  const file = page.waitForEvent("download");
  await page.getByText("Unduh .md").click();
  const md = await readFile(await (await file).path(), "utf8");
  expect(md).toContain("Sudah disepakati pada rapat hari ini");
  expect(md).toContain("keputusan yang bertentangan");
  expect(md).toContain("Literasi AI dan data");
  await page.getByText("Pratinjau", { exact: true }).click();
  await expect(page.locator(".ns-output")).toBeVisible();
  await expect(page.locator(".ns-output")).toContainText(
    "Budi akan kirim menu",
  );
});
test("jobs paginate by family, bookmarked role can be retrieved", async ({
  page,
}) => {
  await page.goto("/jobs?family=11");
  await expect(page.locator(".wk-jobs-grid a")).toHaveCount(24);
  const before = await page.locator(".wk-jobs-grid strong").first().innerText();
  await page.getByLabel("Berikutnya").click();
  await expect(page).toHaveURL(/family=11&page=2/);
  const next = await page.locator(".wk-jobs-grid strong").first().innerText();
  expect(next).not.toEqual(before);
  await page.locator(".wk-jobs-grid a").first().click();
  await page.locator(".wk-profile .ns-save").click();
  await expect(page.locator(".wk-profile .ns-save")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.goto("/saved");
  await expect(page.locator(".wk-card a")).toContainText(next);
  await page.locator(".wk-card a").click();
  await expect(page.locator("h1")).toContainText(next);
});
test("Indonesian occupations connect directory, SQL search and an activity-based brief", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/jobs?q=dosen+ilmu+komputer");
  await expect(page.locator(".wk-jobs-grid strong").first()).toHaveText(
    "Dosen Ilmu Komputer",
  );
  await page.goto("/search");
  await page
    .locator(".ns-query input")
    .first()
    .fill("cari dosen ilmu komputer");
  await page.locator(".ns-query form button").click();
  const hit = page.locator(".ns-query>a").first();
  await expect(hit).toContainText("Dosen Ilmu Komputer");
  await hit.click();
  await expect(page.locator("h1")).toHaveText("Dosen Ilmu Komputer");
  await expect(page.locator(".wk-basis")).toContainText(
    "Computer Science Teachers, Postsecondary",
  );
  await page.locator("#brief").fill("Saya sedang menyusun bahan kuliah dasar");
  await page.getByText("Lanjut", { exact: true }).click();
  await expect(page.locator(".ns-question")).toContainText("setelah latihan");
  await expect(page.locator(".ns-output")).toContainText(
    "Mengajar dan melatih orang lain",
  );
  await expect(page.locator(".ns-output")).toContainText("Dosen Ilmu Komputer");
  await page
    .locator("#more")
    .fill("Mahasiswa dapat menjelaskan satu algoritma.");
  await page.getByText("Tinjau", { exact: true }).last().click();
  const file = page.waitForEvent("download");
  await page.getByText("Unduh .md").click();
  const md = await readFile(await (await file).path(), "utf8");
  expect(md).toContain("Dosen Ilmu Komputer");
  expect(md).toContain("Mahasiswa dapat menjelaskan satu algoritma.");
  expect(md).toContain("Mengajar dan melatih orang lain");
});
test("next search page reuses the validated public search plan", async ({
  page,
}) => {
  await page.goto("/search");
  await page.locator(".ns-query input").first().fill("semua agen AI");
  await page.locator(".ns-query form button").click();
  await expect(page.locator(".ns-query>a")).toHaveCount(12);
  const first = await page.locator(".ns-query>a").first().getAttribute("href");
  const req = page.waitForRequest((r) => r.url().endsWith("/api/search"));
  await page.getByLabel("Berikutnya").click();
  expect((await req).postDataJSON()).toMatchObject({
    page: 2,
    ai: false,
    previous: { kind: "agent" },
  });
  await expect(page.locator(".ns-query>p")).toContainText("13–24");
  expect(
    await page.locator(".ns-query>a").first().getAttribute("href"),
  ).not.toBe(first);
});
test("language toggle preserves the selected agent and locally written brief", async ({
  page,
}) => {
  await page.goto("/ai-agents-toolkit/pricing-strategy");
  await page.locator("#brief").fill("Roti tawar satu loyang");
  await page
    .locator(".ns-lang-switch")
    .getByText("EN", { exact: true })
    .click();
  await expect(page.locator("h1")).toContainText("Pricing Strategy");
  await expect(page.locator("#brief")).toHaveValue("Roti tawar satu loyang");
  await page.getByRole("button", { name: "Expert", exact: true }).click();
  await expect(page.locator(".ns-output")).toContainText("volume shift");
});

test("a late clear-filter response preserves the next draft and removes stale categories", async ({
  page,
}) => {
  const path = "/ai-agents-toolkit";
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(
    (url) => url.pathname === path && !url.searchParams.has("q"),
    async (route) => {
      await gate;
      await route.continue();
    },
  );
  await page.goto(path + "?category=HR&q=tidakada999");
  const field = page.getByRole("searchbox");
  try {
    await page.locator(".wk-empty").getByText("Hapus filter").click();
    await expect(field).toHaveValue("", { timeout: 3000 });
    await field.fill("notulen rapat");
  } finally {
    release();
  }
  await expect(page).toHaveURL(/\/ai-agents-toolkit$/);
  await expect(field).toHaveValue("notulen rapat");
  await field.press("Enter");
  await expect(page.locator(".wk-card")).toHaveCount(1);
  await expect(page.locator(".wk-card h3")).toHaveText("Asisten Notulen Rapat");
  expect(new URL(page.url()).searchParams.has("category")).toBe(false);
});
