import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { BlogPost } from "@/lib/data/blog-data";
import { stories } from "@/lib/cms/stories";
export function Artwork({ post }: { post: BlogPost }) {
  const index = stories.findIndex((item) => item.slug === post.slug);
  const variant =
    index === -1 ? 1 + (post.slug.length % 6) : [4, 2, 1, 6, 3, 5][index % 6];
  return (
    <div className={"journal-art tone" + variant}>
      <Image
        loading="lazy"
        unoptimized
        src={
          post.coverImage?.startsWith("/") && !post.coverImage.startsWith("//")
            ? post.coverImage
            : "/team/" + variant + ".webp"
        }
        width={460}
        height={460}
        alt={post.coverImageAlt || ""}
      />
    </div>
  );
}
export function Cards({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="journal-grid">
      {posts.map((post) => (
        <article key={post.slug}>
          <Link prefetch={false} href={"/blog/" + post.slug}>
            <Artwork post={post} />
            <div className="journal-card">
              <small>
                {post.categoryName || "NewSystem"} <Clock3 size={14} />
                {post.readingTimeMinutes} menit
              </small>
              <h2>
                {post.title} <ArrowUpRight size={19} />
              </h2>
              <p>{post.excerpt}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
