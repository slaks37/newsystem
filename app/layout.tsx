import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./toolkit.css";
import "./work.css";
import { SiteShell } from "@/components/marketing/SiteShell";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocaleContext } from "@/lib/i18n/server";
import { pickText } from "@/lib/i18n/locale";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getWebsiteConfig();
  const { locale } = await getRequestLocaleContext(config.language);
  const homeSeo = config.seoPages["/"];
  const siteName = config.branding.siteName || "NewSystem";
  const defaultTitle =
    (homeSeo && pickText(homeSeo.title, locale)) ||
    `${siteName} — Conversational AI Agents`;
  const defaultDescription =
    (homeSeo && pickText(homeSeo.description, locale)) ||
    pickText(config.footer.tagline, locale);
  const favicon = config.branding.faviconUrl || "/brand/app-icon.png";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s | ${siteName}`,
    },
    description: defaultDescription,
    authors: [{ name: `${siteName} Team` }],
    creator: siteName,
    publisher: siteName,
    alternates: { types: { "application/rss+xml": "/rss.xml" } },
    icons: {
      icon: favicon,
      apple: favicon,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await getWebsiteConfig();
  const { locale, countryCode } = await getRequestLocaleContext(
    config.language,
  );
  const siteName = config.branding.siteName || "NewSystem";
  const logoAbs = config.branding.logoUrl.startsWith("http")
    ? config.branding.logoUrl
    : `${siteUrl}${config.branding.logoUrl || "/brand/logo-horizontal-light.png"}`;

  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    logo: logoAbs,
    description: pickText(config.footer.tagline, locale),
    sameAs: ["https://github.com/slaks37/newsystem"],
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    inLanguage: [locale, locale === "id" ? "en" : "id"],
    description: pickText(config.footer.tagline, locale),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang={locale} className={inter.variable}>
      <head>
        <noscript>
          <style>
            {
              ".ns-filter:not(.ns-jobform),.ns-memory,.ns-save,.ns-interactive,.ns button.ns-btn:not(.ns-submit){display:none!important}.wk-side{display:block!important}.wk-side nav{display:flex;overflow:auto}.wk-side nav a{flex-shrink:0}.wk-actions{display:flex!important}.wk-studio{display:block!important}"
            }
          </style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased text-slate-900 bg-white selection:bg-brand-blue selection:text-white">
        <SiteShell
          config={config}
          locale={locale}
          detectedCountry={countryCode}
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
