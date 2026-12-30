import { Memory } from "@/components/toolkit/Memory";
import { Divisions } from "@/components/toolkit/Divisions";
import { readCatalog } from "@/lib/cms/store";
import {
  getWebsiteConfig,
  getLocalizedPageCopy,
} from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata, site, toolkit } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return resolvePageMetadata("/opc", {
    title: "30 AI Prompts for a One-Person Company (OPC)",
    description:
      "Build a solo founder’s AI team with 30 ready-to-copy prompts across strategy, market research, product, marketing, content, sales, operations and finance.",
  });
}

export default async function OPC() {
  const [allAgents, config] = await Promise.all([
    readCatalog(),
    getWebsiteConfig(),
  ]);
  const agents = allAgents.filter((a) => a.opc);
  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);
  const isId = locale === "id";
  const sharedCount = agents.filter((a) => !a.opc?.track).length;

  const opcJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.opc,
    description: copy.opcIntro,
    url: `${site}/opc`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: agents.length,
      itemListElement: agents.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: a.name,
        description: a.summary,
        url: `${site}${toolkit}/${a.slug}`,
      })),
    },
  };

  return (
    <section className="ns ns-wrap ns-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(opcJsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <div className="ns-plib-hero">
        <span className="ns-plib-eyebrow">
          {isId
            ? `${agents.length} Prompt OPC · 8 Divisi · Role · Context · Task · Format · Audience`
            : `${agents.length} OPC Prompts · 8 Divisions · Role · Context · Task · Format · Audience`}
        </span>
        <h1>{copy.opc}</h1>
        <p>
          {isId
            ? `Pilih dari ${agents.length} prompt AI siap copy untuk perusahaan satu orang (OPC). ${copy.opcIntro} Simpan konteks bisnis Anda di bawah agar otomatis terisi saat menyalin prompt. (${sharedCount} prompt inti + jalur spesialis A & B).`
            : `Choose from ${agents.length} ready-to-copy AI prompts for your one-person company (OPC). ${copy.opcIntro} Save your business context below so it is automatically included when you copy any prompt. (${sharedCount} shared skills + specialist Tracks A & B).`}
        </p>
      </div>
      <Memory />
      <Divisions items={agents} locale={locale} />
    </section>
  );
}
