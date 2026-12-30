import { NextRequest, NextResponse } from "next/server";
import {
  COUNTRY_HEADER_NAME,
  DETECTED_COUNTRY_COOKIE_NAME,
  LOCALE_COOKIE_NAME,
  LOCALE_HEADER_NAME,
  extractClientIp,
  extractCountryFromHeaders,
  isPrivateOrLocalIp,
  normalizeCountryCode,
  normalizeLocale,
  resolveLocale,
} from "@/lib/i18n/locale";

const ipCountryCache = new Map<string, { country: string | null; exp: number }>();

async function lookupPublicIpCountry(ip: string): Promise<string | null> {
  const now = Date.now();
  const cached = ipCountryCache.get(ip);
  if (cached && cached.exp > now) {
    return cached.country;
  }

  // Keep cache bounded
  if (ipCountryCache.size > 500) {
    ipCountryCache.clear();
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 350);
    const res = await fetch(
      `https://ipapi.co/${encodeURIComponent(ip)}/country/`,
      {
        signal: controller.signal,
        headers: { Accept: "text/plain" },
      },
    );
    clearTimeout(timer);
    if (!res.ok) {
      ipCountryCache.set(ip, { country: null, exp: now + 5 * 60_000 });
      return null;
    }
    const text = (await res.text()).trim();
    const code = normalizeCountryCode(text);
    ipCountryCache.set(ip, { country: code, exp: now + 60 * 60_000 });
    return code;
  } catch {
    ipCountryCache.set(ip, { country: null, exp: now + 2 * 60_000 });
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const hostname = req.headers.get("host") || "";

  const isPublicAsset =
    url.pathname.startsWith("/_next") ||
    url.pathname.startsWith("/brand") ||
    url.pathname.startsWith("/team") ||
    url.pathname.startsWith("/uploads") ||
    url.pathname.startsWith("/favicon") ||
    url.pathname.includes(".");

  // 1. Detect country by IP headers (Vercel, Cloudflare, CloudFront, etc.) or cached cookie / public IP lookup
  let country =
    extractCountryFromHeaders(req.headers) ||
    normalizeCountryCode(req.cookies.get(DETECTED_COUNTRY_COOKIE_NAME)?.value);

  if (!country && !isPublicAsset && !url.pathname.startsWith("/api")) {
    const clientIp = extractClientIp(req.headers);
    if (clientIp && !isPrivateOrLocalIp(clientIp)) {
      country = await lookupPublicIpCountry(clientIp);
    }
  }

  const queryLang = normalizeLocale(url.searchParams.get("lang"));
  const cookieLang = normalizeLocale(req.cookies.get(LOCALE_COOKIE_NAME)?.value);
  const resolved = resolveLocale({
    queryLocale: queryLang,
    cookieLocale: cookieLang,
    countryCode: country,
  });

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set(LOCALE_HEADER_NAME, resolved.locale);
  if (country) {
    requestHeaders.set(COUNTRY_HEADER_NAME, country);
  }

  // 2. Check if host matches cms subdomain (cms.newsystem.space, cms.localhost, etc.)
  const isCmsSubdomain =
    hostname.startsWith("cms.") || hostname.includes("cms.newsystem.space");

  let response: NextResponse;

  if (isCmsSubdomain) {
    if (url.pathname === "/") {
      url.pathname = "/admin";
      response = NextResponse.rewrite(url, {
        request: { headers: requestHeaders },
      });
    } else if (
      !url.pathname.startsWith("/admin") &&
      !url.pathname.startsWith("/api") &&
      !isPublicAsset
    ) {
      url.pathname = `/admin${url.pathname}`;
      response = NextResponse.rewrite(url, {
        request: { headers: requestHeaders },
      });
    } else {
      response = NextResponse.next({
        request: { headers: requestHeaders },
      });
    }
  } else {
    response = NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  // Persist explicit ?lang= selection into user cookie
  if (queryLang) {
    response.cookies.set(LOCALE_COOKIE_NAME, queryLang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  // Cache IP-detected country for 24h so subsequent requests stay instant
  if (country && req.cookies.get(DETECTED_COUNTRY_COOKIE_NAME)?.value !== country) {
    response.cookies.set(DETECTED_COUNTRY_COOKIE_NAME, country, {
      path: "/",
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
    });
  }

  response.headers.set("x-ns-locale", resolved.locale);
  if (country) {
    response.headers.set("x-ns-country", country);
  }
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  if (/^\/(admin|api|workspace)(\/|$)/.test(url.pathname)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
