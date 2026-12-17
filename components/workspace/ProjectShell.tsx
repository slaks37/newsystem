"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Brain,
  ClipboardList,
  FileCode2,
  FileUp,
  Layers,
  LayoutDashboard,
} from "lucide-react";

interface ProjectShellProps {
  projectId: string;
  projectName: string;
  industry: string;
  status: string;
  answeredCount: number;
  children: React.ReactNode;
}

export function ProjectShell({
  projectId,
  projectName,
  industry,
  status,
  answeredCount,
  children,
}: ProjectShellProps) {
  const pathname = usePathname() || "";
  const base = `/workspace/${projectId}`;

  const tabs = [
    { href: base, label: "Overview", icon: LayoutDashboard, exact: true },
    { href: `${base}/intake`, label: `1. Intake (${answeredCount}/70)`, icon: ClipboardList },
    { href: `${base}/documents`, label: "2. Documents", icon: FileUp },
    { href: `${base}/analysis`, label: "3. AI Analysis", icon: Brain },
    { href: `${base}/blueprint`, label: "4. Blueprint", icon: Layers },
    { href: `${base}/prompts`, label: "5. Prompts & Export", icon: FileCode2 },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/workspace"
              className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand-blue"
            >
              <ArrowLeft className="h-3 w-3" /> Back to Projects
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-extrabold text-navy sm:text-2xl">{projectName}</h1>
              <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-blue">
                {industry}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                {status.replace(/_/g, " ")}
              </span>
            </div>
          </div>
          <div className="w-full sm:w-48">
            <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-500">
              <span>Completion</span>
              <span>{Math.min(100, Math.round((answeredCount / 70) * 100))}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan"
                style={{ width: `${Math.min(100, Math.round((answeredCount / 70) * 100))}%` }}
              />
            </div>
          </div>
        </div>

        <nav
          aria-label="Project workflow steps"
          className="mt-5 flex gap-1 overflow-x-auto border-t border-slate-100 pt-3"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.exact ? pathname === tab.href : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-blue text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-navy"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {children}
    </div>
  );
}
