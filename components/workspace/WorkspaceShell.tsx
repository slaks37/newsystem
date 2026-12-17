"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BookOpen, FolderKanban, LogOut, Shield } from "lucide-react";

interface WorkspaceShellProps {
  userName: string;
  userEmail: string;
  organizationName: string;
  role: string;
  isDemo: boolean;
  children: React.ReactNode;
}

export function WorkspaceShell({
  userName,
  organizationName,
  role,
  isDemo,
  children,
}: WorkspaceShellProps) {
  const router = useRouter();
  const isAdmin = role === "SUPERADMIN" || role === "CONTENT_MANAGER";

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-navy text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/workspace" className="shrink-0">
              <Image
                src="/brand/logo-horizontal-dark.svg"
                alt="NewSystem"
                width={136}
                height={30}
                priority
              />
            </Link>
            <div className="hidden items-center gap-2 border-l border-slate-700 pl-4 sm:flex">
              <span className="max-w-[180px] truncate text-xs font-semibold text-slate-200">
                {organizationName}
              </span>
              {isDemo && (
                <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-300">
                  Isolated Sandbox
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/workspace"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Projects</span>
            </Link>
            <Link
              href="/guides/google-ai-studio"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5 text-brand-cyan" />
              <span className="hidden md:inline">AI Studio Guide</span>
            </Link>
            {isAdmin && (
              <Link
                href="/admin/builder"
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-500/20 px-2.5 py-1.5 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/30"
              >
                <Shield className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}
            <span className="hidden max-w-[120px] truncate text-xs text-slate-400 lg:inline">
              {userName}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-rose-500/20 hover:text-rose-200"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
