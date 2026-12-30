import { cookies, headers } from "next/headers";
import {
  DETECTED_COUNTRY_COOKIE_NAME,
  LOCALE_COOKIE_NAME,
  extractCountryFromHeaders,
  resolveLocale,
  type LanguageSettings,
  type Locale,
} from "./locale";

export async function getRequestLocaleContext(
  languageSettings?: Partial<LanguageSettings>,
): Promise<{
  locale: Locale;
  source: "query" | "cookie" | "ip-indonesia" | "ip-international" | "fallback";
  countryCode: string | null;
}> {
  try {
    const [hdrs, cookieStore] = await Promise.all([headers(), cookies()]);
    const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value ?? null;
    const countryCode =
      extractCountryFromHeaders(hdrs) ||
      cookieStore.get(DETECTED_COUNTRY_COOKIE_NAME)?.value ||
      null;

    return resolveLocale({
      cookieLocale,
      countryCode,
      settings: languageSettings,
    });
  } catch {
    return resolveLocale({
      settings: languageSettings,
    });
  }
}

export async function getRequestLocale(
  languageSettings?: Partial<LanguageSettings>,
): Promise<Locale> {
  const ctx = await getRequestLocaleContext(languageSettings);
  return ctx.locale;
}
