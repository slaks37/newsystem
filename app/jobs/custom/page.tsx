import { status } from "@/lib/cms/provider";
import Link from "next/link";
import { ArrowLeft, ListChecks } from "lucide-react";
import { Editor, Portrait, Save } from "@/components/toolkit/Library";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";
import { readEntry } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { localizeAgent } from "@/lib/data/agents-id";
import { buildDetailedTaskSteps } from "@/lib/data/prompt-library";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  return resolvePageMetadata("/jobs/custom", {
    title: isId
      ? "Buat Prompt AI untuk Peran Kustom Anda"
      : "Build an AI Prompt for Your Custom Role",
    description: isId
      ? "Rancang prompt AI terstruktur (Role, Context, Task + Step-by-Step Workflow, Format, Audience) untuk peran bisnis atau pekerjaan khusus Anda."
      : "Create a structured AI prompt (Role, Context, Task + Step-by-Step Workflow, Format, Audience) for a local, new, or hybrid job.",
  });
}

export default async function Custom() {
  const [custom, config, providerStatus] = await Promise.all([
    readEntry("custom-role", "custom"),
    getWebsiteConfig(),
    status(),
  ]);
  if (!custom) notFound();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  const local = localizeAgent(custom, locale);
  const workflowSteps = buildDetailedTaskSteps(custom, 0, locale);

  return (
    <div className="ns ns-wrap ns-page">
      <div className="ns-detail-nav">
        <Link className="ns-link" href="/jobs">
          <ArrowLeft size={16} />
          {isId ? "Semua profesi & pekerjaan" : "All professions"}
        </Link>
      </div>

      <header className="ns-detail-hero">
        <div className="ns-profile">
          <Portrait agent={custom} />
          <Save slug={custom.slug} name={local.name} locale={locale} />
        </div>
        <div>
          <span className="ns-role">
            {isId ? "Peran Kustom" : "Custom Role"}
          </span>
          <h1>
            {isId
              ? "Buat Prompt untuk Peran Kustom"
              : "Create a custom role prompt"}
          </h1>
          <p>
            {isId
              ? "Jelaskan pekerjaan atau fungsi tim Anda dengan kata-kata sendiri. Gabungkan istilah lokal maupun beberapa tanggung jawab sekaligus."
              : "Describe your job in your own words. Include local terms or combine duties from several roles."}
          </p>
        </div>
      </header>

      <Editor
        ai={providerStatus.overview}
        agent={custom}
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
        <ol className="ns-workflow-steps">
          {workflowSteps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="ns-detail-extras">
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Input Konteks" : "Example brief"}</h2>
          <p>{local.example}</p>
        </div>
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Hasil Output" : "Sample result"}</h2>
          <p>{local.result}</p>
        </div>
      </div>
    </div>
  );
}
