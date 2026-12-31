import { status } from "@/lib/cms/provider";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ListChecks } from "lucide-react";
import { readEntry, readCatalog } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
import { Editor, Portrait, Save } from "@/components/toolkit/Library";
import { localizeAgent } from "@/lib/data/agents-id";
import {
  buildDetailedTaskSteps,
  getCategoryLabel,
  getOpcDivisionLabel,
} from "@/lib/data/prompt-library";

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
  const local = localizeAgent(a, locale);
  return meta(
    toolkit + "/" + a.slug,
    isId
      ? `${local.name} — Template Prompt AI Siap Copy`
      : `${local.name} — AI Prompt Template`,
    isId
      ? `${local.summary} Dilengkapi workflow langkah-demi-langkah di dalam Task. Isi konteks Anda lalu copy ke ChatGPT, Claude, atau Gemini.`
      : `${local.summary} Includes detailed step-by-step workflow inside Task. Fill in your context and copy into ChatGPT, Claude, or Gemini.`,
    {
      keywords: [
        local.name,
        a.name,
        getCategoryLabel(a.category, locale),
        a.opc ? getOpcDivisionLabel(a.opc.division, locale) : "",
        ...local.paths.map((p) => p.focus),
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
  const local = localizeAgent(a, locale);
  const workflowSteps = buildDetailedTaskSteps(a, 0, locale);

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      [config.branding.siteName || "NewSystem", "/"],
      [isId ? "Pustaka AI Agents" : "AI Agent Library", toolkit],
      [local.name, toolkit + "/" + a.slug],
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
    name: `${local.name} — ${local.summary}`,
    description: local.summary,
    step: workflowSteps.map((stepText, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: isId ? `Langkah ${index + 1}` : `Step ${index + 1}`,
      text: stepText,
    })),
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
          {isId ? "Semua AI Agents & Prompt" : "All AI agents"}
        </Link>
        {a.opc && (
          <Link className="ns-link" href="/opc">
            OPC · {getOpcDivisionLabel(a.opc.division, locale)}
            {a.opc.track
              ? isId
                ? ` · Jalur ${a.opc.track}`
                : ` · Track ${a.opc.track}`
              : ""}{" "}
            <ArrowRight size={15} />
          </Link>
        )}
      </div>

      <header className="ns-detail-hero">
        <div className="ns-profile">
          <Portrait agent={a} />
          <Save slug={a.slug} name={local.name} locale={locale} />
        </div>
        <div>
          <div className="ns-detail-hero-top">
            <div className="ns-pcard-badges">
              <span className="ns-role">
                {getCategoryLabel(a.category, locale)}
              </span>
              {a.opc && (
                <span className="ns-pcard-opc">
                  OPC · {getOpcDivisionLabel(a.opc.division, locale)}
                  {a.opc.track ? ` (${a.opc.track})` : ""}
                </span>
              )}
            </div>
          </div>
          <h1>{local.name}</h1>
          <p>{local.summary}</p>
        </div>
      </header>

      <Editor
        ai={providerStatus.overview}
        key={a.slug}
        agent={a}
        locale={locale}
      />

      <section className="ns-workflow-card">
        <h2>
          <ListChecks size={19} className="text-[#1557f9]" />
          <span>
            {isId
              ? "Cara Pengerjaan di dalam Task (Step-by-Step Workflow Detail)"
              : "Detailed Step-by-Step Execution Workflow (inside Task)"}
          </span>
        </h2>
        <p>
          {isId
            ? "Seluruh tahapan operasional di bawah ini sudah otomatis tertanam di dalam bagian ## Task saat Anda menyalin prompt:"
            : "Every operational stage below is automatically embedded inside the ## Task section when you copy the prompt:"}
        </p>
        <ol className="ns-workflow-steps">
          {workflowSteps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="ns-detail-extras">
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Input Konteks" : "Example context brief"}</h2>
          <p>{local.example}</p>
        </div>
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Hasil Output" : "Sample output"}</h2>
          <p>{local.result}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="ns-related-block">
          <h2>
            {isId
              ? `Agent & Prompt lainnya di ${getCategoryLabel(a.category, locale)}`
              : `More prompts in ${getCategoryLabel(a.category, locale)}`}
          </h2>
          <div className="ns-related-links">
            {related.map((b) => {
              const localB = localizeAgent(b, locale);
              return (
                <Link
                  prefetch={false}
                  key={b.slug}
                  href={toolkit + "/" + b.slug}
                  className="ns-related-pill"
                >
                  <div>
                    <strong>{localB.name}</strong>
                    <span>{localB.summary}</span>
                  </div>
                  <ArrowRight size={16} />
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
