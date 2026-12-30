import type { Metadata } from "next";
export const site = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space"
).replace(/\/$/, "");
export const toolkit = "/ai-agents-toolkit";
export function meta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const images = [
    {
      url: "/team/share.jpg",
      width: 1200,
      height: 630,
      alt: "NewSystem AI Agents Toolkit",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/rss.xml" } },
    openGraph: {
      type: "website",
      siteName: "NewSystem",
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
