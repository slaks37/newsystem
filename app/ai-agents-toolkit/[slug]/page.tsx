import { status } from "@/lib/cms/provider";

import { notFound } from "next/navigation";

import { readEntry, relatedAgents } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
import { Workspace } from "@/components/toolkit/Workspace";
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
      ? `${local.name} — Agen AI untuk bekerja`
      : `${local.name} — AI Prompt Template`,
    isId
      ? `${local.summary} Pilih tingkat bantuan dan siapkan prompt sesuai kebutuhan Anda.`
      : `${local.summary} Choose an exercise, customize the brief and take your prompt to your AI app.`,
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
  const [a, config, providerStatus] = await Promise.all([
    getAgent(props),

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

  const related = await relatedAgents(a.slug, a.category);
  return (
    <>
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

      <Workspace
        agent={a}
        locale={locale}
        ai={providerStatus.overview}
        related={related}
      />
    </>
  );
}
