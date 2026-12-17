"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Loader2, Save } from "lucide-react";

interface TemplateRow {
  id: string;
  key: string;
  name: string;
  mode: string;
  destinationKey: string;
  version: number;
  templateBody: string;
  active: boolean;
}

interface DestRow {
  id: string;
  key: string;
  name: string;
  promptFormat: string;
  active: boolean;
}

export function BuilderTemplatesClient() {
  const [templates, setTemplates] = useState<TemplateRow[]>([]);
  const [destinations, setDestinations] = useState<DestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/builder/templates");
        if (res.ok) {
          const data = await res.json();
          setTemplates(data.templates || []);
          setDestinations(data.destinations || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const saveTemplate = async (tpl: TemplateRow) => {
    setSavingId(tpl.id);
    try {
      const res = await fetch("/api/admin/builder/templates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: tpl.id,
          name: tpl.name,
          templateBody: tpl.templateBody,
          active: tpl.active,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setTemplates((prev) => prev.map((t) => (t.id === tpl.id ? data.template : t)));
        setSavedId(tpl.id);
        setTimeout(() => setSavedId(null), 2000);
      }
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading templates…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/builder"
          className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand-blue"
        >
          <ArrowLeft className="h-3 w-3" /> Back to Builder Ops
        </Link>
        <h1 className="text-2xl font-extrabold text-navy">Prompt Templates &amp; AI Destinations</h1>
      </div>

      <div className="space-y-4">
        {templates.map((tpl) => (
          <div key={tpl.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase text-brand-blue">
                  {tpl.mode} · v{tpl.version} · {tpl.key}
                </span>
                <input
                  type="text"
                  value={tpl.name}
                  onChange={(e) =>
                    setTemplates((prev) =>
                      prev.map((t) => (t.id === tpl.id ? { ...t, name: e.target.value } : t))
                    )
                  }
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold text-navy sm:w-96"
                />
              </div>
              <button
                type="button"
                onClick={() => saveTemplate(tpl)}
                disabled={savingId === tpl.id}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-700"
              >
                {savedId === tpl.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Saved
                  </>
                ) : (
                  <>
                    <Save className="h-3.5 w-3.5" /> Save Version
                  </>
                )}
              </button>
            </div>
            <textarea
              rows={4}
              value={tpl.templateBody}
              onChange={(e) =>
                setTemplates((prev) =>
                  prev.map((t) => (t.id === tpl.id ? { ...t, templateBody: e.target.value } : t))
                )
              }
              className="mt-3 w-full rounded-xl border border-slate-300 p-3 font-mono text-xs"
            />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-sm font-bold text-navy">Registered AI Destinations ({destinations.length})</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <div key={d.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
              <p className="font-bold text-navy">{d.name}</p>
              <p className="mt-0.5 text-[11px] text-slate-600">{d.promptFormat}</p>
              <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                {d.active ? "ACTIVE" : "DISABLED"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
