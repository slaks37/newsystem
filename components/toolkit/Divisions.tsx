"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Search,
  Package,
  Megaphone,
  Image as Artwork,
  Handshake,
  Truck,
  Calculator,
  Sparkles,
} from "lucide-react";
import type { Agent } from "@/lib/data/agents";
import { localizeAgent } from "@/lib/data/agents-id";
import {
  OPC_DIVISION_META,
  buildReadyPrompt,
  getOpcDivisionLabel,
} from "@/lib/data/prompt-library";
import { Portrait, Save } from "./Library";
import { readSavedOpcContext } from "./Memory";
import { trackAppEvent } from "@/lib/analytics/client-track";
import type { Locale } from "@/lib/i18n/locale";

const icons = [
  Compass,
  Search,
  Package,
  Megaphone,
  Artwork,
  Handshake,
  Truck,
  Calculator,
];

export function Divisions({
  items,
  locale = "id",
}: {
  items: Agent[];
  locale?: Locale;
}) {
  const isId = locale === "id";
  const [track, choose] = useState("All");
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const available = items.filter((a) => {
    const matchTrack =
      track === "All" || !a.opc?.track || a.opc.track === track;
    const localId = localizeAgent(a, "id");
    const matchQuery =
      !q ||
      [
        a.name,
        a.summary,
        localId.name,
        localId.summary,
        a.opc?.division || "",
        a.opc ? getOpcDivisionLabel(a.opc.division, "id") : "",
        ...a.paths.map((p) => p.focus),
        ...localId.paths.map((p) => p.focus),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    return matchTrack && matchQuery;
  });

  const groups = Array.from(new Set(items.map((a) => a.opc!.division)));

  const handleQuickCopy = async (agent: Agent) => {
    const businessContext = readSavedOpcContext();
    const prompt = buildReadyPrompt(
      agent,
      {
        language: isId ? "Bahasa Indonesia" : "English",
        businessContext,
      },
      locale,
    );
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedSlug(agent.slug);
      trackAppEvent({
        eventType: "prompt_copy",
        targetSlug: agent.slug,
        locale,
      });
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === agent.slug ? null : prev));
      }, 2200);
    } catch {
      // Fallback handled on detail page
    }
  };

  return (
    <>
      <div className="ns-filter ns-plib-filter ns-tracks">
        <label>
          <Search size={19} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={isId ? "Cari skill OPC" : "Search OPC skills"}
            placeholder={
              isId
                ? "Cari agent & prompt OPC (mis. strategi, riset, konten, keuangan)…"
                : "Search OPC agents & prompts (e.g. strategy, research, content, finance)…"
            }
          />
        </label>
        <div className="ns-plib-cats">
          {["All", "A", "B"].map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={track === t}
              onClick={() => choose(t)}
            >
              {t === "All"
                ? isId
                  ? `Semua skill (${items.length})`
                  : `All skills (${items.length})`
                : isId
                  ? `Jalur ${t}`
                  : `Track ${t}`}
            </button>
          ))}
          <span role="status" className="ns-plib-count">
            {available.length} {isId ? "skill tampil" : "skills"}
          </span>
        </div>
      </div>

      <div className="ns-plib-groups">
        {groups.map((group, i) => {
          const Icon = icons[i % icons.length];
          const groupSkills = available.filter(
            (a) => a.opc!.division === group,
          );
          if (!groupSkills.length) return null;
          const divMeta = OPC_DIVISION_META[group];
          const divTitle = divMeta
            ? isId
              ? divMeta.idTitle
              : divMeta.enTitle
            : getOpcDivisionLabel(group, locale);
          const desc = divMeta ? (isId ? divMeta.idDesc : divMeta.enDesc) : "";

          return (
            <section key={group} className="ns-plib-group">
              <div className="ns-plib-group-head">
                <div>
                  <div className="ns-plib-group-title">
                    <span className="ns-opc-div-icon">
                      <Icon size={18} />
                    </span>
                    <h2>{divTitle}</h2>
                    <span className="ns-plib-count">
                      {groupSkills.length} {isId ? "agent" : "agents"}
                    </span>
                  </div>
                  {desc && <p>{desc}</p>}
                </div>
              </div>

              <div className="ns-grid ns-pgrid">
                {groupSkills.map((a) => {
                  const local = localizeAgent(a, locale);
                  return (
                    <article key={a.slug} className="ns-card ns-pcard">
                      <Link
                        prefetch={false}
                        href={"/ai-agents-toolkit/" + a.slug}
                        className="ns-pcard-main"
                      >
                        <Portrait agent={a} />
                        <div className="ns-pcard-content">
                          <div className="ns-pcard-badges">
                            <span className="ns-pcard-opc">
                              {divTitle}
                              {a.opc?.track
                                ? isId
                                  ? ` · Jalur ${a.opc.track}`
                                  : ` · Track ${a.opc.track}`
                                : ""}
                            </span>
                          </div>
                          <h3>
                            <span>{local.name}</span>
                            <ArrowUpRight size={18} />
                          </h3>
                          <p>{local.summary}</p>
                          <div className="ns-pcard-tags">
                            {local.paths.map((p) => (
                              <span key={p.focus}>{p.focus}</span>
                            ))}
                          </div>
                        </div>
                      </Link>

                      <Save slug={a.slug} name={local.name} locale={locale} />

                      <div className="ns-pcard-foot">
                        <Link
                          prefetch={false}
                          href={"/ai-agents-toolkit/" + a.slug}
                          className="ns-pcard-open"
                        >
                          <Sparkles size={14} />
                          <span>{isId ? "Isi Konteks" : "Customize"}</span>
                        </Link>
                        <button
                          type="button"
                          className="ns-pcard-copy"
                          onClick={() => handleQuickCopy(a)}
                        >
                          {copiedSlug === a.slug ? (
                            <>
                              <Check size={14} />
                              <span>{isId ? "Tersalin!" : "Copied!"}</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} />
                              <span>
                                {isId ? "Copy Prompt" : "Quick Copy"}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
