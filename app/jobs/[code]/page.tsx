import { status } from "@/lib/cms/provider";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ListChecks } from "lucide-react";
import { readEntry } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { jobs, families } from "@/lib/data/jobs";
import { JOB_FAMILY_LABELS_ID, localizeAgent } from "@/lib/data/agents-id";
import { buildDetailedTaskSteps } from "@/lib/data/prompt-library";
import { Editor, Portrait, Save } from "@/components/toolkit/Library";
import { meta } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ code: string }> };

async function find({ params }: Props) {
  const { code } = await params;
  const job = jobs.find((j) => j.code === code) ?? notFound();
  const agent = (await readEntry("job-" + code, "job")) ?? notFound();
  return { ...job, agent, title: agent.name.replace(/ Assistant$/, "") };
}

export async function generateMetadata(props: Props) {
  const [job, config] = await Promise.all([find(props), getWebsiteConfig()]);
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  const local = localizeAgent(job.agent, locale);
  return meta(
    "/jobs/" + job.code,
    isId
      ? `${job.title} — Prompt AI Berdasarkan Profesi`
      : `${job.title} | AI Assistant Prompt`,
    local.summary,
    {
      siteName: config.branding.siteName,
      locale,
    },
  );
}

export default async function Profile(props: Props) {
  const [job, config, providerStatus] = await Promise.all([
    find(props),
    getWebsiteConfig(),
    status(),
  ]);
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  const agent = job.agent;
  const local = localizeAgent(agent, locale);
  const workflowSteps = buildDetailedTaskSteps(agent, 0, locale);
  const rawFamily = families[job.code.slice(0, 2)]?.[0] || "";
  const familyLabel =
    isId && JOB_FAMILY_LABELS_ID[rawFamily]
      ? JOB_FAMILY_LABELS_ID[rawFamily]
      : rawFamily;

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
          <Portrait agent={agent} />
          <Save slug={agent.slug} name={local.name} locale={locale} />
        </div>
        <div>
          <div className="ns-detail-hero-top">
            <div className="ns-pcard-badges">
              <span className="ns-role">
                {familyLabel} · {job.code}
              </span>
            </div>
          </div>
          <h1>{isId ? `Asisten ${job.title}` : job.title}</h1>
          <p>{local.summary}</p>
        </div>
      </header>

      <Editor
        ai={providerStatus.overview}
        key={job.code}
        agent={agent}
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
        {job.skills.length > 0 && (
          <div className="ns-extra-card">
            <h2>{isId ? "Keahlian Utama Profesi" : "Core job skills"}</h2>
            <p>{job.skills.join(" · ")}</p>
          </div>
        )}
        {job.activities.length > 0 && (
          <div className="ns-extra-card">
            <h2>{isId ? "Aktivitas Kerja Harian" : "Work activities"}</h2>
            <p>{job.activities.join(" · ")}</p>
          </div>
        )}
        <div className="ns-extra-card">
          <h2>{isId ? "Contoh Input Konteks" : "Example brief"}</h2>
          <p>{local.example}</p>
        </div>
        <div className="ns-extra-card">
          <h2>{isId ? "Sumber Data Profesi" : "Occupation data source"}</h2>
          <p>
            <Link href="/jobs#sources">
              O*NET® 31.1 Database · USDOL/ETA · CC BY 4.0 ·{" "}
              {isId ? "Diadaptasi oleh NewSystem" : "Adapted by NewSystem"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
