"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Download,
  FileText,
  FileUp,
  Loader2,
  ShieldAlert,
  Trash2,
} from "lucide-react";

interface DocAnalysis {
  summary: string;
  extractedEntities: string[];
  workflows: string[];
  businessRules: string[];
  missingInfo: string[];
  conflicts: string[];
  duplicates: string[];
  linkedQuestions: number[];
  injectionWarnings: string[];
  providerUsed: string;
}

interface DocItem {
  id: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  category: string;
  status: string;
  securityFlags: string[];
  createdAt: string;
  analysis: DocAnalysis | null;
}

const CATEGORIES = [
  "SOP / Operational Procedure",
  "Company Profile",
  "Organization Chart",
  "Product Catalog / Pricing",
  "Inventory Records",
  "Financial Report",
  "Existing App Screenshot",
  "Business Form / Template",
  "Workflow Documentation",
];

export function DocumentsClient({ projectId }: { projectId: string }) {
  const [docs, setDocs] = useState<DocItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<DocItem | null>(null);

  const loadDocs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/documents`);
      const data = await res.json();
      setDocs(data.documents || []);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    loadDocs();
  }, [loadDocs]);

  const handleUpload = async (file: File | null) => {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("category", category);
      const res = await fetch(`/api/projects/${projectId}/documents`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
      } else {
        setDocs((prev) => [data.document, ...prev]);
        setSelected(data.document);
      }
    } catch {
      setError("Network error uploading file.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (docId: string, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    const res = await fetch(`/api/projects/${projectId}/documents/${docId}`, { method: "DELETE" });
    if (res.ok) {
      setDocs((prev) => prev.filter((d) => d.id !== docId));
      if (selected?.id === docId) setSelected(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <p className="font-bold text-amber-950">Security Notice — Private Storage</p>
          <p className="mt-0.5">
            Never upload passwords, API keys, private keys, or bank credentials. Uploaded files are
            stored privately outside public web folders, scanned automatically for accidental
            secrets and prompt-injection patterns, and accessible only to your workspace.
          </p>
        </div>
      </div>

      {/* Upload Box */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Document Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <FileUp className="h-4 w-4" />
            )}
            {uploading ? "Uploading & Scanning…" : "Choose File to Upload"}
            <input
              type="file"
              className="hidden"
              disabled={uploading}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.md,.json,.png,.jpg,.jpeg,.webp"
              onChange={(e) => handleUpload(e.target.files?.[0] || null)}
            />
          </label>
        </div>
        <p className="mt-2 text-[11px] text-slate-500">
          Supported: PDF, DOCX, XLSX, CSV, TXT, MD, JSON, PNG, JPG, WEBP · Max 10 MB per file.
        </p>
        {error && (
          <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {error}
          </p>
        )}
      </div>

      {/* List & Findings */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              Loading documents…
            </div>
          ) : docs.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              No supporting documents uploaded yet. Uploading is optional — you can proceed directly
              to AI Analysis.
            </div>
          ) : (
            docs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelected(doc)}
                className={`cursor-pointer rounded-xl border p-4 transition-all ${
                  selected?.id === doc.id
                    ? "border-brand-blue bg-brand-light/30 ring-1 ring-brand-blue/20"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <div>
                      <p className="text-xs font-bold text-navy">{doc.originalName}</p>
                      <p className="text-[11px] text-slate-500">
                        {doc.category} · {Math.max(1, Math.round(doc.fileSize / 1024))} KB
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <a
                      href={`/api/projects/${projectId}/documents/${doc.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy"
                      title="Download"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(doc.id, doc.originalName);
                      }}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    {doc.status}
                  </span>
                  {doc.securityFlags.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      <AlertTriangle className="h-3 w-3" /> {doc.securityFlags.length} flag(s)
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          {!selected ? (
            <div className="py-16 text-center text-xs text-slate-500">
              Select a document on the left to inspect extracted entities, workflows, business
              rules, missing info, and linked intake questions.
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-navy">{selected.originalName}</h2>
                <p className="text-[11px] text-slate-500">
                  Engine: <code>{selected.analysis?.providerUsed || "none"}</code>
                </p>
              </div>

              {selected.securityFlags.length > 0 && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-rose-800">
                  <p className="font-bold">Security / Injection Warnings</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {selected.securityFlags.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selected.analysis && (
                <>
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-slate-500">Summary</h3>
                    <p className="mt-1 leading-relaxed text-slate-700">{selected.analysis.summary}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <h4 className="font-bold text-navy">Extracted Entities</h4>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600">
                        {(selected.analysis.extractedEntities || []).map((e, i) => (
                          <li key={i}>{e}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <h4 className="font-bold text-navy">Linked Intake Questions</h4>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {(selected.analysis.linkedQuestions || []).map((q) => (
                          <span
                            key={q}
                            className="rounded bg-brand-light px-2 py-0.5 font-mono text-[10px] font-bold text-brand-blue"
                          >
                            Q{String(q).padStart(2, "0")}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {selected.analysis.workflows.length > 0 && (
                    <div>
                      <h4 className="font-bold text-navy">Detected Workflows</h4>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600">
                        {selected.analysis.workflows.map((w, i) => (
                          <li key={i}>{w}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selected.analysis.businessRules.length > 0 && (
                    <div>
                      <h4 className="font-bold text-navy">Detected Business Rules</h4>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600">
                        {selected.analysis.businessRules.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {(selected.analysis.missingInfo.length > 0 ||
                    selected.analysis.conflicts.length > 0 ||
                    selected.analysis.duplicates.length > 0) && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-amber-900">
                      <h4 className="font-bold">Missing Info / Conflicts / Duplicates</h4>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {[
                          ...selected.analysis.missingInfo,
                          ...selected.analysis.conflicts,
                          ...selected.analysis.duplicates,
                        ].map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end">
        <Link
          href={`/workspace/${projectId}/analysis`}
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-700"
        >
          Continue to Step 3: AI Business Analysis <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
