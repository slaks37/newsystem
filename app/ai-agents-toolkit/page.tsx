import Link from "next/link";
import Image from "next/image";
import { BriefcaseBusiness, Network, ArrowUpRight } from "lucide-react";
import { readCatalog, jobCount } from "@/lib/cms/store";
import {
  getWebsiteConfig,
  getLocalizedPageCopy,
} from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { Library } from "@/components/toolkit/Library";
import { localizeAgent } from "@/lib/data/agents-id";
import { site, resolvePageMetadata, toolkit } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  return resolvePageMetadata(toolkit, {
    title: isId
      ? "100 AI Agents & Prompt Library Siap Pakai"
      : "AI Agent Prompt Library | Ready-to-Copy Prompts for Work",
    description: isId
      ? "Jelajahi 100 AI agent & template prompt siap copy (Role, Context, Task + Step-by-Step Workflow, Format, Audience) untuk HR, operasional, keuangan, produk, marketing, dan sales."
      : "Explore 100 ready-to-copy AI prompt templates (Role, Context, Task + Step-by-Step Workflow, Format, Audience) for HR, operations, finance, product, marketing and sales.",
    locale,
  });
}

export default async function Toolkit() {
  const [agents, config, jobs] = await Promise.all([
    readCatalog(),
    getWebsiteConfig(),
    jobCount(),
  ]);
  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);
  const isId = locale === "id";
  const skills = agents.filter((a) => a.opc);
  const divisionCount = new Set(skills.map((a) => a.opc?.division)).size;

  const list = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.library,
    description: copy.catalogIntro,
    url: site + toolkit,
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
          url: site + toolkit + "/" + a.slug,
        };
      }),
    },
  };

  const aiApps = [
    { name: "ChatGPT", note: isId ? "Chat & Projects" : "Chats & Projects", icon: "/team/openai.svg" },
    { name: "Claude", note: isId ? "Chat, Projects & Skills" : "Chats, Projects & Skills", icon: "/team/claude-color.svg" },
    { name: "Gemini", note: isId ? "Gems & Chat" : "Gems & Chats", icon: "/team/gemini-color.svg" },
    { name: "Perplexity", note: isId ? "Spaces & Riset" : "Spaces & Research", icon: "/team/perplexity-color.svg" },
  ];

  return (
    <section className="ns ns-wrap ns-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(list).replaceAll("<", "\\u003c"),
        }}
      />
      <div className="ns-plib-hero">
        <span className="ns-plib-eyebrow">
          {isId
            ? `${agents.length} AI Agents & Prompt · Role · Context · Task (Step-by-Step Workflow) · Format · Audience`
            : `${agents.length} AI Agents & Prompts · Role · Context · Task (Step-by-Step Workflow) · Format · Audience`}
        </span>
        <h1>{copy.library}</h1>
        <p>
          {isId
            ? `Setiap agent & prompt tersusun rapi dengan standar Role, Context, Task (lengkap dengan cara pengerjaan step-by-step detail), Format, dan Audience. Isi konteks Anda, lalu langsung salin ke ChatGPT, Claude, Gemini, atau Perplexity.`
            : `Every agent prompt follows the structured Role, Context, Task (complete with detailed step-by-step execution workflow), Format, and Audience standard. Fill in your context and copy-paste straight into ChatGPT, Claude, Gemini, or Perplexity.`}
        </p>

        <div className="ns-ai-strip" aria-label="Compatible AI apps">
          {aiApps.map((app) => (
            <div key={app.name} className="ns-ai-chip">
              <Image
                src={app.icon}
                alt={app.name}
                width={22}
                height={22}
                unoptimized
              />
              <div>
                <strong>{app.name}</strong>
                <span>{app.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ns-doors">
        <Link prefetch={false} href="/opc">
          <Network />
          <span>
            {isId
              ? "Prompt OPC (One-Person Company)"
              : "One-Person Company (OPC) Prompts"}
            <small>
              {isId
                ? `${skills.length} prompt terstruktur di ${divisionCount} divisi`
                : `${skills.length} structured prompts across ${divisionCount} divisions`}
            </small>
          </span>
          <ArrowUpRight />
        </Link>
        <Link prefetch={false} href="/jobs">
          <BriefcaseBusiness />
          <span>
            {isId ? "Prompt berdasarkan profesi" : "Prompts by profession"}
            <small>
              {isId
                ? `Cari ${jobs.toLocaleString("id-ID")} profesi`
                : `Search ${jobs.toLocaleString("en-US")} occupations`}
            </small>
          </span>
          <ArrowUpRight />
        </Link>
      </div>

      <Library mode="agents" items={agents} locale={locale} />

      <section className="ns-howto-strip">
        <h2>
          {isId
            ? "Cara memakai prompt di aplikasi AI Anda"
            : "How to use any prompt in your AI app"}
        </h2>
        <div className="ns-howto-grid">
          <div className="ns-howto-card">
            <span>01</span>
            <h3>{isId ? "Pilih kategori & prompt" : "Pick a category & prompt"}</h3>
            <p>
              {isId
                ? "Temukan tugas yang paling sesuai dari 15 kategori kerja—mulai dari Operasional, HR, Marketing, Sales, hingga Keuangan."
                : "Find the exact task across 15 business categories—from Operations and HR to Marketing, Sales, and Finance."}
            </p>
          </div>
          <div className="ns-howto-card">
            <span>02</span>
            <h3>{isId ? "Isi konteks Anda" : "Fill in your context"}</h3>
            <p>
              {isId
                ? "Masukkan brief singkat, pilih fokus utama dan gaya output. Prompt otomatis menyesuaikan secara real-time."
                : "Add a short brief, pick your priority focus and output style. The Markdown prompt updates live as you type."}
            </p>
          </div>
          <div className="ns-howto-card">
            <span>03</span>
            <h3>{isId ? "Copy & Paste ke AI" : "Copy & paste into AI"}</h3>
            <p>
              {isId
                ? "Klik Copy Prompt atau unduh file .md, lalu tempel langsung ke ChatGPT, Claude, Gemini, atau Perplexity."
                : "Click Copy Prompt or download the .md file, then paste it directly into ChatGPT, Claude, Gemini, or Perplexity."}
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
