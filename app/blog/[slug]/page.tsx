export const dynamic = "force-dynamic";

import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Cards, Artwork } from "../Cards";
import { stories } from "@/lib/cms/stories";
import { readEntry } from "@/lib/cms/store";
import { getPostBySlug, getRelatedPosts } from "@/lib/data/blog-service";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space";

// Generate static params so all articles are pre-rendered at build time

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Artikel Tidak Ditemukan | NewSystem" };
  }

  const postUrl = `${siteUrl}/blog/${slug}`;

  return {
    title: { absolute: post.seoTitle || `${post.title} | Blog NewSystem` },
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: post.canonicalUrl || postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: postUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.authorName || "Tim NewSystem"],
      images: [
        {
          url: post.ogImage || "/team/share.jpg",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.ogImage || "/team/share.jpg"],
    },
  };
}

// Helper to extract H2 headings for Table of Contents
function extractHeadings(content: string) {
  const headingRegex = /^##\s+(.+)$/gm;
  const headings: Array<{ id: string; text: string }> = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const text = match[1].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    headings.push({ id, text });
  }

  return headings;
}

// Basic markdown to HTML renderer for standard article blocks
function renderArticleContent(content: string) {
  // Convert ## Heading 2 into anchorable sections
  const escaped = content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  let html = escaped.replace(/^##\s+(.+)$/gm, (_, title) => {
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    return `<h2 id="${id}">${title}</h2>`;
  });

  // Convert ### Heading 3
  html = html.replace(/^###\s+(.+)$/gm, "<h3>$1</h3>");

  // Convert bold **text**
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // Convert italics *text*
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

  // Convert inline code `code`
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Convert blockquotes > quote
  html = html.replace(/^&gt;\s+(.+)$/gm, "<blockquote>$1</blockquote>");

  // Convert bullet points - item
  html = html.replace(/^-\s+(.+)$/gm, "<li>$1</li>");

  // Convert horizontal rules ---
  html = html.replace(/^---$/gm, "<hr />");

  // Wrap lines in paragraphs if not headings or list items
  const lines = html.split("\n\n");
  const parsed = lines
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (
        trimmed.startsWith("<h2") ||
        trimmed.startsWith("<h3") ||
        trimmed.startsWith("<blockquote") ||
        trimmed.startsWith("<hr")
      ) {
        return trimmed;
      }
      if (trimmed.startsWith("<li>")) {
        return `<ul>${trimmed}</ul>`;
      }
      return `<p>${trimmed.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n");

  return parsed;
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content);
  const relatedArticles = await getRelatedPosts(
    post.slug,
    post.primaryCategoryId,
    3,
  );

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Oktober 2026";

  const postUrl = `${siteUrl}/blog/${post.slug}`;

  // Structured Data Schema for Google (Article & Breadcrumbs)
  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Person",
      name: post.authorName || "Tim NewSystem",
      jobTitle: post.authorRole || "Manufacturing Systems Architect",
    },
    publisher: {
      "@type": "Organization",
      name: "NewSystem",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/logo-horizontal-light.png`,
      },
    },
    articleSection: post.categoryName || "Manufaktur",
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  const suggested =
    stories.find((s) => s.slug === post.slug)?.agent || "operations-sop-writer";
  const agent = await readEntry(suggested, "agent");
  return (
    <>
      {[jsonLdArticle, jsonLdBreadcrumb].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replaceAll("<", "\\u003c"),
          }}
        />
      ))}
      <Link className="ns-link" href="/blog">
        ← Semua artikel
      </Link>
      <article>
        <header className="journal-title">
          <div>
            {post.categorySlug && (
              <Link href={"/blog/category/" + post.categorySlug}>
                {post.categoryName}
              </Link>
            )}
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
            <small>
              {post.authorSlug && (
                <Link href={"/blog/author/" + post.authorSlug}>
                  {post.authorName}
                </Link>
              )}{" "}
              · {formattedDate} · {post.readingTimeMinutes} menit baca
            </small>
          </div>
          <Artwork post={post} />
        </header>
        <div className="journal-body">
          <div
            className="journal-prose"
            dangerouslySetInnerHTML={{
              __html: renderArticleContent(post.content),
            }}
          />
          <aside>
            <strong>Di artikel ini</strong>
            {headings.map((h, i) => (
              <a key={i} href={"#" + h.id}>
                {h.text}
              </a>
            ))}
            {agent && (
              <Link
                href={"/ai-agents-toolkit/" + agent.slug}
                className="ns-btn ns-small"
              >
                Coba {agent.name}
                <ArrowRight size={16} />
              </Link>
            )}
          </aside>
        </div>
      </article>
      <h2 className="journal-section">Baca selanjutnya</h2>
      <Cards posts={relatedArticles} />
    </>
  );
}
