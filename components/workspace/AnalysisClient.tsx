"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

interface AnalysisRecord {
  id: string;
  version: number;
  status: string;
  summary: string;
  businessModel: string;
  operationalStructure: string;
  confirmedInfo: string[];
  userAssumptions: string[];
  aiRecommendations: string[];
  missingInfo: string[];
  conflictingInfo: string[];
  clarifyingQuestions: string[];
  painPoints: string[];
  automationOpportunities: string[];
  reportingNeeds: string[];
  integrationNeeds: string[];
  securityConstraints: string[];
  providerUsed: string;
  createdAt: string;
}

export function AnalysisClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<AnalysisRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [approving, setApproving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/analysis`);
      const data = await res.json();
      setAnalysis(data.latest || null);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleRun = async () => {
    setRunning(true);
    setError("");
    try {
      const res = await fetch(`/api/projects/${projectId}/analysis`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Analysis failed.");
      else {
        setAnalysis(data.analysis);
        router.refresh();
      }
    } catch {
      setError("Network error running analysis.");
    } finally {
      setRunning(false);
    }
  };

  const handleApprove = async () => {
    if (!analysis) return;
    setApproving(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/analysis`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysisId: analysis.id, status: "APPROVED" }),
      });
      const data = await res.json();
      if (res.ok) {
        setAnalysis(data.analysis);
        router.refresh();
      }
    } finally {
      setApproving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-16 text-center text-sm text-slate-500">
        Loading analysis…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-navy">
            <Brain className="h-5 w-5 text-brand-blue" />
            AI Business Analyzer
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Synthesizes your intake answers and uploaded documents into confirmed facts,
            assumptions, AI recommendations, missing info, and detected conflicts.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
          >
            {running ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            {analysis ? "Re-run Analysis" : "Run Business Analysis"}
          </button>
          {analysis && analysis.status !== "APPROVED" && (
            <button
              type="button"
              onClick={handleApprove}
              disabled={approving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" /> Approve Analysis
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700">
          {error}
        </div>
      )}

      {!analysis ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-14 text-center">
          <Brain className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-sm font-bold text-navy">No business analysis generated yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Click &ldquo;Run Business Analysis&rdquo; above to analyze your current answers.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold text-brand-cyan">
                v{analysis.version}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  analysis.status === "APPROVED"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {analysis.status}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Provider: {analysis.providerUsed}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-800">{analysis.summary}</p>
            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 text-xs md:grid-cols-2">
              <div>
                <h3 className="font-bold text-navy">Business Model</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{analysis.businessModel}</p>
              </div>
              <div>
                <h3 className="font-bold text-navy">Operational Structure</h3>
                <p className="mt-1 leading-relaxed text-slate-600">
                  {analysis.operationalStructure}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <CardList
              title="Confirmed Information (From Your Answers & Docs)"
              items={analysis.confirmedInfo}
              tone="emerald"
              icon={ShieldCheck}
            />
            <CardList
              title="User Assumptions (Including Recommended Defaults)"
              items={analysis.userAssumptions}
              tone="slate"
              icon={HelpCircle}
              emptyText="No default assumptions flagged."
            />
            <CardList
              title="AI Recommendations"
              items={analysis.aiRecommendations}
              tone="blue"
              icon={Lightbulb}
            />
            <CardList
              title="Missing Information & Clarifying Questions"
              items={[...analysis.missingInfo, ...analysis.clarifyingQuestions]}
              tone="amber"
              icon={AlertTriangle}
              emptyText="All key questions have been answered."
            />
          </div>

          {analysis.conflictingInfo.length > 0 && (
            <CardList
              title="Detected Conflicting Requirements (Please Resolve)"
              items={analysis.conflictingInfo}
              tone="rose"
              icon={AlertTriangle}
            />
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <CardList title="Pain Points" items={analysis.painPoints} tone="slate" />
            <CardList title="Automation Opportunities" items={analysis.automationOpportunities} tone="slate" />
            <CardList title="Security Constraints" items={analysis.securityConstraints} tone="slate" />
          </div>

          <div className="flex justify-end">
            <Link
              href={`/workspace/${projectId}/blueprint`}
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-700"
            >
              Continue to Step 4: System Blueprint <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function CardList({
  title,
  items,
  tone,
  icon: Icon,
  emptyText = "None listed.",
}: {
  title: string;
  items: string[];
  tone: "emerald" | "blue" | "amber" | "rose" | "slate";
  icon?: React.ComponentType<{ className?: string }>;
  emptyText?: string;
}) {
  const styles = {
    emerald: "border-emerald-200 bg-emerald-50/40",
    blue: "border-blue-200 bg-blue-50/40",
    amber: "border-amber-200 bg-amber-50/40",
    rose: "border-rose-200 bg-rose-50/50",
    slate: "border-slate-200 bg-white",
  }[tone];

  return (
    <div className={`rounded-2xl border p-5 text-xs ${styles}`}>
      <h3 className="flex items-center gap-1.5 font-bold text-navy">
        {Icon && <Icon className="h-4 w-4 text-brand-blue" />}
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="mt-2 italic text-slate-500">{emptyText}</p>
      ) : (
        <ul className="mt-2.5 list-disc space-y-1.5 pl-4 leading-relaxed text-slate-700">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
