export const dynamic = "force-dynamic";

import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Search } from "lucide-react";
import { Cards, Artwork } from "./Cards";
import { pageCopy } from "@/lib/cms/store";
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
  return {
    title: "Panduan AI dan Operasional Bisnis",
    description:
      "Panduan menggunakan agen AI untuk HR, operasional, bisnis solo, dan pekerjaan sehari-hari. Coba langsung lalu bawa hasilnya ke aplikasi AI pilihanmu.",
    robots: q ? { index: false, follow: true } : { index: true, follow: true },
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      title: "Panduan AI dan Operasional Bisnis | NewSystem",
      description:
        "Panduan menggunakan agen AI untuk HR, operasional, bisnis solo, dan pekerjaan sehari-hari. Coba langsung lalu bawa hasilnya ke aplikasi AI pilihanmu.",
      url: `${siteUrl}/blog`,
      type: "website",
      images: ["/team/share.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Panduan AI dan Operasional Bisnis | NewSystem",
      description:
        "Panduan menggunakan agen AI untuk HR, operasional, bisnis solo, dan pekerjaan sehari-hari. Coba langsung lalu bawa hasilnya ke aplikasi AI pilihanmu.",
      images: ["/team/share.jpg"],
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

  const [allCategories, { posts: blogPosts, totalCount }] = await Promise.all([
    getAllCategories(),
    getPublishedPosts({
      categorySlug: cat,
      searchQuery: q,
      limit: pageSize,
      offset,
    }),
  ]);

  // Featured article (only on page 1 without active search)
  const featuredArticle =
    !q && !cat && currentPage === 1
      ? blogPosts.find((p) => p.featured) || blogPosts[0]
      : null;

  const regularPosts = featuredArticle
    ? blogPosts.filter((p) => p.id !== featuredArticle.id)
    : blogPosts;

  const copy = await pageCopy();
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
            aria-label="Cari artikel"
            placeholder="Cari artikel…"
          />
          <button aria-label="Cari">
            <Search size={20} />
          </button>
        </form>
      </header>
      <nav className="journal-topics" aria-label="Topik blog">
        <Link href="/blog" aria-current={!cat}>
          Semua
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
        <details>
          <summary>Topik lainnya</summary>
          {allCategories.slice(4).map((c) => (
            <Link key={c.slug} href={"/blog?cat=" + c.slug}>
              {c.name}
            </Link>
          ))}
        </details>
      </nav>
      {featuredArticle && (
        <article>
          <Link className="journal-hero" href={"/blog/" + featuredArticle.slug}>
            <div>
              <strong>
                {featuredArticle.categoryName} ·{" "}
                {featuredArticle.readingTimeMinutes} menit baca
              </strong>
              <h2>{featuredArticle.title}</h2>
              <p>{featuredArticle.excerpt}</p>
              <span className="ns-btn ns-small">
                Baca panduan <ArrowRight size={17} />
              </span>
            </div>
            <Artwork post={featuredArticle} />
          </Link>
        </article>
      )}
      <h2 className="journal-section">
        {q
          ? "Hasil pencarian untuk “" + q + "”"
          : cat
            ? allCategories.find((c) => c.slug === cat)?.name
            : "Artikel terbaru"}
      </h2>
      {!blogPosts.length && (
        <p>
          Tidak ada artikel yang cocok.{" "}
          <Link href="/blog">Lihat semua artikel</Link>
        </p>
      )}
      <Cards posts={regularPosts} />
      {totalPages > 1 && (
        <nav className="journal-pages">
          {currentPage > 1 && (
            <Link href={pageHref(currentPage - 1)}>← Sebelumnya</Link>
          )}
          <span>
            {currentPage} / {totalPages}
          </span>
          {currentPage < totalPages && (
            <Link href={pageHref(currentPage + 1)}>Berikutnya →</Link>
          )}
        </nav>
      )}
      <footer>
        <Link href="/guides/ai-agent-brief">Panduan menulis instruksi</Link>
        <Link href="/search">Cari agen & artikel</Link>
        <a href="/rss.xml">RSS</a>
      </footer>
    </>
  );
}
