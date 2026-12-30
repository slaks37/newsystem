import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "@/lib/db/schema";
import { initializeDatabase } from "@/lib/db/init";
import {
  detectDeviceType,
  getAnalyticsSummary,
  recordAnalyticsEvent,
} from "@/lib/analytics/ip-tracker";
import {
  isSafeSvgContent,
  verifyFileMagicBytes,
  verifySameOrigin,
} from "@/lib/security/http";
import { agents } from "@/lib/data/agents";
import { buildReadyPrompt } from "@/lib/data/prompt-library";
import { NextRequest } from "next/server";

const pg = new PGlite();
const testDb = drizzle(pg, { schema });

vi.mock("@/lib/db", () => ({
  getDatabase: () => testDb,
  schema,
}));

describe("Security hardening (CSRF, SVG XSS, upload magic bytes)", () => {
  it("blocks cross-origin mutating requests and allows same-origin requests", () => {
    const sameReq = new NextRequest("https://newsystem.space/api/admin/settings", {
      method: "POST",
      headers: {
        host: "newsystem.space",
        origin: "https://newsystem.space",
      },
    });
    expect(verifySameOrigin(sameReq).ok).toBe(true);

    const cmsSubdomainReq = new NextRequest(
      "https://cms.newsystem.space/api/admin/settings",
      {
        method: "POST",
        headers: {
          host: "newsystem.space",
          origin: "https://cms.newsystem.space",
        },
      },
    );
    expect(verifySameOrigin(cmsSubdomainReq).ok).toBe(true);

    const evilReq = new NextRequest("https://newsystem.space/api/admin/settings", {
      method: "POST",
      headers: {
        host: "newsystem.space",
        origin: "https://evil-attacker.example",
      },
    });
    expect(verifySameOrigin(evilReq).ok).toBe(false);
  });

  it("blocks XSS payloads in SVG uploads and validates PNG/JPEG magic bytes", () => {
    expect(isSafeSvgContent('<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>')).toBe(true);
    expect(isSafeSvgContent('<svg><script>alert(1)</script></svg>')).toBe(false);
    expect(isSafeSvgContent('<svg onload="alert(1)"></svg>')).toBe(false);
    expect(isSafeSvgContent('<svg><a href="javascript:alert(1)">x</a></svg>')).toBe(false);

    const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect(verifyFileMagicBytes(".png", pngBuf)).toBe(true);
    expect(verifyFileMagicBytes(".jpg", pngBuf)).toBe(false);
  });
});

describe("IP Visitor & App Usage Analytics", () => {
  beforeAll(async () => {
    await initializeDatabase();
  }, 20000);

  afterAll(async () => {
    await pg.close();
  });

  it("tracks unique visitors and active app users by IP while filtering bots", async () => {
    expect(detectDeviceType("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe("bot");
    expect(detectDeviceType("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile")).toBe("mobile");
    expect(detectDeviceType("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("desktop");

    // Visitor 1 (Indonesia, uses prompt)
    await recordAnalyticsEvent({
      ipAddress: "114.122.10.1",
      countryCode: "ID",
      locale: "id",
      eventType: "page_view",
      path: "/ai-agents-toolkit",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    });
    await recordAnalyticsEvent({
      ipAddress: "114.122.10.1",
      countryCode: "ID",
      locale: "id",
      eventType: "prompt_copy",
      path: "/ai-agents-toolkit/meeting-assistant",
      targetSlug: "meeting-assistant",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    });

    // Visitor 2 (US, only views page)
    await recordAnalyticsEvent({
      ipAddress: "34.100.20.5",
      countryCode: "US",
      locale: "en",
      eventType: "page_view",
      path: "/",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile",
    });

    // Bot (should be filtered out from human unique counts)
    await recordAnalyticsEvent({
      ipAddress: "66.249.66.1",
      countryCode: "US",
      locale: "en",
      eventType: "page_view",
      path: "/",
      userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    });

    const summary = await getAnalyticsSummary(30);
    expect(summary.kpis.uniqueVisitorsRange).toBe(2);
    expect(summary.kpis.uniqueAppUsersRange).toBe(1);
    expect(summary.kpis.totalPromptCopiesRange).toBe(1);
    expect(summary.kpis.botEventsFiltered).toBe(1);
    expect(summary.topPrompts[0]?.slug).toBe("meeting-assistant");
    expect(summary.countries.some((c) => c.countryCode === "ID")).toBe(true);
    expect(summary.recentVisitors.length).toBe(2);
  });
});

describe("Prompt Library ready-to-copy builder (Role · Context · Task · Format · Audience)", () => {
  it("generates a structured 5-part Markdown prompt with Role, Context, Task, Format, and Audience", () => {
    const meeting = agents.find((a) => a.slug === "meeting-assistant")!;
    const ready = buildReadyPrompt(
      meeting,
      {
        roleOverride: "Senior Operations Chief of Staff",
        brief: "Rapat operasional Senin: Budi kirim SOP baru hari Kamis.",
        focusIndex: 0,
        focusDetail: "Deadline Kamis jam 17:00 WIB",
        outputStyle: "checklist",
        audience: "Manajer pabrik & tim produksi",
        language: "Bahasa Indonesia",
        businessContext: "Business & customer: Pabrik roti skala UMKM di Bandung",
      },
      "id",
    );

    expect(ready).toContain("## Role");
    expect(ready).toContain("Senior Operations Chief of Staff");
    expect(ready).toContain("## Context");
    expect(ready).toContain("Rapat operasional Senin: Budi kirim SOP baru hari Kamis.");
    expect(ready).toContain("Deadline Kamis jam 17:00 WIB");
    expect(ready).toContain("Pabrik roti skala UMKM di Bandung");
    expect(ready).toContain("## Task");
    expect(ready).toContain(meeting.workflow);
    expect(ready).toContain("## Format");
    expect(ready).toContain("Bahasa Indonesia");
    expect(ready).toContain("## Audience");
    expect(ready).toContain("Manajer pabrik & tim produksi");
  });

  it("includes all 5 sections and helpful defaults when copied directly without filling context", () => {
    const first = agents[0];
    const quick = buildReadyPrompt(first, {}, "id");
    expect(quick).toContain("## Role");
    expect(quick).toContain("## Context");
    expect(quick).toContain("[Fill in your context here");
    expect(quick).toContain("## Task");
    expect(quick).toContain(first.workflow);
    expect(quick).toContain("## Format");
    expect(quick).toContain("## Audience");
  });
});
