import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getAnalyticsSummary } from "@/lib/analytics/ip-tracker";
import { AnalyticsDashboard } from "@/components/admin/AnalyticsDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pengunjung & Pemakaian Aplikasi (IP)",
};

const ALLOWED_ROLES = new Set([
  "SUPERADMIN",
  "CONTENT_MANAGER",
  "MARKETING_LEAD_MANAGER",
]);

export default async function AdminAnalyticsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  if (!ALLOWED_ROLES.has(user.role)) {
    return (
      <div className="ns-cms-card p-8 text-center">
        <h2 className="text-lg font-bold text-[#0a1531]">Akses Ditolak</h2>
        <p className="text-sm text-[#505e76] mt-1">
          Peran Anda ({user.role}) tidak memiliki izin untuk melihat analitik
          pengunjung.
        </p>
      </div>
    );
  }

  const summary = await getAnalyticsSummary(30);
  return <AnalyticsDashboard initialSummary={summary} />;
}
