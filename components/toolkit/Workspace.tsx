import type { Agent } from "@/lib/data/agents";
import type { Locale } from "@/lib/i18n/locale";
import { outcomesFor } from "@/lib/data/assignments";
import { localizeAgent, JOB_FAMILY_LABELS_ID } from "@/lib/data/agents-id";
import { activityName, jobTitleId } from "@/lib/data/job-language";
import { getCategoryLabel, getOpcDivisionLabel } from "@/lib/data/prompt-core";
import { WorkspaceView } from "./WorkspaceView";

type Job = {
  title: string;
  code: string;
  family: string;
  skills: string[];
  activities: string[];
};
export function Workspace({
  agent,
  locale,
  job,
  ai,
  related = [],
}: {
  agent: Agent;
  locale: Locale;
  job?: Job;
  ai: boolean;
  related?: Agent[];
}) {
  const a = localizeAgent(agent, locale);
  const id = locale === "id",
    t = (i: string, e: string) => (id ? i : e);
  const back = a.opc
    ? "/opc"
    : job || a.slug === "custom-role"
      ? "/jobs"
      : "/ai-agents-toolkit";
  const label =
    back === "/opc"
      ? t("Bisnis solo", "Solo business")
      : back === "/jobs"
        ? t("Semua profesi", "All professions")
        : t("Pustaka agen", "Agent library");
  const category = job
    ? id
      ? JOB_FAMILY_LABELS_ID[job.code.slice(0, 2)]
      : job.family
    : a.opc
      ? getOpcDivisionLabel(a.opc.division, locale)
      : getCategoryLabel(a.category, locale);
  // Keep the large catalog and localization tables on the server. Only the
  // selected prompt and compact references are needed in the browser.
  const title = job && id ? jobTitleId(job.code, job.title) : job?.title;
  return (
    <WorkspaceView
      agent={a}
      locale={locale}
      ai={ai}
      goals={outcomesFor(a, locale)}
      back={back}
      label={label}
      category={category}
      title={title ?? a.name}
      job={
        job && {
          code: job.code,
          originalTitle: job.title,
          skills: a.practiceSkills ?? job.skills,
          activities: id ? job.activities.map(activityName) : job.activities,
        }
      }
      related={related.map((other) => {
        const { name, slug, category, opc } = localizeAgent(other, locale);
        return { name, slug, category, opc };
      })}
    />
  );
}
