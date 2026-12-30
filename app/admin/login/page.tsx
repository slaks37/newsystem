"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Lock,
  Mail,
  AlertCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal masuk ke sistem.");
      }

      window.location.href = "/admin";
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ns-cms-login-bg flex items-center justify-center p-4 sm:p-6">
      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-3xl bg-white/95 backdrop-blur border border-[#dce6f7] shadow-[0_24px_60px_-20px_rgba(10,21,49,0.12)] overflow-hidden">
        {/* Left Visual Brand Column (Matches NewSystem public hero) */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-between p-8 bg-gradient-to-br from-[#f4f8ff] via-[#e9f2ff] to-[#dceaff] border-r border-[#dce6f7] relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/logo-mark.svg"
                alt="NewSystem"
                width={38}
                height={38}
                unoptimized
              />
              <span className="text-xl font-bold tracking-[-0.05em] text-[#0a1531]">
                NewSystem
              </span>
            </div>
            <p className="mt-6 text-2xl font-bold tracking-[-0.04em] text-[#0a1531] leading-tight">
              Kendalikan seluruh website dari satu{" "}
              <span className="text-[#1557f9]">CMS Studio.</span>
            </p>
            <p className="mt-3 text-sm text-[#505e76] leading-relaxed">
              Atur multi-bahasa otomatis berbasis IP, logo, gambar robot, menu,
              footer, artikel blog, katalog agen, dan SEO tiap halaman.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex flex-col items-center">
            <div className="relative w-44 h-44">
              <Image
                src="/team/0.webp"
                alt="NewSystem Robot"
                fill
                unoptimized
                className="object-contain drop-shadow-xl"
              />
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#d6e3fa] px-3 py-1 text-[11px] font-semibold text-[#1557f9]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Akses Terenkripsi · cms.newsystem.space</span>
            </div>
          </div>
        </div>

        {/* Right Sign-in Form */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-7">
            <div className="flex items-center justify-between mb-6 md:hidden">
              <div className="flex items-center gap-2">
                <Image
                  src="/brand/logo-mark.svg"
                  alt="NewSystem"
                  width={32}
                  height={32}
                  unoptimized
                />
                <span className="font-bold text-lg tracking-tight text-[#0a1531]">
                  NewSystem
                </span>
              </div>
            </div>
            <span className="inline-flex items-center rounded-full bg-[#eef4ff] text-[#1557f9] px-3 py-1 text-xs font-semibold mb-3">
              NewSystem Studio
            </span>
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#0a1531]">
              Portal CMS & Editorial
            </h1>
            <p className="text-sm text-[#505e76] mt-1">
              Masuk untuk mengelola tampilan website, bahasa, SEO, artikel, dan
              katalog agen AI.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 mb-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="cms-email" className="ns-cms-label">
                Email Akun CMS
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#7a89a3] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="cms-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  placeholder="nama@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ns-cms-input !pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cms-password" className="ns-cms-label">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#7a89a3] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="cms-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="ns-cms-input !pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="ns-cms-btn-primary w-full !py-3 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Memverifikasi...</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Portal Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#e6ebf5] flex items-center justify-between text-xs text-[#505e76]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1557f9] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Website
            </Link>
            <span>NewSystem CMS v2.5</span>
          </div>
        </div>
      </div>
    </div>
  );
}
