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
    default: "NewSystem — AI Agents Toolkit & Prompt Library",
    template: "%s | NewSystem",
  },
  description:
    "Customizable AI agent templates and quick prompts for everyday work.",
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
      "NewSystem creates customizable AI agent templates, prompts and tools for business workflows.",
    sameAs: ["https://github.com/slaks37/newsystem"],
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NewSystem",
    url: siteUrl,
    description: "AI agent templates and prompts for everyday work.",
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <noscript>
          <style>
            {
              ".ns-filter,.ns-save,.ns-interactive,.ns button.ns-btn{display:none}"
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
