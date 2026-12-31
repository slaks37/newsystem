import { Workspace } from "@/components/toolkit/Workspace";
import { status } from "@/lib/cms/provider";
import { notFound } from "next/navigation";
import { readEntry } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { jobs, families } from "@/lib/data/jobs";
import { localizeAgent } from "@/lib/data/agents-id";
import { jobTitleId } from "@/lib/data/job-language";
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
      ? `${jobTitleId(job.code, job.title)} — Prompt AI Berdasarkan Profesi`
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
  return (
    <Workspace
      agent={job.agent}
      locale={locale}
      ai={providerStatus.overview}
      job={{ ...job, family: families[job.code.slice(0, 2)][0] }}
    />
  );
}
