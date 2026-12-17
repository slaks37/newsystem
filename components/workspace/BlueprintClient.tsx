"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Loader2,
  RefreshCw,
  Save,
} from "lucide-react";
import type { BlueprintOutput } from "@/lib/ai/blueprint-generator";

interface BlueprintRecord extends Omit<BlueprintOutput, "modules"> {
  id: string;
  version: number;
  status: string;
}

interface ModuleRecord {
  id: string;
  name: string;
  slug: string;
  purpose: string;
  usersJson: string[];
  featuresJson: string[];
  inputsJson: string[];
  outputsJson: string[];
  businessRulesJson: string[];
  dependenciesJson: string[];
  acceptanceCriteriaJson: string[];
  priority: string;
}

const TABS = [
  "BRD",
  "Architecture",
  "Modules",
  "Database & ERD",
  "Roles & RBAC",
  "UI/UX & Nav",
  "Workflows",
  "APIs & Integrations",
  "Security",
  "Testing & Roadmap",
] as const;

export function BlueprintClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [bp, setBp] = useState<BlueprintRecord | null>(null);
  const [modules, setModules] = useState<ModuleRecord[]>([]);
  const [tab, setTab] = useState<(typeof TABS)[number]>("BRD");
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);
  const [summaryDraft, setSummaryDraft] = useState("");
  const [savedNotice, setSavedNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/blueprint`);
      const data = await res.json();
      setBp(data.blueprint || null);
      setModules(data.modules || []);
      setSummaryDraft(data.blueprint?.brd?.executiveSummary || "");
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleGenerate = async () => {
    setRunning(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/blueprint`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setBp(data.blueprint);
        setModules(data.modules || []);
        setSummaryDraft(data.blueprint?.brd?.executiveSummary || "");
        router.refresh();
      }
    } finally {
      setRunning(false);
    }
  };

  const handleSaveBrd = async () => {
    if (!bp) return;
    setSaving(true);
    setSavedNotice("");
    try {
      const res = await fetch(`/api/projects/${projectId}/blueprint`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blueprintId: bp.id,
          brd: { ...bp.brd, executiveSummary: summaryDraft },
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setBp(data.blueprint);
        setSavedNotice("Saved!");
        setTimeout(() => setSavedNotice(""), 2000);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleApprove = async () => {
    if (!bp) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/blueprint`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blueprintId: bp.id, status: "APPROVED" }),
      });
      const data = await res.json();
      if (res.ok) {
        setBp(data.blueprint);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-16 text-center text-sm text-slate-500">
        Loading blueprint…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-navy">
            <Layers className="h-5 w-5 text-brand-blue" />
            15-Part System Blueprint
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Review, edit, and approve your BRD, architecture, modules, database schema, RBAC,
            workflows, security, and rollout roadmap before generating build prompts.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
            {bp ? "Regenerate Blueprint" : "Generate Blueprint"}
          </button>
          {bp && bp.status !== "APPROVED" && (
            <button
              type="button"
              onClick={handleApprove}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" /> Approve Blueprint
            </button>
          )}
        </div>
      </div>

      {!bp ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-14 text-center">
          <Layers className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-sm font-bold text-navy">No blueprint generated yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Click &ldquo;Generate Blueprint&rdquo; to compile your 15-part specification.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 px-4 pt-3">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`shrink-0 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                  tab === t
                    ? "border-brand-blue text-brand-blue"
                    : "border-transparent text-slate-500 hover:text-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="p-6 text-xs">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold text-brand-cyan">
                v{bp.version}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  bp.status === "APPROVED"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {bp.status}
              </span>
            </div>

            {tab === "BRD" && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block font-bold text-navy">
                    Executive Summary (Editable)
                  </label>
                  <textarea
                    rows={4}
                    value={summaryDraft}
                    onChange={(e) => setSummaryDraft(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed text-slate-800 focus:border-brand-blue focus:outline-none"
                  />
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveBrd}
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-700"
                    >
                      <Save className="h-3.5 w-3.5" /> Save Changes
                    </button>
                    {savedNotice && <span className="font-semibold text-emerald-600">{savedNotice}</span>}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Box title="Objectives" items={bp.brd.objectives} />
                  <Box title="Success Metrics" items={bp.brd.successMetrics} />
                  <Box title="In Scope (Phase 1)" items={bp.brd.inScope} />
                  <Box title="Out of Scope (Phase 2)" items={bp.brd.outOfScopePhase1} />
                </div>
              </div>
            )}

            {tab === "Architecture" && (
              <dl className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {Object.entries(bp.architecture).map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <dt className="font-bold uppercase tracking-wider text-slate-500">{k}</dt>
                    <dd className="mt-1 leading-relaxed text-slate-800">{String(v)}</dd>
                  </div>
                ))}
              </dl>
            )}

            {tab === "Modules" && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {modules.map((m) => (
                  <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-navy">{m.name}</h3>
                      <span className="rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand-blue">
                        {m.priority}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{m.purpose}</p>
                    <p className="mt-2 font-semibold text-slate-700">Features:</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600">
                      {m.featuresJson.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                    <p className="mt-2 font-semibold text-slate-700">Acceptance Criteria:</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600">
                      {m.acceptanceCriteriaJson.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {tab === "Database & ERD" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="mb-2 font-bold text-navy">Entity Relationships</h3>
                  <ul className="space-y-1 text-slate-700">
                    {bp.erModel.map((r, i) => (
                      <li key={i}>
                        <code>{r.from}</code> <strong>{r.cardinality}</strong> <code>{r.to}</code> —{" "}
                        {r.description}
                      </li>
                    ))}
                  </ul>
                </div>
                {bp.databaseSchema.map((t) => (
                  <div key={t.name} className="overflow-x-auto rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between bg-slate-100 px-4 py-2">
                      <span className="font-mono font-bold text-navy">{t.name}</span>
                      <span className="text-[10px] font-semibold text-slate-500">{t.ownership}</span>
                    </div>
                    <table className="w-full text-left">
                      <thead className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                        <tr>
                          <th className="px-4 py-2">Column</th>
                          <th className="px-4 py-2">Type</th>
                          <th className="px-4 py-2">Constraints</th>
                          <th className="px-4 py-2">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {t.columns.map((c) => (
                          <tr key={c.name}>
                            <td className="px-4 py-1.5 font-mono font-semibold">{c.name}</td>
                            <td className="px-4 py-1.5 font-mono text-brand-blue">{c.type}</td>
                            <td className="px-4 py-1.5 text-slate-600">{c.constraints}</td>
                            <td className="px-4 py-1.5 text-slate-500">{c.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            )}

            {tab === "Roles & RBAC" && (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[10px] uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-2">Role</th>
                      <th className="px-4 py-2">Scope</th>
                      <th className="px-4 py-2">Can Approve</th>
                      <th className="px-4 py-2">Restricted From</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bp.rolesPermissions.map((r) => (
                      <tr key={r.role}>
                        <td className="px-4 py-2 font-bold text-navy">{r.role}</td>
                        <td className="px-4 py-2 text-slate-700">{r.scope}</td>
                        <td className="px-4 py-2 text-slate-600">{r.canApprove}</td>
                        <td className="px-4 py-2 text-rose-700">{r.restrictedFrom}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "UI/UX & Nav" && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-bold text-navy">UI/UX Direction</h3>
                  <p className="mt-1 text-slate-700">{bp.uiUxBlueprint.designDirection}</p>
                  <p className="mt-2"><strong>Typography:</strong> {bp.uiUxBlueprint.typography}</p>
                  <p className="mt-1"><strong>Languages:</strong> {bp.uiUxBlueprint.languages}</p>
                  <p className="mt-1"><strong>Accessibility:</strong> {bp.uiUxBlueprint.accessibility}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.entries(bp.uiUxBlueprint.palette).map(([k, v]) => (
                      <div key={k} className="flex items-center gap-1.5 rounded border border-slate-200 bg-white px-2 py-1">
                        <span className="h-3 w-3 rounded" style={{ backgroundColor: v }} />
                        <span className="font-mono text-[10px]">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-bold text-navy">Navigation &amp; Pages</h3>
                  <ul className="mt-2 space-y-1.5 text-slate-700">
                    {bp.navigation.map((n) => (
                      <li key={n.path}>
                        <code>{n.path}</code> — <strong>{n.label}</strong>{" "}
                        <span className="text-slate-400">({n.section})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === "Workflows" && (
              <div className="space-y-4">
                {bp.workflows.map((w) => (
                  <div key={w.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="font-bold text-navy">{w.name}</h3>
                    <p className="mt-1"><strong>Trigger:</strong> {w.trigger}</p>
                    <p className="mt-1"><strong>Steps:</strong> {w.steps.join(" → ")}</p>
                    <p className="mt-1"><strong>Approvals:</strong> {w.approvals}</p>
                    <p className="mt-1"><strong>Notifications:</strong> {w.notifications}</p>
                    <p className="mt-1 text-slate-600"><strong>Error Handling:</strong> {w.errorHandling}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === "APIs & Integrations" && (
              <div className="space-y-4">
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left">
                    <thead className="border-b bg-slate-50 text-[10px] uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-2">Method</th>
                        <th className="px-4 py-2">Path</th>
                        <th className="px-4 py-2">Purpose</th>
                        <th className="px-4 py-2">Auth</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bp.apiRequirements.map((a, i) => (
                        <tr key={i}>
                          <td className="px-4 py-1.5 font-mono font-bold text-brand-blue">{a.method}</td>
                          <td className="px-4 py-1.5 font-mono">{a.path}</td>
                          <td className="px-4 py-1.5">{a.purpose}</td>
                          <td className="px-4 py-1.5 text-slate-500">{a.auth}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {bp.integrations.map((intg) => (
                    <div key={intg.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <h4 className="font-bold text-navy">{intg.name} ({intg.category})</h4>
                      <p className="mt-1"><strong>Prototype:</strong> {intg.modeInPrototype}</p>
                      <p className="mt-1"><strong>Production:</strong> {intg.productionRequirement}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "Security" && (
              <dl className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {Object.entries(bp.securityArchitecture).map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <dt className="font-bold uppercase tracking-wider text-slate-500">{k}</dt>
                    <dd className="mt-1 leading-relaxed text-slate-800">{String(v)}</dd>
                  </div>
                ))}
              </dl>
            )}

            {tab === "Testing & Roadmap" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <Box title="Unit Tests" items={bp.testingRequirements.unit} />
                  <Box title="Integration Tests" items={bp.testingRequirements.integration} />
                  <Box title="Permission Tests" items={bp.testingRequirements.permissions} />
                </div>
                <div className="space-y-3">
                  {bp.roadmap.map((r) => (
                    <div key={r.phase} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <h3 className="font-bold text-navy">{r.phase}</h3>
                      <p className="mt-1 text-slate-700">{r.goal}</p>
                      <p className="mt-1"><strong>Deliverables:</strong> {r.deliverables.join(", ")}</p>
                      <p className="mt-1 text-emerald-700"><strong>Exit Gate:</strong> {r.exitGate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <Link
          href={`/workspace/${projectId}/prompts`}
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-700"
        >
          Continue to Step 5: Generate Prompts &amp; Export <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function Box({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="font-bold text-navy">{title}</h3>
      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
        {(items || []).map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
