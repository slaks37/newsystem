import { Memory } from "@/components/toolkit/Memory";
import { Divisions } from "@/components/toolkit/Divisions";
import { readCatalog } from "@/lib/cms/store";
import {
  getWebsiteConfig,
  getLocalizedPageCopy,
} from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { localizeAgent } from "@/lib/data/agents-id";
import { resolvePageMetadata, site, toolkit } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  return resolvePageMetadata("/opc", {
    title: isId
      ? "30 AI Agent & Prompt untuk One-Person Company (OPC)"
      : "30 AI Agents & Prompts for a One-Person Company (OPC)",
    description: isId
      ? "Bangun tim AI pendiri solo dengan 30 prompt siap copy (Role, Context, Task + Step-by-Step Workflow, Format, Audience) di 8 divisi bisnis."
      : "Build a solo founder’s AI team with 30 ready-to-copy prompts across strategy, market research, product, marketing, content, sales, operations and finance.",
    locale,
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
      itemListElement: agents.map((a, i) => {
        const local = localizeAgent(a, locale);
        return {
          "@type": "ListItem",
          position: i + 1,
          name: local.name,
          description: local.summary,
          url: `${site}${toolkit}/${a.slug}`,
        };
      }),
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
            ? `${agents.length} Agent OPC · 8 Divisi · Role · Context · Task (Step-by-Step) · Format · Audience`
            : `${agents.length} OPC Agents · 8 Divisions · Role · Context · Task (Step-by-Step) · Format · Audience`}
        </span>
        <h1>{copy.opc}</h1>
        <p>
          {isId
            ? `Pilih dari ${agents.length} AI agent & prompt siap copy untuk perusahaan satu orang (OPC). ${copy.opcIntro} Simpan konteks bisnis Anda di bawah agar otomatis terisi saat menyalin prompt. (${sharedCount} skill inti + jalur spesialis A & B).`
            : `Choose from ${agents.length} ready-to-copy AI agents & prompts for your one-person company (OPC). ${copy.opcIntro} Save your business context below so it is automatically included when you copy any prompt. (${sharedCount} shared skills + specialist Tracks A & B).`}
        </p>
      </div>
      <Memory locale={locale} />
      <Divisions items={agents} locale={locale} />
    </section>
  );
}
