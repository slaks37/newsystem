import { status } from "@/lib/cms/provider";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { readEntry, readCatalog } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
import { Editor, Save } from "@/components/toolkit/Library";
import { getCategoryLabel } from "@/lib/data/prompt-library";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function getAgent({ params }: Props) {
  const { slug } = await params;
  return (await readEntry(slug, "agent")) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const [a, config] = await Promise.all([getAgent(props), getWebsiteConfig()]);
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  return meta(
    toolkit + "/" + a.slug,
    isId
      ? `${a.name} — Template Prompt AI Siap Copy`
      : `${a.name} — AI Prompt Template`,
    isId
      ? `${a.summary} Isi konteks Anda, lalu langsung copy-paste prompt ke ChatGPT, Claude, atau Gemini.`
      : `${a.summary} Fill in your context and copy the ready-to-use prompt into ChatGPT, Claude, or Gemini.`,
    {
      keywords: [
        a.name,
        a.category,
        a.opc?.division || "",
        ...a.paths.map((p) => p.focus),
        "AI prompt template",
        "ChatGPT prompt",
        "Claude prompt",
      ]
        .filter(Boolean)
        .join(", "),
      siteName: config.branding.siteName,
      locale,
    },
  );
}

export default async function AgentPage(props: Props) {
  const [a, agents, config, providerStatus] = await Promise.all([
    getAgent(props),
    readCatalog(),
    getWebsiteConfig(),
    status(),
  ]);
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      [config.branding.siteName || "NewSystem", "/"],
      [isId ? "Pustaka Prompt AI" : "AI Agent Library", toolkit],
      [a.name, toolkit + "/" + a.slug],
    ].map(([name, url], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: site + url,
    })),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${a.name} — ${a.summary}`,
    description: a.summary,
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: isId ? "Isi konteks Anda" : "Fill in your context",
        text: a.opening,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: isId ? "Pilih fokus utama" : "Choose your primary focus",
        text: a.paths.map((p) => p.focus).join(" / "),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: isId ? "Salin dan tempel ke AI" : "Copy and paste into your AI app",
        text: isId
          ? "Klik Copy Prompt atau unduh .md lalu tempel ke ChatGPT, Claude, Gemini, atau Perplexity."
          : "Click Copy Prompt or download .md and paste it into ChatGPT, Claude, Gemini, or Perplexity.",
      },
    ],
  };

  const related = agents
    .filter((b) => b.slug !== a.slug && b.category === a.category)
    .slice(0, 4);

  return (
    <div className="ns ns-wrap ns-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(crumbs).replaceAll("<", "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howTo).replaceAll("<", "\\u003c"),
        }}
      />

      <div className="ns-detail-nav">
        <Link prefetch={false} className="ns-link" href={toolkit}>
          <ArrowLeft size={17} />{" "}
          {isId ? "Semua Prompt Library" : "All AI agents"}
        </Link>
        {a.opc && (
          <Link className="ns-link" href="/opc">
            OPC · {a.opc.division}
            {a.opc.track && " · Track " + a.opc.track} <ArrowRight size={15} />
          </Link>
        )}
      </div>

      <header className="ns-detail-hero">
        <div className="ns-detail-hero-top">
          <div className="ns-pcard-badges">
            <span className="ns-role">
              {getCategoryLabel(a.category, locale)}
            </span>
            {a.opc && (
              <span className="ns-pcard-opc">
                OPC · {a.opc.division}
                {a.opc.track ? ` (${a.opc.track})` : ""}
              </span>
            )}
          </div>
          <Save slug={a.slug} name={a.name} />
        </div>
        <h1>{a.name}</h1>
        <p>{a.summary}</p>
      </header>

      <Editor ai={providerStatus.overview} key={a.slug} agent={a} locale={locale} />

      <div className="ns-detail-extras">
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Input Konteks" : "Example context brief"}</h2>
          <p>{a.example}</p>
        </div>
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Hasil Output" : "Sample output"}</h2>
          <p>{a.result}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="ns-related-block">
          <h2>
            {isId
              ? `Prompt lainnya di ${getCategoryLabel(a.category, locale)}`
              : `More prompts in ${getCategoryLabel(a.category, locale)}`}
          </h2>
          <div className="ns-related-links">
            {related.map((b) => (
              <Link
                prefetch={false}
                key={b.slug}
                href={toolkit + "/" + b.slug}
                className="ns-related-pill"
              >
                <div>
                  <strong>{b.name}</strong>
                  <span>{b.summary}</span>
                </div>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
