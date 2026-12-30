import Link from "next/link";
import type { Metadata } from "next";
import { AI_DESTINATIONS } from "@/lib/data/ai-destinations";
import { AlertCircle, ArrowRight, ExternalLink, Package } from "lucide-react";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";

export async function generateMetadata(): Promise<Metadata> {
  return resolvePageMetadata("/platforms", {
    title: "Supported AI Platforms & Onboarding Guides",
    description:
      "Compare and configure Google AI Studio, Google Antigravity, ChatGPT/Codex, Claude/Claude Code, Cursor, and other compatible AI coding agents with NewSystem.",
  });
}

export default function PlatformsPage() {
  return (
    <div className="bg-slate-50 py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
            AI Handoff &amp; Compatibility
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Supported AI Coding Platforms
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Not all AI tools support identical workflows. Choose the platform that matches your
            stage — start fast in Google AI Studio Build, then move to an agentic workspace for the
            complete production system.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {AI_DESTINATIONS.map((dest) => (
            <section
              key={dest.key}
              id={dest.key}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold text-navy">{dest.name}</h2>
                    <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-blue">
                      {dest.badge}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      Recommended: {dest.recommendedMode === "QUICK_PROTOTYPE" ? "Quick Prototype" : "Complete System"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{dest.description}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  {dest.guidePath && (
                    <Link
                      href={dest.guidePath}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-blue px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      10-Step Guide
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  {!dest.officialUrl.includes("newsystem.space") && (
                    <a
                      href={dest.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Official Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Setup Instructions
                  </h3>
                  <ol className="mt-2.5 space-y-2 text-sm text-slate-700">
                    {dest.setupSteps.map((st, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-mono text-xs font-bold text-brand-blue">{idx + 1}.</span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                      <Package className="h-3.5 w-3.5 text-brand-blue" />
                      Prompt Format &amp; Package
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-slate-700">{dest.promptFormat}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {dest.packageInstructions}
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                      <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                      Known Limitations
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-amber-900">
                      {dest.limitations.map((lim, i) => (
                        <li key={i}>{lim}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
