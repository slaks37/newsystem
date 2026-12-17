"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Building2,
  Cpu,
  FileCode2,
  FolderKanban,
  Loader2,
  ShieldAlert,
  Users,
} from "lucide-react";

interface OverviewData {
  metrics: {
    totalCustomers: number;
    totalOrganizations: number;
    totalProjects: number;
    avgIntakeAnswered: number;
    totalDocuments: number;
    totalArtifacts: number;
    totalGenerationRuns: number;
    completedRuns: number;
    failedRuns: number;
  };
  providers: Array<{ id: string; name: string; configured: boolean; model: string; envVar: string }>;
  organizations: Array<{ id: string; name: string; plan: string; isDemo: boolean; createdAt: string }>;
  projects: Array<{ id: string; name: string; industry: string; status: string; answeredCount: number; isSample: boolean; updatedAt: string }>;
  runs: Array<{ id: string; runType: string; status: string; provider: string; model: string | null; durationMs: number | null; errorMessage: string | null; createdAt: string }>;
}

export function BuilderAdminClient() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/builder/overview");
        if (!res.ok) {
          const d = await res.json();
          setError(d.error || "Unable to load admin metrics.");
          return;
        }
        setData(await res.json());
      } catch {
        setError("Network error.");
      }
    })();
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading System Builder operations…
      </div>
    );
  }

  const m = data.metrics;
  const stats = [
    { label: "Customers", value: m.totalCustomers, icon: Users },
    { label: "Organizations", value: m.totalOrganizations, icon: Building2 },
    { label: "Projects", value: m.totalProjects, icon: FolderKanban },
    { label: "Avg Intake", value: `${m.avgIntakeAnswered}/70`, icon: Activity },
    { label: "Prompt Artifacts", value: m.totalArtifacts, icon: FileCode2 },
    { label: "Runs (OK / Fail)", value: `${m.completedRuns} / ${m.failedRuns}`, icon: Cpu },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">System Builder Operations</h1>
          <p className="text-xs text-slate-600">
            Monitor customers, isolated organizations, projects, intake completion, AI provider
            readiness, and generation runs.
          </p>
        </div>
        <Link
          href="/admin/builder/templates"
          className="rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Manage Templates &amp; Destinations
        </Link>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>
          Privacy guardrail: Only metadata and operational telemetry are shown below. Raw customer
          documents and sensitive intake responses remain restricted to owning tenants.
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <Icon className="h-4 w-4 text-brand-blue" />
              <p className="mt-2 text-xl font-extrabold text-navy">{s.value}</p>
              <p className="text-[11px] font-medium text-slate-500">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* AI Provider Status */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-navy">AI Provider Configuration</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.providers.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-navy">{p.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    p.configured ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {p.configured ? "READY" : "NOT SET"}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] text-slate-500">Model: {p.model}</p>
              <p className="font-mono text-[10px] text-slate-400">Env: {p.envVar}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects & Runs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-navy">Recent Projects</h2>
          <table className="w-full text-left text-xs">
            <thead className="border-b text-[10px] uppercase text-slate-500">
              <tr>
                <th className="py-2">Project</th>
                <th className="py-2">Industry</th>
                <th className="py-2">Intake</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.projects.slice(0, 15).map((p) => (
                <tr key={p.id}>
                  <td className="py-2 font-semibold text-navy">
                    {p.name} {p.isSample && <span className="text-[10px] text-indigo-600">(POC)</span>}
                  </td>
                  <td className="py-2 text-slate-600">{p.industry}</td>
                  <td className="py-2 font-mono">{p.answeredCount}/70</td>
                  <td className="py-2 text-[10px] font-bold uppercase text-brand-blue">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-navy">AI Generation Runs</h2>
          <table className="w-full text-left text-xs">
            <thead className="border-b text-[10px] uppercase text-slate-500">
              <tr>
                <th className="py-2">Type</th>
                <th className="py-2">Provider</th>
                <th className="py-2">Status</th>
                <th className="py-2">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.runs.slice(0, 15).map((r) => (
                <tr key={r.id}>
                  <td className="py-2 font-mono text-[11px] font-semibold">{r.runType}</td>
                  <td className="py-2 text-slate-600">{r.provider}</td>
                  <td className="py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        r.status === "COMPLETED"
                          ? "bg-emerald-100 text-emerald-800"
                          : r.status === "FAILED"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="py-2 font-mono text-[10px] text-slate-500">
                    {r.durationMs ? `${r.durationMs}ms` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
