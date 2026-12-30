import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, desc, eq } from "drizzle-orm";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  FileCode2,
  FileUp,
  Layers,
} from "lucide-react";
import { getCustomerContext, requireProjectAccess } from "@/lib/auth/customer";
import { getDatabase } from "@/lib/db";
import {
  buildArtifacts,
  businessAnalyses,
  generationHistory,
  systemBlueprints,
  uploadedDocuments,
} from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export default async function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const ctx = await getCustomerContext();
  if (!ctx) redirect("/login?workspace=1");
  const { projectId } = await params;

  const project = await requireProjectAccess(projectId, ctx.organizationId);
  if (!project) notFound();

  const db = getDatabase();
  const [docs, analyses, blueprints, artifacts, history] = await Promise.all([
    db.select({ id: uploadedDocuments.id }).from(uploadedDocuments).where(and(eq(uploadedDocuments.projectId, projectId), eq(uploadedDocuments.organizationId, ctx.organizationId))),
    db.select().from(businessAnalyses).where(and(eq(businessAnalyses.projectId, projectId), eq(businessAnalyses.organizationId, ctx.organizationId))).orderBy(desc(businessAnalyses.version)).limit(1),
    db.select().from(systemBlueprints).where(and(eq(systemBlueprints.projectId, projectId), eq(systemBlueprints.organizationId, ctx.organizationId))).orderBy(desc(systemBlueprints.version)).limit(1),
    db.select({ id: buildArtifacts.id, mode: buildArtifacts.mode }).from(buildArtifacts).where(and(eq(buildArtifacts.projectId, projectId), eq(buildArtifacts.organizationId, ctx.organizationId))),
    db.select().from(generationHistory).where(and(eq(generationHistory.projectId, projectId), eq(generationHistory.organizationId, ctx.organizationId))).orderBy(desc(generationHistory.createdAt)).limit(12),
  ]);

  const base = `/workspace/${projectId}`;
  const cards = [
    {
      step: "Step 1",
      title: "Client Intake Wizard",
      desc: `${project.answeredCount} of 70 questions answered across 10 guided sections.`,
      done: project.answeredCount >= 10,
      href: `${base}/intake`,
      cta: project.answeredCount > 2 ? "Continue Questionnaire" : "Start Questionnaire",
      icon: ClipboardList,
    },
    {
      step: "Step 2",
      title: "Document Upload Center",
      desc: `${docs.length} supporting file(s) uploaded (SOPs, catalogs, CSVs, screenshots).`,
      done: docs.length > 0,
      href: `${base}/documents`,
      cta: "Upload / Inspect Docs",
      icon: FileUp,
    },
    {
      step: "Step 3",
      title: "AI Business Analysis",
      desc: analyses[0]
        ? `Version ${analyses[0].version} — ${analyses[0].status}`
        : "Not run yet. Separates confirmed facts, assumptions, missing info & conflicts.",
      done: analyses[0]?.status === "APPROVED",
      href: `${base}/analysis`,
      cta: analyses[0] ? "Review Analysis" : "Run Business Analysis",
      icon: Brain,
    },
    {
      step: "Step 4",
      title: "System Blueprint (15 Parts)",
      desc: blueprints[0]
        ? `Version ${blueprints[0].version} — ${blueprints[0].status}`
        : "Generate editable BRD, architecture, schema, RBAC, workflows & roadmap.",
      done: blueprints[0]?.status === "APPROVED",
      href: `${base}/blueprint`,
      cta: blueprints[0] ? "View / Edit Blueprint" : "Generate Blueprint",
      icon: Layers,
    },
    {
      step: "Step 5",
      title: "Prompts & ZIP Package",
      desc: `${artifacts.length} prompt artifact(s) generated. Export Quick Prototype, Complete System & 20-file ZIP.`,
      done: artifacts.length > 0,
      href: `${base}/prompts`,
      cta: "Generate & Export",
      icon: FileCode2,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.step}
                href={c.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-brand-blue/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                      <Icon className="h-3.5 w-3.5" /> {c.step}
                    </span>
                    {c.done && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </div>
                  <h2 className="mt-2 text-base font-bold text-navy">{c.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{c.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy group-hover:text-brand-blue">
                  {c.cta} <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}

          <a
            href={`/api/projects/${projectId}/export?format=zip`}
            className="flex flex-col justify-between rounded-2xl border border-dashed border-brand-blue/40 bg-brand-light/40 p-5 transition-colors hover:bg-brand-light"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                <Download className="h-3.5 w-3.5" /> Direct Download
              </span>
              <h2 className="mt-2 text-base font-bold text-navy">Download 20-File Build ZIP</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Includes START-HERE.md, AGENTS.md, system.json, database docs, specs, and both AI
                build prompts.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
              Download ZIP now <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </a>
        </div>
      </div>

      {/* History Timeline */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
          <Clock className="h-4 w-4 text-brand-blue" />
          Activity &amp; Generation History
        </h2>
        {history.length === 0 ? (
          <p className="mt-4 text-xs text-slate-500">No events recorded yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {history.map((h) => (
              <li key={h.id} className="border-l-2 border-slate-200 pl-3 text-xs">
                <p className="font-semibold text-slate-800">{h.eventType.replace(/_/g, " ")}</p>
                <p className="mt-0.5 text-slate-600">{h.summary}</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                  {new Date(h.createdAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
