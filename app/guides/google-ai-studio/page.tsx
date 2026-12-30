import Link from "next/link";
import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/guides/google-ai-studio" },
  title: "Build Your System with Google AI Studio",
  description:
    "Step-by-step illustrated tutorial to paste your NewSystem Quick Prototype Prompt into Google AI Studio Build and generate a live interactive prototype.",
};

const STEPS = [
  {
    num: 1,
    title: "Open Google AI Studio",
    body: "Go to https://aistudio.google.com/ in a modern desktop browser (Chrome, Edge, Safari, or Firefox).",
  },
  {
    num: 2,
    title: "Sign in with your Google account",
    body: "Use your personal or Google Workspace account and accept the standard Google AI Studio terms of service if prompted.",
  },
  {
    num: 3,
    title: "Select Build / Build apps",
    body: "In the left navigation sidebar (or landing header), click Build / Build apps to open the interactive web application generator.",
  },
  {
    num: 4,
    title: "Return to NewSystem and copy your Quick Prototype Prompt",
    body: "Open your project in NewSystem Workspace → Prompts & Export, select Google AI Studio as the destination, and click Copy Prompt on your Quick Prototype Prompt.",
  },
  {
    num: 5,
    title: "Paste the prompt into Google AI Studio Build",
    body: "Click inside the main prompt input box in Google AI Studio Build and paste your full personalized NewSystem prompt (Cmd+V on Mac, Ctrl+V on Windows).",
  },
  {
    num: 6,
    title: "Start generating your application",
    body: "Click Build / Run. Google AI Studio will scaffold the React/TypeScript files, styles, navigation, forms, and clearly labeled sample data.",
  },
  {
    num: 7,
    title: "Review the live preview",
    body: "Wait for compilation to finish. Click through the dashboard, forms, tables, and role switcher in the live preview pane on desktop and mobile widths.",
  },
  {
    num: 8,
    title: "Ask Gemini to improve the prototype using follow-up instructions",
    body: "Request refinements in plain language — for example: 'Make the order form show Indonesian Rupiah formatting' or 'Add a filter by overdue status'.",
  },
  {
    num: 9,
    title: "Connect GitHub or export the project when appropriate",
    body: "Once your team confirms the prototype matches daily workflows, download the code or connect GitHub from Google AI Studio's export toolbar.",
  },
  {
    num: 10,
    title: "Continue developing toward a complete system",
    body: "Unzip your full 20-file NewSystem Build Package into the repository and use PROMPTS/COMPLETE-SYSTEM.md with Google Antigravity, Cursor, Claude Code, or Codex to add real database persistence, auth, RBAC, and tests.",
  },
];

