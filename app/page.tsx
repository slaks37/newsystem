import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  ClipboardList,
  Cpu,
  Copy,
  Rocket,
  FileText,
  Sparkles,
  CheckCircle2,
  Package,
  ShieldCheck,
  Store,
  UtensilsCrossed,
  Factory,
  HeartPulse,
  GraduationCap,
  Truck,
  Landmark,
  HardHat,
  BedDouble,
  Briefcase,
  Users,
  Boxes,
  Layers,
} from "lucide-react";
import { HeroBlueprint3D } from "@/components/marketing/HeroBlueprint3D";
import { INDUSTRIES, SYSTEM_POSSIBILITIES } from "@/lib/data/industries";
import { AI_DESTINATIONS } from "@/lib/data/ai-destinations";

export const metadata: Metadata = {
  title: { absolute: "NewSystem — Stop Searching for Software. Start Building Your Own." },
  description:
    "Tell us how your business works. NewSystem transforms your ideas, workflows, and requirements into a complete system that your AI can build.",
  alternates: { canonical: "/" },
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Store,
  UtensilsCrossed,
  Sparkles,
  Factory,
  HeartPulse,
  GraduationCap,
  Truck,
  Landmark,
  HardHat,
  BedDouble,
  Briefcase,
  Users,
  Boxes,
  Layers,
};

const PAIN_POINTS = [
  {
    title: "Expensive custom software",
    desc: "Traditional agencies charge tens of thousands of dollars before you ever see a working screen.",
  },
  {
    title: "Complicated implementation",
    desc: "Months of consultants, rigid setup phases, and bloated enterprise menus your team avoids.",
  },
  {
    title: "Too many disconnected apps",
    desc: "Orders in WhatsApp, stock in Excel, invoices in another tool — nothing matches at the end of the day.",
  },
  {
    title: "Software doesn't fit your workflow",
    desc: "Off-the-shelf SaaS forces you to bend your actual business operations around someone else's template.",
  },
  {
    title: "Dependence on developers",
    desc: "Waiting weeks and paying extra just to change one approval rule, field, or report.",
  },
];

