"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import type { Agent } from "@/lib/data/agents";
import type { Locale } from "@/lib/i18n/locale";
import type { Outcomes } from "@/lib/data/practice";
import { Editor } from "./Editor";
import { Save, Portrait } from "./Library";

type RelatedCard = Pick<Agent, "slug" | "name" | "category" | "opc">;

function RelatedAgents({
  items,
  locale,
}: {
  items: RelatedCard[];
  locale: Locale;
}) {
  if (!items.length) return null;
  return (
    <section className="wk-related">
      <h2>{locale === "id" ? "Agen terkait" : "Related agents"}</h2>
      <div>
        {items.map((agent) => (
          <Link
            key={agent.slug}
            prefetch={false}
            href={"/ai-agents-toolkit/" + agent.slug}
          >
            <Portrait agent={agent} />
            {agent.name}
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
    </section>
  );
}

// Hydrate the profile and editor together so they always share the same
// locale, brief and related links, even if the server response arrives in chunks.
export function WorkspaceView({
  agent: a,
  locale,
  ai,
  goals,
  back,
  label,
  category,
  title,
  job,
  related,
}: {
  agent: Agent;
  locale: Locale;
  ai: boolean;
  goals: Outcomes;
  back: string;
  label: string;
  category: string;
  title: string;
  job?: {
    code: string;
    originalTitle: string;
    skills: string[];
    activities: string[];
  };
  related: RelatedCard[];
}) {
  const id = locale === "id",
    t = (i: string, e: string) => (id ? i : e);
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
          <Portrait
            agent={{ slug: a.slug, category: a.category, opc: a.opc }}
          />
          <div>
            <h1>{title}</h1>
            <p>{a.summary}</p>
          </div>
          <Save slug={a.slug} name={a.name} locale={locale} />
        </header>
        <Editor key={a.slug} agent={a} locale={locale} ai={ai} goals={goals} />
        {job && (
          <section className="wk-basis">
            {id && title !== job.originalTitle && (
              <p>
                <strong>Nama profesi di O*NET</strong>
                <span lang="en">{job.originalTitle}</span>
              </p>
            )}
            {job.skills.length > 0 && (
              <p>
                <strong>
                  {t("Keahlian yang bisa dilatih", "Skills to practice")}
                </strong>
                {job.skills.join(" · ")}
              </p>
            )}
            {job.activities.length > 0 && (
              <p>
                <strong>{t("Aktivitas kerja", "Work activities")}</strong>
                {job.activities.join(" · ")}
              </p>
            )}
            <Link prefetch={false} href="/jobs#sources">
              {job.code} · O*NET® 31.1 · USDOL/ETA · CC BY 4.0 ·{" "}
              {t("Diadaptasi oleh NewSystem", "Adapted by NewSystem")}
            </Link>
          </section>
        )}
        <RelatedAgents locale={locale} items={related} />
      </div>
    </div>
  );
}
