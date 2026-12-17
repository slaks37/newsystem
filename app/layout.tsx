import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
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
    default: "NewSystem — Build Your Own Business System with AI",
    template: "%s | NewSystem",
  },
  description:
    "Describe Your Business. Generate Your System. Build It With AI. Transform your business workflows, requirements, and documents into complete system blueprints and AI-ready build prompts.",
  keywords: [
    "NewSystem",
    "AI Business System Generator",
    "Build Business Software with AI",
    "Google AI Studio Build",
    "System Blueprint Generator",
    "No-Code Business System",
    "Custom ERP Generator",
    "POS Generator",
    "AI Prompt Generator for Business",
  ],
  authors: [{ name: "NewSystem Team" }],
  creator: "NewSystem",
  publisher: "NewSystem",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  icons: {
    icon: "/brand/app-icon.png",
    apple: "/brand/app-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "NewSystem — Stop Searching for Software. Start Building Your Own.",
    description:
      "Tell us how your business works. NewSystem transforms your ideas, workflows, and requirements into a complete system that your AI can build.",
    siteName: "NewSystem",
    images: [
      {
        url: "/brand/logo-with-tagline.png",
        width: 1200,
        height: 630,
        alt: "NewSystem — Describe Your Business. Generate Your System. Build It With AI.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NewSystem — Build Your Own Business System with AI",
    description:
      "Describe Your Business. Generate Your System. Build It With AI.",
    images: ["/brand/logo-with-tagline.png"],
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
      "AI-Powered Business System Generator that turns business requirements into complete blueprints and AI-ready build prompts.",
    foundingDate: "2026",
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    sameAs: ["https://github.com/slaks37/newsystem"],
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NewSystem",
    url: siteUrl,
    description: "Describe Your Business. Generate Your System. Build It With AI.",
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased text-slate-900 bg-slate-50 selection:bg-brand-blue selection:text-white">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
