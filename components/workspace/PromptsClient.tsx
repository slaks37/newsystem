"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileJson,
  FolderArchive,
  Loader2,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AI_DESTINATIONS, getAiDestination } from "@/lib/data/ai-destinations";

interface ArtifactRecord {
  id: string;
  mode: "QUICK_PROTOTYPE" | "COMPLETE_SYSTEM";
  destinationKey: string;
  version: number;
  title: string;
  content: string;
  createdAt: string;
}

interface PackageFile {
  relativePath: string;
  content: string;
}

export function PromptsClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [destination, setDestination] = useState("google-ai-studio");
  const [activeMode, setActiveMode] = useState<"QUICK_PROTOTYPE" | "COMPLETE_SYSTEM">("QUICK_PROTOTYPE");
  const [artifacts, setArtifacts] = useState<ArtifactRecord[]>([]);
  const [pkgFiles, setPkgFiles] = useState<PackageFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<string>("START-HERE.md");
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showFiles, setShowFiles] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/prompts`);
      const data = await res.json();
      setArtifacts(data.artifacts || []);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleGenerate = async (mode: "QUICK_PROTOTYPE" | "COMPLETE_SYSTEM") => {
    setGenerating(mode);
    setActiveMode(mode);
    try {
      const res = await fetch(`/api/projects/${projectId}/prompts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, destinationKey: destination }),
      });
      const data = await res.json();
      if (res.ok && data.artifact) {
        setArtifacts((prev) => [data.artifact, ...prev]);
        router.refresh();
      }
    } finally {
      setGenerating(null);
    }
  };

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const downloadMarkdown = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadPackageFiles = async () => {
    setShowFiles(true);
    const res = await fetch(`/api/projects/${projectId}/export?format=files&destination=${encodeURIComponent(destination)}`);
    const data = await res.json();
    setPkgFiles(data.files || []);
  };

  const dest = getAiDestination(destination);
  const currentArtifact = artifacts.find((a) => a.mode === activeMode) || null;
  const activeFileObj = pkgFiles.find((f) => f.relativePath === selectedFile) || pkgFiles[0];

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-16 text-center text-sm text-slate-500">
        Loading prompts &amp; export center…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Destination Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-extrabold text-navy">1. Choose Your AI Platform</h2>
            <p className="text-xs text-slate-600">
              Prompts and handoff instructions adapt to your chosen AI coding platform.
            </p>
          </div>
          {dest.guidePath && (
            <Link
              href={dest.guidePath}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
            >
              Open 10-Step Google AI Studio Guide <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {AI_DESTINATIONS.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => setDestination(d.key)}
              className={`rounded-xl border p-3.5 text-left transition-all ${
                destination === d.key
                  ? "border-brand-blue bg-brand-light/50 ring-1 ring-brand-blue/30"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-navy">{d.name}</span>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-600">
                  {d.badge}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] text-slate-600">{d.tagline}</p>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold text-navy">Quick Setup for {dest.name}</p>
            {!dest.officialUrl.includes("newsystem.space") && (
              <a
                href={dest.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand-blue hover:underline"
              >
                Open {dest.name} <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <ol className="mt-2 list-decimal space-y-1 pl-4 text-slate-700">
            {dest.setupSteps.slice(0, 4).map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
          <p className="mt-2 text-[11px] text-amber-800">
            <strong>Note:</strong> {dest.limitations[0]}
          </p>
        </div>
      </div>

      {/* Two Output Modes */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div
          className={`rounded-2xl border p-5 shadow-sm ${
            activeMode === "QUICK_PROTOTYPE"
              ? "border-brand-blue bg-white ring-1 ring-brand-blue/20"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue">
              <Rocket className="h-4 w-4" /> MODE 1 — QUICK PROTOTYPE
            </span>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
              PROTOTYPE
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Fast interactive UI prototype with working forms, tables, and clearly labeled sample
            data. Ideal for pasting directly into Google AI Studio Build.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => handleGenerate("QUICK_PROTOTYPE")}
              disabled={generating !== null}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {generating === "QUICK_PROTOTYPE" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              {artifacts.some((a) => a.mode === "QUICK_PROTOTYPE")
                ? "Regenerate Quick Prototype"
                : "Generate Quick Prototype"}
            </button>
          </div>
        </div>

        <div
          className={`rounded-2xl border p-5 shadow-sm ${
            activeMode === "COMPLETE_SYSTEM"
              ? "border-navy bg-white ring-1 ring-navy/20"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> MODE 2 — COMPLETE SYSTEM
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
              FULL SPEC
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Production-oriented architecture prompt covering real database schema, auth, RBAC,
            tenant isolation, audit logs, tests, and deployment. Ideal for Antigravity, Cursor, or
            Claude Code.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => handleGenerate("COMPLETE_SYSTEM")}
              disabled={generating !== null}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-700 disabled:opacity-60"
            >
              {generating === "COMPLETE_SYSTEM" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              {artifacts.some((a) => a.mode === "COMPLETE_SYSTEM")
                ? "Regenerate Complete System"
                : "Generate Complete System"}
            </button>
          </div>
        </div>
      </div>

      {/* Export Package Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-navy p-5 text-white sm:flex-row sm:items-center">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold text-white">
            <FolderArchive className="h-4 w-4 text-brand-cyan" />
            Download Complete 20-File Build Package
          </h3>
          <p className="mt-0.5 text-xs text-slate-300">
            Contains START-HERE.md, AGENTS.md, BUSINESS-CONTEXT.md, REQUIREMENTS.md,
            ARCHITECTURE.md, system.json, DATABASE/, UI-UX/, MODULES/, WORKFLOWS/, SECURITY/,
            TESTING/, DEPLOYMENT/, and both PROMPTS/.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadPackageFiles}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            <FileCode2 className="h-3.5 w-3.5" /> Inspect Files
          </button>
          <a
            href={`/api/projects/${projectId}/export?format=json&destination=${encodeURIComponent(destination)}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            <FileJson className="h-3.5 w-3.5" /> JSON
          </a>
          <a
            href={`/api/projects/${projectId}/export?format=zip&destination=${encodeURIComponent(destination)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-cyan px-4 py-2 text-xs font-bold text-navy hover:bg-cyan-300"
          >
            <Download className="h-3.5 w-3.5" /> Download ZIP
          </a>
        </div>
      </div>

      {/* Prompt Preview */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveMode("QUICK_PROTOTYPE")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                activeMode === "QUICK_PROTOTYPE"
                  ? "bg-brand-blue text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Quick Prototype Prompt
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("COMPLETE_SYSTEM")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                activeMode === "COMPLETE_SYSTEM"
                  ? "bg-navy text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Complete System Prompt
            </button>
          </div>
          {currentArtifact && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  downloadMarkdown(
                    currentArtifact.content,
                    `${currentArtifact.mode.toLowerCase()}-v${currentArtifact.version}.md`
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" /> .md
              </button>
              <button
                type="button"
                onClick={() => copyText(currentArtifact.content, currentArtifact.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                {copiedId === currentArtifact.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Full Prompt
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="p-5">
          {!currentArtifact ? (
            <div className="py-12 text-center text-xs text-slate-500">
              Click one of the Generate buttons above to compile your personalized prompt (Sections
              A–K).
            </div>
          ) : (
            <>
              <p className="mb-2 text-[11px] font-medium text-slate-500">
                {currentArtifact.title} · {currentArtifact.content.length.toLocaleString()} chars ·{" "}
                <em>NewSystem generates specifications only — external AI builds the app.</em>
              </p>
              <pre className="max-h-[540px] overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-100">
                {currentArtifact.content}
              </pre>
            </>
          )}
        </div>
      </div>

      {/* Individual Package File Explorer */}
      {showFiles && pkgFiles.length > 0 && (
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="max-h-[480px] overflow-y-auto border-b border-slate-200 bg-slate-50 p-3 lg:col-span-4 lg:border-b-0 lg:border-r">
            <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Package Files ({pkgFiles.length})
            </p>
            {pkgFiles.map((f) => (
              <button
                key={f.relativePath}
                type="button"
                onClick={() => setSelectedFile(f.relativePath)}
                className={`block w-full truncate rounded-lg px-2.5 py-1.5 text-left font-mono text-[11px] ${
                  selectedFile === f.relativePath
                    ? "bg-brand-blue font-semibold text-white"
                    : "text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                {f.relativePath}
              </button>
            ))}
          </div>
          <div className="p-4 lg:col-span-8">
            {activeFileObj && (
              <>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-navy">
                    {activeFileObj.relativePath}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(activeFileObj.content, activeFileObj.relativePath)}
                    className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {copiedId === activeFileObj.relativePath ? "Copied!" : "Copy file"}
                  </button>
                </div>
                <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100">
                  {activeFileObj.content}
                </pre>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
