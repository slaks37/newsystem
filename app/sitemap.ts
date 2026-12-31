import { MetadataRoute } from "next";
import { readCatalog, jobIndex } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { MODULES_MAP } from "@/lib/data/modules";
import { SOLUTIONS_MAP } from "@/lib/data/solutions";
import {
  getPublishedPosts,
  getAllCategories,
  getAllAuthors,
  getAllTags,
} from "@/lib/data/blog-service";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [agents, config, professions] = await Promise.all([
    readCatalog(),
    getWebsiteConfig(),
    jobIndex(),
  ]);
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space"
  ).replace(/\/$/, "");
  const now = new Date();

  const isNoIndex = (path: string) => Boolean(config.seoPages[path]?.noIndex);

  const corePages: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/ai-agents-toolkit", changeFrequency: "daily", priority: 0.95 },
    { path: "/opc", changeFrequency: "weekly", priority: 0.95 },
    { path: "/jobs", changeFrequency: "weekly", priority: 0.9 },
    { path: "/jobs/custom", changeFrequency: "monthly", priority: 0.8 },
    { path: "/search", changeFrequency: "weekly", priority: 0.85 },
    { path: "/blog", changeFrequency: "daily", priority: 0.9 },
    { path: "/platforms", changeFrequency: "monthly", priority: 0.8 },
    {
      path: "/guides/google-ai-studio",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/guides/ai-agent-brief",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { path: "/platform", changeFrequency: "weekly", priority: 0.85 },
    { path: "/copilot", changeFrequency: "weekly", priority: 0.8 },
    { path: "/modules", changeFrequency: "weekly", priority: 0.8 },
    { path: "/solutions", changeFrequency: "weekly", priority: 0.8 },
    { path: "/services", changeFrequency: "monthly", priority: 0.75 },
    { path: "/design-partner", changeFrequency: "monthly", priority: 0.75 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticRoutes: MetadataRoute.Sitemap = corePages
    .filter((p) => !isNoIndex(p.path || "/"))
    .map((p) => ({
      url: `${siteUrl}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    }));

  // High-priority individual AI Agent / Prompt templates
  const agentRoutes: MetadataRoute.Sitemap = agents.map((a) => ({
    url: `${siteUrl}/ai-agents-toolkit/${a.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: a.opc ? 0.88 : 0.85,
  }));

  if (!isNoIndex("/jobs"))
    for (const job of professions)
      agentRoutes.push({
        url: siteUrl + "/jobs/" + job.code,
        changeFrequency: "monthly",
        priority: 0.65,
      });
  const moduleRoutes: MetadataRoute.Sitemap = Object.keys(MODULES_MAP).map(
    (slug) => ({
      url: `${siteUrl}/modules/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    }),
  );

  const solutionRoutes: MetadataRoute.Sitemap = Object.keys(SOLUTIONS_MAP).map(
    (slug) => ({
      url: `${siteUrl}/solutions/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    }),
  );

  try {
    const [{ posts: allPosts }, allCategories, allAuthors, allTags] =
      await Promise.all([
        getPublishedPosts(),
        getAllCategories(),
        getAllAuthors(),
        getAllTags(),
      ]);

    const articleRoutes: MetadataRoute.Sitemap = allPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt
        ? new Date(post.updatedAt)
        : new Date(post.publishedAt),
      changeFrequency: "weekly",
      priority: 0.82,
    }));

    const categoryRoutes: MetadataRoute.Sitemap = allCategories.map((cat) => ({
      url: `${siteUrl}/blog/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    const authorRoutes: MetadataRoute.Sitemap = allAuthors.map((author) => ({
      url: `${siteUrl}/blog/author/${author.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    }));

    const tagRoutes: MetadataRoute.Sitemap = allTags.map((tag) => ({
      url: `${siteUrl}/blog/tag/${tag.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

    return [
      ...staticRoutes,
      ...agentRoutes,
      ...moduleRoutes,
      ...solutionRoutes,
      ...articleRoutes,
      ...categoryRoutes,
      ...authorRoutes,
      ...tagRoutes,
    ];
  } catch (err) {
    console.error("Error generating dynamic routes for sitemap:", err);
    return [
      ...staticRoutes,
      ...agentRoutes,
      ...moduleRoutes,
      ...solutionRoutes,
    ];
  }
}
