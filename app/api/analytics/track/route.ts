import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  recordAnalyticsEvent,
  type AnalyticsEventType,
} from "@/lib/analytics/ip-tracker";
import {
  DETECTED_COUNTRY_COOKIE_NAME,
  LOCALE_COOKIE_NAME,
  extractClientIp,
  extractCountryFromHeaders,
} from "@/lib/i18n/locale";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/http";

const trackSchema = z.object({
  eventType: z.enum([
    "page_view",
    "prompt_open",
    "prompt_copy",
    "prompt_download",
    "ai_launch",
    "search",
  ]),
  path: z.string().trim().min(1).max(300),
  targetSlug: z.string().trim().max(200).optional(),
  locale: z.string().trim().max(8).optional(),
  referrer: z.string().trim().max(300).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const csrf = verifySameOrigin(req);
    if (!csrf.ok) {
      return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
    }

    const ip = extractClientIp(req.headers) || getClientIp(req);
    if (!checkRateLimit("analytics:" + ip, 120, 60_000).allowed) {
      return NextResponse.json({ ok: false, throttled: true }, { status: 429 });
    }

    const body = await req.json();
    const parsed = trackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    // Never record internal admin/API paths
    if (/^\/(admin|api)(\/|$)/.test(parsed.data.path)) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    const countryCode =
      extractCountryFromHeaders(req.headers) ||
      req.cookies.get(DETECTED_COUNTRY_COOKIE_NAME)?.value ||
      null;
    const locale =
      parsed.data.locale ||
      req.cookies.get(LOCALE_COOKIE_NAME)?.value ||
      req.headers.get("x-ns-locale") ||
      null;

    await recordAnalyticsEvent({
      ipAddress: ip,
      countryCode,
      locale,
      eventType: parsed.data.eventType as AnalyticsEventType,
      path: parsed.data.path,
      targetSlug: parsed.data.targetSlug,
      userAgent: req.headers.get("user-agent"),
      referrer: parsed.data.referrer || req.headers.get("referer"),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
