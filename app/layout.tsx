import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./toolkit.css";
import { SiteShell } from "@/components/marketing/SiteShell";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NewSystem — Conversational AI Agents",
    template: "%s | NewSystem",
  },
  description:
    "Conversational AI agents that help you plan, review and improve everyday work.",
  authors: [{ name: "NewSystem Team" }],
  creator: "NewSystem",
  publisher: "NewSystem",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  icons: {
    icon: "/brand/app-icon.png",
    apple: "/brand/app-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NewSystem",
    url: siteUrl,
    logo: `${siteUrl}/brand/logo-horizontal-light.png`,
    description:
      "NewSystem creates conversational AI agents for business workflows.",
    sameAs: ["https://github.com/slaks37/newsystem"],
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NewSystem",
    url: siteUrl,
    description: "An interactive library of AI agents for everyday work.",
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <noscript>
          <style>
            {
              ".ns-filter:not(.ns-jobform),.ns-memory,.ns-save,.ns-interactive,.ns button.ns-btn:not(.ns-submit){display:none!important}.ns-package.ns-fallback{display:block}"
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
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