export default function GoogleAiStudioGuidePage() {
  return (
    <div className="bg-slate-50 py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/platforms"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-brand-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Supported AI Platforms
        </Link>

        <div className="rounded-3xl bg-navy p-8 text-white shadow-xl sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-xs font-semibold text-brand-cyan">
            <Sparkles className="h-3.5 w-3.5" /> Recommended First-Step Guide
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Build Your System with Google AI Studio
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Follow these 10 steps to turn your NewSystem Quick Prototype Prompt into a live,
            clickable web application prototype directly inside your browser — no local coding
            setup required.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://aistudio.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Open Google AI Studio
              <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Open My NewSystem Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Illustrated Visual Workflow Diagram */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
            Visual Handoff Overview (Illustrated)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <svg viewBox="0 0 240 120" className="h-28 w-full rounded-lg bg-navy" aria-label="Copy prompt from NewSystem">
                <rect x="10" y="10" width="220" height="100" rx="8" fill="#132347" stroke="#1e3a8a" />
                <rect x="20" y="22" width="90" height="8" rx="4" fill="#12C9F5" />
                <rect x="20" y="38" width="190" height="6" rx="3" fill="#475569" />
                <rect x="20" y="50" width="160" height="6" rx="3" fill="#475569" />
                <rect x="20" y="62" width="180" height="6" rx="3" fill="#475569" />
                <rect x="135" y="82" width="80" height="20" rx="5" fill="#005BFF" />
                <text x="175" y="96" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="sans-serif" fontWeight="bold">Copy Prompt</text>
              </svg>
              <p className="mt-2 text-xs font-semibold text-navy">1. NewSystem Workspace</p>
              <p className="text-[11px] text-slate-500">Copy Quick Prototype Prompt</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <svg viewBox="0 0 240 120" className="h-28 w-full rounded-lg bg-slate-900" aria-label="Paste into Google AI Studio Build">
                <rect x="10" y="10" width="52" height="100" rx="6" fill="#1e293b" />
                <rect x="16" y="34" width="40" height="16" rx="4" fill="#005BFF" />
                <text x="36" y="45" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="sans-serif" fontWeight="bold">Build</text>
                <rect x="70" y="10" width="160" height="100" rx="6" fill="#0f172a" stroke="#334155" />
                <rect x="82" y="26" width="136" height="48" rx="6" fill="#1e293b" stroke="#12C9F5" strokeDasharray="3 2" />
                <text x="150" y="53" textAnchor="middle" fill="#12C9F5" fontSize="9" fontFamily="sans-serif">Paste Prompt Here</text>
                <rect x="162" y="84" width="56" height="18" rx="4" fill="#10b981" />
                <text x="190" y="96" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="sans-serif" fontWeight="bold">Generate</text>
              </svg>
              <p className="mt-2 text-xs font-semibold text-navy">2. Google AI Studio → Build</p>
              <p className="text-[11px] text-slate-500">Select Build, paste &amp; run</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <svg viewBox="0 0 240 120" className="h-28 w-full rounded-lg bg-white border border-slate-200" aria-label="Preview and export prototype">
                <rect x="10" y="10" width="220" height="100" rx="6" fill="#F8FAFC" stroke="#cbd5e1" />
                <rect x="10" y="10" width="220" height="18" rx="6" fill="#0B1730" />
                <rect x="20" y="36" width="60" height="28" rx="4" fill="#EBF3FF" />
                <rect x="90" y="36" width="60" height="28" rx="4" fill="#E3FAFF" />
                <rect x="160" y="36" width="60" height="28" rx="4" fill="#EEF2FF" />
                <rect x="20" y="72" width="200" height="28" rx="4" fill="#ffffff" stroke="#e2e8f0" />
                <text x="120" y="90" textAnchor="middle" fill="#0B1730" fontSize="9" fontFamily="sans-serif" fontWeight="bold">Live Interactive Preview</text>
              </svg>
              <p className="mt-2 text-xs font-semibold text-navy">3. Test &amp; Export</p>
              <p className="text-[11px] text-slate-500">Refine with Gemini, export to GitHub</p>
            </div>
          </div>
        </div>

        {/* Notice on UI labels */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-blue-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
          <p>
            <strong>Interface Label Notice:</strong> Google regularly updates Google AI Studio.
            Button labels such as <em>Build</em>, <em>Build apps</em>, or <em>Run</em> may shift
            slightly — look for the app-building workspace tab inside aistudio.google.com.
          </p>
        </div>

        {/* 10 Steps */}
        <ol className="mt-8 space-y-4">
          {STEPS.map((step) => (
            <li
              key={step.num}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-blue font-mono text-sm font-bold text-white">
                {step.num}
              </div>
              <div>
                <h3 className="text-base font-bold text-navy">
                  STEP {step.num}: {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Limitations */}
        <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <h2 className="text-base font-bold text-amber-950">
              Important Limitations &amp; Production Readiness
            </h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-amber-900">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Quotas &amp; models:</strong> Google AI Studio applies per-account rate
                limits, context window sizes, and model availability depending on your region and
                billing tier.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Prototype vs. production:</strong> A generated prototype is great for
                validating screens and workflows, but does not automatically include hardened
                production databases, server-side RBAC, secret vaults, backups, or live payment
                integrations.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>API keys &amp; security:</strong> Never paste real passwords, customer
                databases, or live API secrets directly into browser prompts or client-side code.
              </span>
            </li>
          </ul>
          <div className="mt-5">
            <Link
              href="/workspace"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline hover:text-brand-blue"
            >
              Ready? Go to Workspace to generate your prompt
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
