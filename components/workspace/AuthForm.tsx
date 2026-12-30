"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Loader2, ShieldCheck, Sparkles } from "lucide-react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const params = useSearchParams();
  const preselectedIndustry = params.get("industry") || "";
  const [name, setName] = useState("");
  const [workspaceName, setWorkspaceName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { name, workspaceName, email, password, privacyConsent: consent };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        setLoading(false);
        return;
      }
      const next = preselectedIndustry
        ? `/workspace?industry=${encodeURIComponent(preselectedIndustry)}`
        : "/workspace";
      router.push(next);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setError("");
    setDemoLoading(true);
    try {
      const res = await fetch("/api/auth/demo", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not launch demo workspace.");
        setDemoLoading(false);
        return;
      }
      router.push(data.projectId ? `/workspace/${data.projectId}` : "/workspace");
      router.refresh();
    } catch {
      setError("Network error launching demo workspace.");
      setDemoLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-navy px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link href="/" className="mb-8 flex justify-center">
          <Image
            src="/brand/logo-horizontal-dark.svg"
            alt="NewSystem"
            width={176}
            height={40}
            priority
          />
        </Link>

        <div className="rounded-2xl border border-slate-800 bg-white p-8 shadow-2xl">
          <h1 className="text-2xl font-extrabold text-navy">
            {mode === "login" ? "Sign in to your workspace" : "Create your free workspace"}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {mode === "login"
              ? "Continue building your business system blueprints and AI prompts."
              : "Every workspace is strictly isolated — your business data stays private to you."}
          </p>

          {/* 1-Click Demo POC */}
          <button
            type="button"
            onClick={handleDemo}
            disabled={demoLoading || loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-brand-blue/30 bg-brand-light px-4 py-3 text-xs font-bold text-brand-blue transition-colors hover:bg-blue-100 disabled:opacity-60"
          >
            {demoLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Launch Isolated Demo Sandbox (NewSystem POC · 70/70 Answers)
          </button>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              or with email
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rina Wijaya"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Workspace / Company Name (optional)
                  </label>
                  <input
                    type="text"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    placeholder="e.g. FreshPress Laundry"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                minLength={mode === "register" ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "register" ? "Minimum 8 characters" : "Enter password"}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            {mode === "register" && (
              <label className="flex items-start gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                />
                <span>
                  I consent to NewSystem storing my project intake answers and uploaded documents
                  privately to generate my specifications. I can export or delete them anytime.
                </span>
              </label>
            )}

            <button
              type="submit"
              disabled={loading || demoLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {mode === "login" ? "Sign In" : "Create Workspace"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href={`/register${preselectedIndustry ? `?industry=${encodeURIComponent(preselectedIndustry)}` : ""}`}
                  className="font-semibold text-brand-blue hover:underline"
                >
                  Create one free
                </Link>
              </>
            ) : (
              <>
                Already have a workspace?{" "}
                <Link href="/login?workspace=1" className="font-semibold text-brand-blue hover:underline">
                  Sign in
                </Link>
              </>
            )}
          </p>
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-cyan" />
          Never upload passwords or live API secrets. Strict tenant isolation enabled.
        </p>
      </div>
    </div>
  );
}
