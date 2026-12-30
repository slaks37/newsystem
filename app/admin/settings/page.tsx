import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { getDatabase } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { CAPABILITY_STATUSES } from "@/lib/capabilities/status";
import { SettingsManager } from "@/components/admin/SettingsManager";

import Link from "next/link";
import { Palette, ArrowUpRight } from "lucide-react";

export default async function AdminSettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  if (!hasPermission(user.role, "site_settings:manage")) {
    return (
      <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-bold text-slate-800">Akses Ditolak</h2>
        <p className="text-xs text-slate-500 mt-1">
          Peran Anda ({user.role}) tidak memiliki izin untuk mengelola pengaturan sistem.
        </p>
      </div>
    );
  }

  const db = getDatabase();
  const settingsList = await db.select().from(siteSettings);

  const settingsMap: Record<string, unknown> = {};
  for (const item of settingsList) {
    settingsMap[item.key] = item.value;
  }

  return (
    <div className="space-y-6">
      <div className="ns-cms-hero p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0a1531] tracking-tight">
            Pengaturan Sistem &amp; Matriks Kedewasaan
          </h1>
          <p className="text-xs sm:text-sm text-[#505e76] mt-1">
            Konfigurasi kontak korporat, integrasi MCP, dan kontrol label transparansi kedewasaan produk.
          </p>
        </div>
        <Link href="/admin/website" className="ns-cms-btn-primary !text-xs shrink-0">
          <Palette className="w-4 h-4" />
          <span>Atur Logo, Robot, Bahasa, Menu, Footer &amp; SEO</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <SettingsManager
        initialSettings={settingsMap}
        defaultCapabilities={CAPABILITY_STATUSES}
      />
    </div>
  );
}