const FIVE_STEPS = [
  {
    num: "01",
    title: "Describe your business",
    desc: "Tell us what you sell, how many locations you run, and what problem hurts most right now.",
    icon: FileText,
  },
  {
    num: "02",
    title: "Answer business questions",
    desc: "Complete our guided 10-section, 70-question intake (in plain language, with autosave & optional uploads).",
    icon: ClipboardList,
  },
  {
    num: "03",
    title: "Generate your system blueprint",
    desc: "Review a structured 15-part blueprint: modules, database schema, roles, workflows, security, and roadmap.",
    icon: Cpu,
  },
  {
    num: "04",
    title: "Copy and paste into your AI",
    desc: "Pick Quick Prototype or Complete System, copy your prompt, and follow the Google AI Studio or agent guide.",
    icon: Copy,
  },
  {
    num: "05",
    title: "Get your application prototype",
    desc: "Watch your chosen AI platform build a live, interactive prototype — then return anytime to revise and regenerate.",
    icon: Rocket,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-slate-50 text-slate-900">
      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,91,255,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(18,201,245,0.18),transparent_50%)]"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-cyan">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Business System Generator · PILOT AVAILABLE
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Stop Searching for Software.{" "}
              <span className="bg-gradient-to-r from-brand-cyan via-blue-300 to-indigo-300 bg-clip-text text-transparent">
                Start Building Your Own.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
              Tell us how your business works. NewSystem transforms your ideas, workflows, and
              requirements into a complete system that your AI can build.
            </p>
            <p className="mt-3 text-sm font-medium text-brand-cyan">
              Describe Your Business. Generate Your System. Build It With AI.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/workspace"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all hover:bg-blue-600 sm:w-auto"
              >
                Build My Business System
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10 sm:w-auto"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400 lg:justify-start">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                70 guided non-technical questions
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                20-file ZIP build package
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Ready for Google AI Studio
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroBlueprint3D />
          </div>
        </div>
      </section>

      {/* SECTION 2 — THE PROBLEM */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">The Problem</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Why traditional business software rarely fits your business
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Every business has its own rhythm, exceptions, and approval rules. Generic SaaS tools
            force you to pay for features you don&apos;t need while missing the ones that matter most.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PAIN_POINTS.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-navy">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 — HOW NEWSYSTEM WORKS */}
      <section id="how-it-works" className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              How NewSystem Works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              From business idea to AI-built prototype in 5 steps
            </h2>
            <p className="mt-4 text-base text-slate-600">
              NewSystem turns your business knowledge into crystal-clear specifications and prompts.
              Your external AI platform executes the actual application code.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-5">
            {FIVE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="relative flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-brand-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">{step.num}</span>
                  </div>
                  <h3 className="text-base font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 sm:flex-row">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
              <p className="text-sm text-slate-700">
                <strong className="text-navy">Two distinct outputs:</strong> generate a{" "}
                <strong>Quick Prototype Prompt</strong> for fast demos in Google AI Studio, and a{" "}
                <strong>Complete System Prompt</strong> for production-oriented builds with real
                database, auth, RBAC, and tests.
              </p>
            </div>
            <Link
              href="/guides/google-ai-studio"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-700"
            >
              Read AI Studio Guide
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHAT CAN YOU BUILD? (14 INDUSTRIES) */}
      <section id="industries" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              What Can You Build?
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Built for any industry — including yours
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Click any industry below to start a pre-configured project, or select{" "}
              <strong>Any Other Business</strong> to describe your own unique model.
            </p>
          </div>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
          >
            Start with a custom industry
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = ICON_MAP[ind.iconName] || Layers;
            return (
              <Link
                key={ind.id}
                href={`/workspace?industry=${encodeURIComponent(ind.id)}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/50 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand-blue">
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-brand-blue" />
                  </div>
                  <h3 className="text-base font-bold text-navy">{ind.label}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{ind.shortDesc}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1">
                  {ind.exampleSystems.slice(0, 3).map((ex) => (
                    <span
                      key={ex}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 5 — SYSTEM POSSIBILITIES */}
      <section id="possibilities" className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              System Possibilities
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Examples of systems you can generate
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              These are examples — not mandatory preconfigured products. Combine only the workflows,
              tables, and roles your team actually needs.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {SYSTEM_POSSIBILITIES.map((sys) => (
              <div
                key={sys.name}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-colors hover:border-brand-blue/40 hover:bg-white"
              >
                <h3 className="text-sm font-bold text-navy">{sys.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{sys.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — AI COMPATIBILITY */}
      <section id="ai-platforms" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
            AI Compatibility
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Works with your favorite AI coding platform
          </h2>
          <p className="mt-3 text-base text-slate-600">
            No vendor lock-in. Export vendor-neutral Markdown prompts, <code>system.json</code>, and
            a structured 20-file ZIP build package with platform-specific onboarding guides.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AI_DESTINATIONS.map((dest) => (
            <div
              key={dest.key}
              className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
                dest.key === "google-ai-studio"
                  ? "border-brand-blue bg-gradient-to-b from-blue-50/70 to-white ring-1 ring-brand-blue/20"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-cyan">
                    {dest.badge}
                  </span>
                  <Package className="h-4 w-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-navy">{dest.name}</h3>
                <p className="mt-1 text-xs font-medium text-brand-blue">{dest.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{dest.description}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <Link
                  href={dest.guidePath || `/platforms#${dest.key}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-brand-blue"
                >
                  Onboarding instructions
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {dest.officialUrl.startsWith("https://") && !dest.officialUrl.includes("newsystem.space") && (
                  <a
                    href={dest.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-navy"
                  >
                    Visit
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Flagship POC Banner */}
        <div className="mt-14 rounded-3xl border border-slate-800 bg-navy p-8 text-white shadow-xl sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-200">
                <Sparkles className="h-3.5 w-3.5" /> Flagship Proof of Concept · PROTOTYPE
              </span>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                NewSystem Built With NewSystem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Want to test the entire workflow in 60 seconds without filling out 70 questions
                first? Launch an isolated demo sandbox pre-loaded with NewSystem&apos;s own complete
                70-answer brief, run analysis, inspect the 15-part blueprint, copy the prompt, and
                download the 20-file ZIP package.
              </p>
            </div>
            <Link
              href="/login?demo=1"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-cyan px-6 py-3.5 text-sm font-bold text-navy shadow-lg transition-all hover:bg-cyan-300"
            >
              Try Flagship POC Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-navy via-navy-700 to-brand-blue py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your Business Has Its Own Way of Working. Your Software Should Too.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200">
            Start in your private, isolated workspace. Save progress anytime. Keep full ownership of
            your generated specifications and prompts.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-navy shadow-lg transition-all hover:bg-slate-100"
            >
              Create My System
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
