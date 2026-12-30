import { NextRequest, NextResponse } from "next/server";
import {
  DETECTED_COUNTRY_COOKIE_NAME,
  LOCALE_COOKIE_NAME,
  extractClientIp,
  extractCountryFromHeaders,
  isPrivateOrLocalIp,
  normalizeLocale,
  resolveLocale,
} from "@/lib/i18n/locale";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/http";

export async function GET(req: NextRequest) {
  const config = await getWebsiteConfig();
  const cookieLocale = req.cookies.get(LOCALE_COOKIE_NAME)?.value ?? null;
  const countryCode =
    extractCountryFromHeaders(req.headers) ||
    req.cookies.get(DETECTED_COUNTRY_COOKIE_NAME)?.value ||
    null;
  const clientIp = extractClientIp(req.headers);

  const resolved = resolveLocale({
    cookieLocale,
    countryCode,
    settings: config.language,
  });

  return NextResponse.json({
    locale: resolved.locale,
    source: resolved.source,
    countryCode: resolved.countryCode,
    isLocalIp: isPrivateOrLocalIp(clientIp),
    settings: config.language,
  });
}

export async function POST(req: NextRequest) {
  try {
    const csrf = verifySameOrigin(req);
    if (!csrf.ok) {
      return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
    }
    if (!checkRateLimit("locale:" + getClientIp(req), 40, 60_000).allowed) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json();
    const reset = Boolean(body?.reset);

    if (reset) {
      const res = NextResponse.json({ ok: true, reset: true });
      res.cookies.delete(LOCALE_COOKIE_NAME);
      return res;
    }

    const locale = normalizeLocale(body?.locale);
    if (!locale) {
      return NextResponse.json(
        { error: "Invalid locale. Supported values: 'id', 'en'." },
        { status: 400 },
      );
    }

    const res = NextResponse.json({ ok: true, locale });
    res.cookies.set(LOCALE_COOKIE_NAME, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      httpOnly: false,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 },
    );
  }
}
