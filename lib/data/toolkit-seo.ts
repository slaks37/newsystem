import type { Metadata } from "next";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { pickText, type Locale } from "@/lib/i18n/locale";

export const site = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space"
).replace(/\/$/, "");
export const toolkit = "/ai-agents-toolkit";

export function meta(
  path: string,
  title: string,
  description: string,
  options?: {
    keywords?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    canonical?: string;
    noIndex?: boolean;
    siteName?: string;
    locale?: Locale;
  },
): Metadata {
  const imageUrl = options?.ogImage || "/team/share.jpg";
  const siteName = options?.siteName || "NewSystem";
  const ogTitle = options?.ogTitle || title;
  const ogDescription = options?.ogDescription || description;
  const canonicalPath = options?.canonical || path;
  const locale = options?.locale || "en";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const separator = cleanPath.includes("?") ? "&" : "?";

  const images = [
    {
      url: imageUrl,
      width: 1200,
      height: 630,
      alt: `${siteName} — ${ogTitle}`,
    },
  ];
  return {
    title,
    description,
    keywords: options?.keywords
      ? options.keywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean)
      : undefined,
    robots: options?.noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    alternates: {
      canonical: canonicalPath,
      languages: {
        "id-ID": `${cleanPath}${separator}lang=id`,
        "en-US": `${cleanPath}${separator}lang=en`,
        "x-default": cleanPath,
      },
      types: { "application/rss+xml": "/rss.xml" },
    },
    openGraph: {
      type: "website",
      siteName,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      url: canonicalPath,
      title: ogTitle,
      description: ogDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images,
    },
  };
}

/**
 * Resolves localized, CMS-managed SEO metadata for any route path.
 */
export async function resolvePageMetadata(
  path: string,
  fallback?: {
    title?: string;
    description?: string;
    noIndex?: boolean;
    locale?: Locale;
  },
): Promise<Metadata> {
  const config = await getWebsiteConfig();
  const locale = fallback?.locale ?? (await getRequestLocale(config.language));
  const entry = config.seoPages[path];

  const title =
    (entry && pickText(entry.title, locale)) ||
    fallback?.title ||
    config.branding.siteName;
  const description =
    (entry && pickText(entry.description, locale)) ||
    fallback?.description ||
    pickText(config.footer.tagline, locale);
  const keywords = entry ? pickText(entry.keywords, locale) : undefined;
  const ogTitle = entry?.ogTitle ? pickText(entry.ogTitle, locale) : undefined;
  const ogDescription = entry?.ogDescription
    ? pickText(entry.ogDescription, locale)
    : undefined;

  return meta(path, title, description, {
    keywords,
    ogTitle,
    ogDescription,
    ogImage: entry?.ogImage || "/team/share.jpg",
    canonical: entry?.canonical || path,
    noIndex: entry?.noIndex ?? fallback?.noIndex ?? false,
    siteName: config.branding.siteName,
    locale,
  });
}
