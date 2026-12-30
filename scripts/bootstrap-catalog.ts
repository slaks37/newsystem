// Add missing rows only. Run the bundled script with an explicit target and owner credentials.
import { initializeDatabase } from "../lib/db/init";
import { getDatabase, schema } from "../lib/db";
import { sql } from "drizzle-orm";
import { catalog, featured } from "../lib/data/agents";
import { local, jobs, profession } from "../lib/data/jobs";
import { custom } from "../lib/cms/custom";
import { stories } from "../lib/cms/stories";
import {
  FALLBACK_POSTS,
  FALLBACK_AUTHORS,
  FALLBACK_CATEGORIES,
  FALLBACK_TAGS,
} from "../lib/data/blog-data";
import bcrypt from "bcryptjs";
async function main() {
  if (!process.env.DATABASE_URL && process.env.NS_CMS_LOCAL !== "1")
    throw Error("Select target");
  await initializeDatabase();
  const db = getDatabase();
  const entries = [
    ...catalog.map((data) => ({
      kind: "agent",
      data,
      featured: featured.includes(data),
      keywords: "",
    })),
    {
      kind: "custom",
      data: custom,
      featured: false,
      keywords: "pekerjaan khusus",
    },
    ...jobs.map((j) => ({
      kind: "job",
      data: profession(j),
      featured: false,
      keywords: [local[j.code.slice(0, 7)], j.aliases].join(" "),
    })),
  ].map((row, position) => ({ ...row, position, slug: row.data.slug }));
  for (let i = 0; i < entries.length; i += 60) {
    await db.execute(sql`insert into ns_catalog(slug,kind,data,featured,keywords,position,published)
 select slug,kind,data,featured,keywords,position,true from jsonb_to_recordset(${JSON.stringify(entries.slice(i, i + 60))}::jsonb)
 as e(slug text,kind text,data jsonb,featured boolean,keywords text,position int)
 on conflict(slug) do nothing`);
  }
  await db
    .insert(schema.authors)
    .values(FALLBACK_AUTHORS)
    .onConflictDoNothing();
  await db
    .insert(schema.categories)
    .values([
      ...FALLBACK_CATEGORIES,
      ...stories.map((s, i) => ({
        id: "guide-" + i,
        slug: ["opc", "operasional", "hr", "panduan-ai"][i],
        name: s.category,
        description: s.excerpt,
        displayOrder: i - 5,
        active: true,
      })),
    ])
    .onConflictDoNothing();
  await db.insert(schema.tags).values(FALLBACK_TAGS).onConflictDoNothing();
  for (const p of FALLBACK_POSTS) {
    const {
      id,
      title,
      slug,
      excerpt,
      content,
      primaryCategoryId,
      authorId,
      featured,
      status,
      readingTimeMinutes,
      seoTitle,
      seoDescription,
    } = p;
    await db
      .insert(schema.posts)
      .values({
        id,
        title,
        slug,
        excerpt,
        content,
        primaryCategoryId,
        authorId,
        featured,
        status,
        readingTimeMinutes,
        seoTitle,
        seoDescription,
        publishedAt: new Date(p.publishedAt),
        updatedAt: new Date(p.publishedAt),
      })
      .onConflictDoNothing();
    for (const t of FALLBACK_TAGS.filter((t) => p.tags?.includes(t.slug)))
      await db
        .insert(schema.postTags)
        .values({ postId: id, tagId: t.id })
        .onConflictDoNothing();
  }
  const now = Date.now();
  await db
    .insert(schema.posts)
    .values(
      stories.map((s, i) => ({
        id: "guide-" + s.slug.slice(0, 29),
        slug: s.slug,
        content: s.content,
        title: s.title,
        excerpt: s.excerpt,
        authorId: "auth-founding",
        primaryCategoryId: "guide-" + i,
        featured: i === 0,
        status: "PUBLISHED",
        readingTimeMinutes: 2,
        publishedAt: new Date(now - i * 60000),
      })),
    )
    .onConflictDoNothing();
  if (process.env.NS_OWNER_PASSWORD && process.env.NS_OWNER_EMAIL) {
    await db
      .insert(schema.users)
      .values({
        id: crypto.randomUUID(),
        email: process.env.NS_OWNER_EMAIL,
        passwordHash: await bcrypt.hash(process.env.NS_OWNER_PASSWORD, 12),
        name: "NewSystem",
        role: "SUPERADMIN",
      })
      .onConflictDoNothing();
  }
  console.log(
    (await db.execute(sql`select kind,count(*) from ns_catalog group by kind`))
      .rows,
  );
}
main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(
      e.code || e.name,
      e.column || "",
      e.constraint || "",
      e.message?.slice(0, 130),
    );
    process.exit(1);
  });
