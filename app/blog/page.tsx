export const dynamic = "force-dynamic";

import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Search } from "lucide-react";
import { Cards, Artwork } from "./Cards";
import { getWebsiteConfig, getLocalizedPageCopy } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";
import { getAllCategories, getPublishedPosts } from "@/lib/data/blog-service";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://newsystem.space";

export async function generateMetadata({
  searchParams,
}: BlogIndexProps): Promise<Metadata> {
  const { q, cat, page } = await searchParams;
  const params = new URLSearchParams();
  if (cat) params.set("cat", cat);
  const pageNumber = Number(page);
  if (Number.isSafeInteger(pageNumber) && pageNumber > 1)
    params.set("page", String(pageNumber));
  const canonical = `${siteUrl}/blog${params.size ? `?${params}` : ""}`;

  const base = await resolvePageMetadata("/blog", {
    title: "Panduan AI dan Operasional Bisnis",
    description:
      "Panduan menggunakan agen AI untuk HR, operasional, bisnis solo, dan pekerjaan sehari-hari. Coba langsung lalu bawa hasilnya ke aplikasi AI pilihanmu.",
  });

  return {
    ...base,
    robots: q ? { index: false, follow: true } : base.robots,
    alternates: {
      ...base.alternates,
      canonical,
    },
  };
}

interface BlogIndexProps {
  searchParams: Promise<{
    q?: string;
    cat?: string;
    page?: string;
  }>;
}

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const { q, cat, page } = await searchParams;
  const requestedPage = Number(page);
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const pageSize = 7;
  const offset = (currentPage - 1) * pageSize;

  const [allCategories, { posts: blogPosts, totalCount }, config] =
    await Promise.all([
      getAllCategories(),
      getPublishedPosts({
        categorySlug: cat,
        searchQuery: q,
        limit: pageSize,
        offset,
      }),
      getWebsiteConfig(),
    ]);

  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);
  const isId = locale === "id";

  const featuredArticle =
    !q && !cat && currentPage === 1
      ? blogPosts.find((p) => p.featured) || blogPosts[0]
      : null;

  const regularPosts = featuredArticle
    ? blogPosts.filter((p) => p.id !== featuredArticle.id)
    : blogPosts;

  const totalPages = Math.ceil(totalCount / pageSize);
  const pageHref = (target: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat) params.set("cat", cat);
    if (target > 1) params.set("page", String(target));
    return `/blog${params.size ? `?${params}` : ""}`;
  };

  return (
    <>
      <header className="journal-top">
        <div>
          <h1>{copy.blog}</h1>
          <p>{copy.blogIntro}</p>
        </div>
        <form action="/blog">
          {cat && <input type="hidden" name="cat" value={cat} />}
          <input
            defaultValue={q}
            name="q"
            type="search"
            aria-label={isId ? "Cari artikel" : "Search articles"}
            placeholder={isId ? "Cari artikel…" : "Search articles…"}
          />
          <button aria-label={isId ? "Cari" : "Search"}>
            <Search size={20} />
          </button>
        </form>
      </header>
      <nav
        className="journal-topics"
        aria-label={isId ? "Topik blog" : "Blog topics"}
      >
        <Link href="/blog" aria-current={!cat}>
          {isId ? "Semua" : "All"}
        </Link>
        {allCategories.slice(0, 4).map((c) => (
          <Link
            href={"/blog?cat=" + c.slug}
            key={c.id}
            aria-current={cat === c.slug}
          >
            {c.name}
          </Link>
        ))}
        {allCategories.length > 4 && (
          <details>
            <summary>{isId ? "Topik lainnya" : "More topics"}</summary>
            {allCategories.slice(4).map((c) => (
              <Link key={c.slug} href={"/blog?cat=" + c.slug}>
                {c.name}
              </Link>
            ))}
          </details>
        )}
      </nav>
      {featuredArticle && (
        <article>
          <Link
            prefetch={false}
            className="journal-hero"
            href={"/blog/" + featuredArticle.slug}
          >
            <div>
              <strong>
                {featuredArticle.categoryName} ·{" "}
                {featuredArticle.readingTimeMinutes}{" "}
                {isId ? "menit baca" : "min read"}
              </strong>
              <h2>{featuredArticle.title}</h2>
              <p>{featuredArticle.excerpt}</p>
              <span className="ns-btn ns-small">
                {isId ? "Baca panduan" : "Read guide"} <ArrowRight size={17} />
              </span>
            </div>
            <Artwork post={featuredArticle} />
          </Link>
        </article>
      )}
      <h2 className="journal-section">
        {q
          ? isId
            ? `Hasil pencarian untuk “${q}”`
            : `Search results for “${q}”`
          : cat
            ? allCategories.find((c) => c.slug === cat)?.name
            : isId
              ? "Artikel terbaru"
              : "Latest articles"}
      </h2>
      {!blogPosts.length && (
        <p>
          {isId ? "Tidak ada artikel yang cocok. " : "No matching articles. "}
          <Link href="/blog">
            {isId ? "Lihat semua artikel" : "View all articles"}
          </Link>
        </p>
      )}
      <Cards posts={regularPosts} />
      {totalPages > 1 && (
        <nav className="journal-pages">
          {currentPage > 1 && (
            <Link href={pageHref(currentPage - 1)}>
              {isId ? "← Sebelumnya" : "← Previous"}
            </Link>
          )}
          <span>
            {currentPage} / {totalPages}
          </span>
          {currentPage < totalPages && (
            <Link href={pageHref(currentPage + 1)}>
              {isId ? "Berikutnya →" : "Next →"}
            </Link>
          )}
        </nav>
      )}
      <footer>
        <Link href="/guides/ai-agent-brief">
          {isId ? "Panduan menulis instruksi" : "Brief writing guide"}
        </Link>
        <Link href="/search">
          {isId ? "Cari agen & artikel" : "Search agents & articles"}
        </Link>
        <a href="/rss.xml">RSS</a>
      </footer>
    </>
  );
}
