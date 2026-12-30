import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "@/lib/db/schema";
import {
  extractCountryFromHeaders,
  isPrivateOrLocalIp,
  resolveLocale,
} from "@/lib/i18n/locale";
import {
  DEFAULT_WEBSITE_CONFIG,
  mergeWebsiteConfig,
  saveWebsiteConfig,
  websiteConfigSchema,
} from "@/lib/cms/site-config";
import { initializeDatabase } from "@/lib/db/init";
import { eq } from "drizzle-orm";

const pg = new PGlite();
const testDb = drizzle(pg, { schema });

vi.mock("@/lib/db", () => ({
  getDatabase: () => testDb,
  schema,
}));

describe("IP-based multi-language detection", () => {
  it("defaults visitors from Indonesia (ID) to Indonesian and outside Indonesia to English", () => {
    const indo = resolveLocale({ countryCode: "ID" });
    expect(indo.locale).toBe("id");
    expect(indo.source).toBe("ip-indonesia");

    const us = resolveLocale({ countryCode: "US" });
    expect(us.locale).toBe("en");
    expect(us.source).toBe("ip-international");

    const sg = resolveLocale({ countryCode: "SG" });
    expect(sg.locale).toBe("en");
    expect(sg.source).toBe("ip-international");
  });

  it("respects explicit cookie or query overrides over IP detection", () => {
    const manualEnFromId = resolveLocale({
      countryCode: "ID",
      cookieLocale: "en",
    });
    expect(manualEnFromId.locale).toBe("en");
    expect(manualEnFromId.source).toBe("cookie");

    const queryIdFromUs = resolveLocale({
      countryCode: "US",
      cookieLocale: "en",
      queryLocale: "id",
    });
    expect(queryIdFromUs.locale).toBe("id");
    expect(queryIdFromUs.source).toBe("query");
  });

  it("respects CMS autoDetectByIp=false and custom fallbackLocale", () => {
    const disabled = resolveLocale({
      countryCode: "ID",
      settings: { autoDetectByIp: false, fallbackLocale: "en" },
    });
    expect(disabled.locale).toBe("en");
    expect(disabled.source).toBe("fallback");
  });

  it("extracts country code from standard CDN geo headers and ignores invalid codes", () => {
    const vercelHeaders = new Headers({ "x-vercel-ip-country": "id" });
    expect(extractCountryFromHeaders(vercelHeaders)).toBe("ID");

    const cfHeaders = new Headers({ "cf-ipcountry": "JP" });
    expect(extractCountryFromHeaders(cfHeaders)).toBe("JP");

    const invalidHeaders = new Headers({ "cf-ipcountry": "XX" });
    expect(extractCountryFromHeaders(invalidHeaders)).toBeNull();
  });

  it("detects private/local IP addresses safely", () => {
    expect(isPrivateOrLocalIp("127.0.0.1")).toBe(true);
    expect(isPrivateOrLocalIp("::1")).toBe(true);
    expect(isPrivateOrLocalIp("192.168.1.5")).toBe(true);
    expect(isPrivateOrLocalIp("10.0.0.1")).toBe(true);
    expect(isPrivateOrLocalIp("172.20.0.2")).toBe(true);
    expect(isPrivateOrLocalIp("114.122.10.25")).toBe(false);
  });
});

describe("CMS WebsiteConfig persistence (Logo, Robot, Menu, Footer, Language, Per-Page SEO)", () => {
  beforeAll(async () => {
    await initializeDatabase();
  }, 20000);

  afterAll(async () => {
    await pg.close();
  });

  it("validates and merges custom branding, robot, navigation, footer, language, and per-page SEO", async () => {
    const customConfig = mergeWebsiteConfig({
      branding: {
        ...DEFAULT_WEBSITE_CONFIG.branding,
        siteName: "NewSystem Custom",
        logoUrl: "/uploads/custom-logo.png",
        logoWidth: 140,
        logoHeight: 40,
        showBrandText: false,
      },
      heroVisual: {
        ...DEFAULT_WEBSITE_CONFIG.heroVisual,
        mode: "custom-image",
        robotImageUrl: "/uploads/robot-custom.webp",
        robotVariant: 2,
        showOrbitRings: false,
      },
      language: {
        ...DEFAULT_WEBSITE_CONFIG.language,
        autoDetectByIp: true,
        indonesiaLocale: "id",
        internationalLocale: "en",
      },
      seoPages: {
        ...DEFAULT_WEBSITE_CONFIG.seoPages,
        "/": {
          ...DEFAULT_WEBSITE_CONFIG.seoPages["/"],
          title: {
            en: "Custom Home EN",
            id: "Beranda Kustom ID",
          },
          description: {
            en: "Custom EN meta description",
            id: "Deskripsi meta kustom ID",
          },
        },
        "/promo": {
          path: "/promo",
          label: "Promo",
          title: { en: "Promo EN", id: "Promo ID" },
          description: { en: "Desc EN", id: "Desc ID" },
          keywords: { en: "promo", id: "promo" },
          ogImage: "/team/share.jpg",
          noIndex: false,
        },
      },
    });

    expect(websiteConfigSchema.safeParse(customConfig).success).toBe(true);

    const saved = await saveWebsiteConfig(customConfig, {
      userId: "admin_1",
      email: "admin@newsystem.space",
    });

    expect(saved.branding.logoUrl).toBe("/uploads/custom-logo.png");
    expect(saved.heroVisual.mode).toBe("custom-image");
    expect(saved.heroVisual.robotImageUrl).toBe("/uploads/robot-custom.webp");
    expect(saved.seoPages["/"].title.id).toBe("Beranda Kustom ID");
    expect(saved.seoPages["/promo"].path).toBe("/promo");

    const [row] = await testDb
      .select()
      .from(schema.siteSettings)
      .where(eq(schema.siteSettings.key, "website_config"))
      .limit(1);

    expect(row).toBeDefined();
    expect((row.value as typeof saved).branding.siteName).toBe(
      "NewSystem Custom",
    );
  });

  it("rejects unsafe javascript: URLs in navigation or assets", () => {
    const unsafe = mergeWebsiteConfig({
      branding: {
        ...DEFAULT_WEBSITE_CONFIG.branding,
        logoUrl: "javascript:alert(1)",
      },
    });
    expect(websiteConfigSchema.safeParse(unsafe).success).toBe(false);
  });
});
