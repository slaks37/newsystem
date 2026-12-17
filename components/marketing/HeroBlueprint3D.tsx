"use client";

import React, { useState } from "react";
import { CheckCircle2, Database, FileCode2, Layers, Sparkles, Workflow } from "lucide-react";

const SAMPLES = [
  {
    key: "laundry",
    label: "Laundry",
    business: "FreshPress Laundry (3 Outlets)",
    intake: "Wash & fold, express 6h, courier pickup, WhatsApp status updates, cashier shift close.",
    modules: ["Counter POS", "Wash Stage Board", "Courier Dispatch", "Cash Summary"],
    tables: ["outlets", "orders", "customers", "shifts"],
    promptLine: "# QUICK PROTOTYPE — FRESHPRESS LAUNDRY\nBuild a 3-outlet laundry tracker with...",
  },
  {
    key: "fnb",
    label: "F&B",
    business: "Kopi Nusantara Roastery",
    intake: "Dine-in & takeaway POS, recipe ingredient deduction, central kitchen PO, daily margin.",
    modules: ["Table & Order POS", "Recipe Costing", "Kitchen Display", "Stock Ledger"],
    tables: ["menu_items", "recipes", "orders", "inventory_moves"],
    promptLine: "# QUICK PROTOTYPE — KOPI NUSANTARA\nBuild a cafe POS + recipe costing app...",
  },
  {
    key: "retail",
    label: "Retail",
    business: "ModaCraft Boutique",
    intake: "Size/color SKU variants, store + online stock sync, loyalty history, discount approvals.",
    modules: ["Variant POS", "Inventory", "CRM Loyalty", "Approvals"],
    tables: ["skus", "variants", "sales", "customers"],
    promptLine: "# QUICK PROTOTYPE — MODACRAFT BOUTIQUE\nBuild a retail variant inventory & POS...",
  },
  {
    key: "mfg",
    label: "Manufacturing",
    business: "Arunika Furniture Workshop",
    intake: "Make-to-order wood furniture, BOM costing, work order tracking, QC hold & delivery.",
    modules: ["BOM & MRP", "Work Orders (MES)", "QC Checklist", "Actual Costing"],
    tables: ["boms", "work_orders", "qc_checks", "shipments"],
    promptLine: "# QUICK PROTOTYPE — ARUNIKA WORKSHOP\nBuild an MTO manufacturing job tracker...",
  },
];

export function HeroBlueprint3D() {
  const [active, setActive] = useState(SAMPLES[0]);
  const [tilt, setTilt] = useState({ x: -3, y: 6 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  const resetTilt = () => setTilt({ x: -3, y: 6 });

  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      style={{ perspective: "1200px" }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-brand-blue/30 via-brand-cyan/20 to-brand-indigo/30 blur-2xl"
      />

      {/* Interactive industry switcher */}
      <div className="relative z-10 mb-3 flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Live Example:
        </span>
        {SAMPLES.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setActive(s)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              active.key === s.key
                ? "bg-brand-cyan text-navy font-semibold shadow-sm"
                : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* 3D Glass Card */}
      <div
        className="relative rounded-2xl border border-white/15 bg-navy-800/85 p-5 text-left shadow-2xl backdrop-blur-xl transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-xs text-slate-300">{active.business}</span>
          </div>
          <span className="rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-cyan">
            70/70 Blueprint
          </span>
        </div>

        {/* Step 1: Business Intake */}
        <div className="mb-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-cyan">
            <Workflow className="h-3.5 w-3.5" />
            1. Business Description
          </div>
          <p className="text-xs leading-relaxed text-slate-200">{active.intake}</p>
        </div>

        {/* Step 2: Modules & Schema */}
        <div className="mb-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
              <Layers className="h-3.5 w-3.5" />
              2. Modules
            </div>
            <ul className="space-y-1 text-xs text-slate-200">
              {active.modules.map((m) => (
                <li key={m} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                  <span className="truncate">{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              <Database className="h-3.5 w-3.5" />
              3. Schema
            </div>
            <div className="flex flex-wrap gap-1.5">
              {active.tables.map((t) => (
                <span
                  key={t}
                  className="rounded border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[11px] text-sky-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Generated Prompt */}
        <div className="rounded-xl border border-brand-blue/40 bg-brand-blue/15 p-3">
          <div className="mb-1 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-blue-200">
            <span className="flex items-center gap-1.5">
              <FileCode2 className="h-3.5 w-3.5 text-brand-cyan" />
              4. AI Build Prompt + 20-File ZIP
            </span>
            <span className="flex items-center gap-1 text-[10px] text-emerald-300">
              <Sparkles className="h-3 w-3" /> Ready for Google AI Studio
            </span>
          </div>
          <pre className="overflow-hidden whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-100">
            {active.promptLine}
          </pre>
        </div>

        <p className="mt-3 text-[10px] text-slate-400">
          Illustrative example. External AI platforms perform the actual application build.
        </p>
      </div>
    </div>
  );
}
