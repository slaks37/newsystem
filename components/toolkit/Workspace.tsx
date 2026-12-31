import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import type { Agent } from "@/lib/data/agents";
import type { Locale } from "@/lib/i18n/locale";
import { outcomesFor } from "@/lib/data/assignments";
import { localizeAgent, JOB_FAMILY_LABELS_ID } from "@/lib/data/agents-id";
import { activityName, jobTitleId } from "@/lib/data/job-language";
import { getCategoryLabel, getOpcDivisionLabel } from "@/lib/data/prompt-core";
import { Editor } from "./Editor";
import { Save, Portrait } from "./Library";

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
  return (
    <div className="ns wk-workspace">
      <div className="ns-wrap">
        <nav
          className="wk-crumb"
          aria-label={t("Lokasi halaman", "Breadcrumb")}
        >
          <Link prefetch={false} href={back}>
            <ArrowLeft size={16} />
            {label}
          </Link>
          <ChevronRight size={14} />
          <span>
            {category}
            {a.opc?.track ? " · " + a.opc.track : ""}
          </span>
        </nav>
        <header className="wk-profile">
          <Portrait agent={a} />
          <div>
            <h1>
              {job
                ? id
                  ? jobTitleId(job.code, job.title)
                  : job.title
                : a.name}
            </h1>
            <p>{a.summary}</p>
          </div>
          <Save slug={a.slug} name={a.name} locale={locale} />
        </header>
        <Editor
          key={a.slug}
          agent={a}
          locale={locale}
          ai={ai}
          goals={outcomesFor(a, locale)}
        />
        {job && (
          <section className="wk-basis">
            {id && jobTitleId(job.code, job.title) !== job.title && (
              <p>
                <strong>Nama profesi di O*NET</strong>
                <span lang="en">{job.title}</span>
              </p>
            )}
            {job.skills.length > 0 && (
              <p>
                <strong>
                  {t("Keahlian yang bisa dilatih", "Skills to practice")}
                </strong>
                {(a.practiceSkills ?? job.skills).join(" · ")}
              </p>
            )}
            {job.activities.length > 0 && (
              <p>
                <strong>{t("Aktivitas kerja", "Work activities")}</strong>
                {(id ? job.activities.map(activityName) : job.activities).join(
                  " · ",
                )}
              </p>
            )}
            <Link prefetch={false} href="/jobs#sources">
              {job.code} · O*NET® 31.1 · USDOL/ETA · CC BY 4.0 ·{" "}
              {t("Diadaptasi oleh NewSystem", "Adapted by NewSystem")}
            </Link>
          </section>
        )}
        {related.length > 0 && (
          <section className="wk-related">
            <h2>{t("Agen terkait", "Related agents")}</h2>
            <div>
              {related.map((other) => {
                const b = localizeAgent(other, locale);
                return (
                  <Link
                    key={b.slug}
                    prefetch={false}
                    href={"/ai-agents-toolkit/" + b.slug}
                  >
                    <Portrait agent={b} />
                    {b.name}
                    <ArrowUpRight size={16} />
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
