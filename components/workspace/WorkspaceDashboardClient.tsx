"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Copy,
  Download,
  FolderPlus,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { INDUSTRIES } from "@/lib/data/industries";

interface ProjectRow {
  id: string;
  name: string;
  industry: string;
  customIndustry: string | null;
  description: string | null;
  status: string;
  maturityLabel: string;
  isSample: boolean;
  answeredCount: number;
  updatedAt: string;
}

const STATUS_BADGES: Record<string, string> = {
  DRAFT: "bg-slate-100 text-slate-700",
  INTAKE_IN_PROGRESS: "bg-blue-50 text-blue-700",
  ANALYZED: "bg-indigo-50 text-indigo-700",
  BLUEPRINT_APPROVED: "bg-cyan-50 text-cyan-700",
  GENERATED: "bg-emerald-50 text-emerald-700",
};

export function WorkspaceDashboardClient() {
  const router = useRouter();
  const params = useSearchParams();
  const initialIndustry = params.get("industry") || "";

  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(Boolean(initialIndustry));
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState(initialIndustry || "Retail");
  const [customIndustry, setCustomIndustry] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [pocLoading, setPocLoading] = useState(false);
  const [error, setError] = useState("");

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects");
      if (res.status === 401) {
        router.push("/login?workspace=1");
        return;
      }
      const data = await res.json();
      setProjects(data.projects || []);
    } catch {
      setError("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, industry, customIndustry, description }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create project.");
        setSubmitting(false);
        return;
      }
      router.push(`/workspace/${data.project.id}/intake`);
    } catch {
      setError("Network error creating project.");
      setSubmitting(false);
    }
  };

  const handleCreatePoc = async () => {
    setPocLoading(true);
    setError("");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ createPoc: true }),
      });
      const data = await res.json();
      if (res.ok && data.project) {
        router.push(`/workspace/${data.project.id}`);
      } else {
        setError(data.error || "Could not create POC project.");
      }
    } catch {
      setError("Network error.");
    } finally {
      setPocLoading(false);
    }
  };

  const handleDuplicate = async (id: string) => {
    const res = await fetch(`/api/projects/${id}/duplicate`, { method: "POST" });
    if (res.ok) loadProjects();
  };

  const handleDelete = async (id: string, projectName: string) => {
    if (!window.confirm(`Delete project "${projectName}" and all its answers/documents?`)) return;
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) loadProjects();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">
            Your Business System Projects
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create a project, complete the 70-question intake, review your blueprint, and export
            AI-ready prompts &amp; ZIP build packages.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCreatePoc}
            disabled={pocLoading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand-blue/30 bg-brand-light px-4 py-2.5 text-xs font-bold text-brand-blue hover:bg-blue-100 disabled:opacity-60"
          >
            {pocLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            Load NewSystem POC (70/70)
          </button>
          <button
            type="button"
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            New Business Project
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Create Modal / Panel */}
      {showCreate && (
        <div className="rounded-2xl border border-brand-blue/30 bg-white p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <FolderPlus className="h-5 w-5 text-brand-blue" />
              Create New Business Project
            </h2>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="text-xs font-semibold text-slate-500 hover:text-navy"
            >
              Cancel
            </button>
          </div>
          <form onSubmit={handleCreate} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Business / Project Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. FreshPress Laundry"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Industry *</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {ind.label}
                  </option>
                ))}
              </select>
            </div>
            {industry === "Other" && (
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Describe Your Industry
                </label>
                <input
                  type="text"
                  value={customIndustry}
                  onChange={(e) => setCustomIndustry(e.target.value)}
                  placeholder="e.g. Technology / Software Platform, Pet Grooming, Agriculture"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
                />
              </div>
            )}
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Short Description (optional)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe what your business does and what you want to build."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 md:col-span-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-blue px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Create &amp; Start Intake Wizard
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Project Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-sm text-slate-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading your projects…
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
          <FolderPlus className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-4 text-lg font-bold text-navy">No projects yet</h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
            Start your first business system project or load the flagship{" "}
            <strong>NewSystem Built With NewSystem</strong> POC to test the full flow immediately.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" /> Create First Project
            </button>
            <button
              type="button"
              onClick={handleCreatePoc}
              disabled={pocLoading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50"
            >
              <Sparkles className="h-4 w-4 text-brand-blue" /> Load NewSystem POC
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const pct = Math.min(100, Math.round(((p.answeredCount || 0) / 70) * 100));
            return (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        STATUS_BADGES[p.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {p.status.replace(/_/g, " ")}
                    </span>
                    <div className="flex items-center gap-1">
                      {p.isSample && (
                        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                          SAMPLE POC
                        </span>
                      )}
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-slate-500">
                        {p.maturityLabel}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-navy">{p.name}</h3>
                  <p className="text-xs font-medium text-brand-blue">
                    {p.industry === "Other" && p.customIndustry ? p.customIndustry : p.industry}
                  </p>
                  {p.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {p.description}
                    </p>
                  )}

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-600">
                      <span>Intake Progress</span>
                      <span>
                        {p.answeredCount}/70 ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1">
                    <a
                      href={`/api/projects/${p.id}/export?format=zip`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy"
                      title="Download ZIP package"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDuplicate(p.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy"
                      title="Duplicate project"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id, p.name)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      title="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <Link
                    href={`/workspace/${p.id}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-700"
                  >
                    Open Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
