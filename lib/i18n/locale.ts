export type Locale = "en" | "id";

export const SUPPORTED_LOCALES: readonly Locale[] = ["id", "en"] as const;
export const LOCALE_COOKIE_NAME = "ns_locale";
export const DETECTED_COUNTRY_COOKIE_NAME = "ns_country";
export const LOCALE_HEADER_NAME = "x-ns-locale";
export const COUNTRY_HEADER_NAME = "x-ns-country";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LanguageSettings {
  autoDetectByIp: boolean;
  indonesiaLocale: Locale;
  internationalLocale: Locale;
  fallbackLocale: Locale;
  showLanguageSwitcher: boolean;
  enabledLocales: Locale[];
}

export const DEFAULT_LANGUAGE_SETTINGS: LanguageSettings = {
  autoDetectByIp: true,
  indonesiaLocale: "id",
  internationalLocale: "en",
  fallbackLocale: "en",
  showLanguageSwitcher: true,
  enabledLocales: ["id", "en"],
};

export function normalizeLocale(input: string | null | undefined): Locale | null {
  if (!input) return null;
  const cleaned = input.trim().toLowerCase();
  if (cleaned === "id" || cleaned.startsWith("id-") || cleaned.startsWith("id_")) {
    return "id";
  }
  if (cleaned === "en" || cleaned.startsWith("en-") || cleaned.startsWith("en_")) {
    return "en";
  }
  return null;
}

export function normalizeCountryCode(input: string | null | undefined): string | null {
  if (!input) return null;
  const code = input.trim().toUpperCase();
  // Exclude unknown/placeholder geo codes such as XX, T1, ZZ
  if (!/^[A-Z]{2}$/.test(code) || code === "XX" || code === "ZZ" || code === "T1") {
    return null;
  }
  return code;
}

/**
 * Extracts ISO-3166 alpha-2 country code from standard CDN / hosting / reverse-proxy IP geolocation headers.
 */
export function extractCountryFromHeaders(headers: {
  get(name: string): string | null;
}): string | null {
  const candidates = [
    headers.get(COUNTRY_HEADER_NAME),
    headers.get("x-vercel-ip-country"),
    headers.get("cf-ipcountry"),
    headers.get("cloudfront-viewer-country"),
    headers.get("x-appengine-country"),
    headers.get("x-geo-country"),
    headers.get("x-country-code"),
    headers.get("fastly-client-country"),
    headers.get("x-client-country"),
  ];

  for (const candidate of candidates) {
    const code = normalizeCountryCode(candidate);
    if (code) return code;
  }
  return null;
}

/**
 * Extracts client IP address from proxy headers.
 */
export function extractClientIp(headers: {
  get(name: string): string | null;
}): string | null {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp =
    headers.get("cf-connecting-ip") ||
    headers.get("x-real-ip") ||
    headers.get("x-vercel-forwarded-for");
  return realIp ? realIp.trim() : null;
}

export function isPrivateOrLocalIp(ip: string | null | undefined): boolean {
  if (!ip) return true;
  const clean = ip.replace(/^::ffff:/i, "").trim().toLowerCase();
  if (
    clean === "::1" ||
    clean === "localhost" ||
    clean.startsWith("127.") ||
    clean.startsWith("10.") ||
    clean.startsWith("192.168.") ||
    clean.startsWith("169.254.") ||
    clean.startsWith("fc") ||
    clean.startsWith("fd") ||
    clean.startsWith("fe80:")
  ) {
    return true;
  }
  if (clean.startsWith("172.")) {
    const second = Number(clean.split(".")[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

/**
 * Resolves the effective locale based on:
 * 1. Explicit user preference (query param or cookie) if enabled
 * 2. IP-derived country code when autoDetectByIp is true (ID -> indonesiaLocale, non-ID -> internationalLocale)
 * 3. Configured fallbackLocale when country cannot be determined (e.g. local loopback) or auto-detect is disabled
 */
export function resolveLocale(params: {
  cookieLocale?: string | null;
  queryLocale?: string | null;
  countryCode?: string | null;
  settings?: Partial<LanguageSettings>;
}): {
  locale: Locale;
  source: "query" | "cookie" | "ip-indonesia" | "ip-international" | "fallback";
  countryCode: string | null;
} {
  const cfg: LanguageSettings = {
    ...DEFAULT_LANGUAGE_SETTINGS,
    ...params.settings,
  };
  const enabled =
    cfg.enabledLocales && cfg.enabledLocales.length > 0
      ? cfg.enabledLocales
      : (["id", "en"] as Locale[]);

  const ensureEnabled = (candidate: Locale): Locale =>
    enabled.includes(candidate) ? candidate : enabled[0];

  const queryLoc = normalizeLocale(params.queryLocale);
  if (queryLoc && enabled.includes(queryLoc)) {
    return {
      locale: queryLoc,
      source: "query",
      countryCode: normalizeCountryCode(params.countryCode),
    };
  }

  const cookieLoc = normalizeLocale(params.cookieLocale);
  if (cookieLoc && enabled.includes(cookieLoc)) {
    return {
      locale: cookieLoc,
      source: "cookie",
      countryCode: normalizeCountryCode(params.countryCode),
    };
  }

  const country = normalizeCountryCode(params.countryCode);

  if (cfg.autoDetectByIp && country) {
    if (country === "ID") {
      return {
        locale: ensureEnabled(cfg.indonesiaLocale),
        source: "ip-indonesia",
        countryCode: country,
      };
    }
    return {
      locale: ensureEnabled(cfg.internationalLocale),
      source: "ip-international",
      countryCode: country,
    };
  }

  return {
    locale: ensureEnabled(cfg.fallbackLocale),
    source: "fallback",
    countryCode: country,
  };
}

/**
 * Picks localized string from a { en, id } pair with graceful fallback.
 */
export function pickText(
  text: LocalizedText | string | null | undefined,
  locale: Locale,
  fallback = "",
): string {
  if (!text) return fallback;
  if (typeof text === "string") return text;
  return text[locale] || text.en || text.id || fallback;
}
