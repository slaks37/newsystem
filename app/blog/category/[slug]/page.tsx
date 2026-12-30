import Link from "next/link";
import { notFound } from "next/navigation";
import { Cards } from "../../Cards";
import { meta } from "@/lib/data/toolkit-seo";
import { getCategoryBySlug, getPublishedPosts } from "@/lib/data/blog-service";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const info = (await getCategoryBySlug(slug)) ?? notFound();
  return meta(
    "/blog/category/" + slug,
    info.name + " | Blog",
    "Artikel NewSystem · " +
      info.name +
      " · Panduan praktis AI, manajemen dan operasional bisnis.",
  );
}
export default async function Archive({ params }: Props) {
  const { slug } = await params;
  const info = (await getCategoryBySlug(slug)) ?? notFound();
  const { posts } = await getPublishedPosts({ categorySlug: slug });
  return (
    <>
      <Link href="/blog" className="ns-link">
        ← Semua artikel
      </Link>
      <h1 className="journal-section">{info.name}</h1>
      <Cards posts={posts} />
      {!posts.length && <p>Belum ada artikel.</p>}
    </>
  );
}
