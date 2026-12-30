"use client";

import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Loader2,
  Monitor,
  RefreshCw,
  Shield,
  Smartphone,
  Sparkles,
  Tablet,
  Users,
} from "lucide-react";
import type { AnalyticsSummary } from "@/lib/analytics/ip-tracker";

const RANGES: Array<{ value: string; label: string }> = [
  { value: "1", label: "Hari Ini (24 Jam)" },
  { value: "7", label: "7 Hari Terakhir" },
  { value: "30", label: "30 Hari Terakhir" },
  { value: "all", label: "Semua Waktu" },
];

export function AnalyticsDashboard({
  initialSummary,
}: {
  initialSummary: AnalyticsSummary;
}) {
  const [summary, setSummary] = useState<AnalyticsSummary>(initialSummary);
  const [range, setRange] = useState<string>(String(initialSummary.rangeDays));
  const [loading, setLoading] = useState(false);

  const loadRange = async (nextRange: string) => {
    setRange(nextRange);
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics?range=${nextRange}`);
      if (res.ok) {
        const data = await res.json();
        if (data.summary) setSummary(data.summary);
      }
    } finally {
      setLoading(false);
    }
  };

  const { kpis } = summary;
  const totalActions =
    kpis.totalPromptCopiesRange +
    kpis.totalPromptDownloadsRange +
    kpis.totalAiLaunchesRange +
    kpis.totalSearchesRange;
  const adoptionRate =
    kpis.uniqueVisitorsRange > 0
      ? Math.round((kpis.uniqueAppUsersRange / kpis.uniqueVisitorsRange) * 100)
      : 0;

  const maxTrendValue = Math.max(
    1,
    ...summary.dailyTrend.map((d) => Math.max(d.uniqueVisitors, d.pageViews)),
  );

  const deviceIcon = (type: string) => {
    if (type === "mobile") return <Smartphone className="w-4 h-4 text-[#1557f9]" />;
    if (type === "tablet") return <Tablet className="w-4 h-4 text-[#1557f9]" />;
    return <Monitor className="w-4 h-4 text-[#1557f9]" />;
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="ns-cms-hero p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#d6e3fa] px-3 py-1 text-[11px] font-semibold text-[#1557f9] mb-2">
              <Activity className="w-3.5 h-3.5" />
              IP Visitor &amp; App Usage Analytics
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0a1531] tracking-[-0.04em]">
              Deteksi Pengunjung &amp; Pemakai Aplikasi (by IP)
            </h1>
            <p className="text-sm text-[#505e76] mt-1">
              Pantau jumlah orang unik yang datang ke website dan berapa banyak
              yang benar-benar memakai prompt/aplikasi (copy, download, atau
              buka AI) berdasarkan alamat IP — bot crawler otomatis difilter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl border border-[#dce5f4] bg-white p-1">
              {RANGES.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => loadRange(r.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    range === r.value
                      ? "bg-[#1557f9] text-white shadow-sm"
                      : "text-[#505e76] hover:text-[#0a1531]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => loadRange(range)}
              disabled={loading}
              className="ns-cms-btn-secondary !py-2 !px-3 !text-xs"
              aria-label="Muat ulang data"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ns-cms-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#505e76]">
              Pengunjung Unik (IP)
            </span>
            <Users className="w-4 h-4 text-[#1557f9]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0a1531] tracking-tight">
            {kpis.uniqueVisitorsRange.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#505e76] mt-1">
            Hari ini: <strong className="text-[#0a1531]">{kpis.uniqueVisitorsToday}</strong>{" "}
            · Total: <strong className="text-[#0a1531]">{kpis.uniqueVisitorsAllTime}</strong>
          </p>
        </div>

        <div className="ns-cms-card p-5 border-[#c8dcff] bg-[#f8fbff]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1557f9]">
              Pemakai Aktif App (IP)
            </span>
            <Sparkles className="w-4 h-4 text-[#1557f9]" />
          </div>
          <p className="text-3xl font-extrabold text-[#1557f9] tracking-tight">
            {kpis.uniqueAppUsersRange.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#505e76] mt-1">
            Konversi pakai:{" "}
            <strong className="text-emerald-600">{adoptionRate}%</strong> dari pengunjung
            · Hari ini: <strong>{kpis.uniqueAppUsersToday}</strong>
          </p>
        </div>

        <div className="ns-cms-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#505e76]">
              Total Aksi Pakai Prompt
            </span>
            <Copy className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0a1531] tracking-tight">
            {totalActions.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#505e76] mt-1">
            Copy: <strong>{kpis.totalPromptCopiesRange}</strong> · Unduh:{" "}
            <strong>{kpis.totalPromptDownloadsRange}</strong> · AI:{" "}
            <strong>{kpis.totalAiLaunchesRange}</strong>
          </p>
        </div>

        <div className="ns-cms-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#505e76]">
              Total Kunjungan Halaman
            </span>
            <Shield className="w-4 h-4 text-[#505e76]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0a1531] tracking-tight">
            {kpis.totalPageViewsRange.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#505e76] mt-1">
            Bot difilter:{" "}
            <strong className="text-[#0a1531]">{kpis.botEventsFiltered}</strong> event
          </p>
        </div>
      </div>

      {/* 14-Day Daily Trend */}
      <section className="ns-cms-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#0a1531] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#1557f9]" />
              <span>Tren Harian (14 Hari Terakhir)</span>
            </h2>
            <p className="text-xs text-[#505e76]">
              Perbandingan IP unik yang berkunjung vs IP unik yang memakai
              prompt/aplikasi.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#505e76]">
              <span className="w-3 h-3 rounded bg-[#bfd7ff]" /> Pengunjung Unik (IP)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#0a1531] font-semibold">
              <span className="w-3 h-3 rounded bg-[#1557f9]" /> Pemakai App (IP)
            </span>
          </div>
        </div>

        {summary.dailyTrend.length === 0 ? (
          <p className="text-xs text-[#505e76] py-8 text-center">
            Belum ada data trafik tercatat. Kunjungi halaman publik atau salin
            prompt untuk mulai merekam statistik IP.
          </p>
        ) : (
          <div className="grid grid-cols-7 sm:grid-cols-14 gap-2 items-end h-44 pt-4">
            {summary.dailyTrend.map((d) => {
              const visitHeight = Math.max(
                8,
                Math.round((d.uniqueVisitors / maxTrendValue) * 100),
              );
              const userHeight = Math.max(
                d.uniqueAppUsers > 0 ? 8 : 0,
                Math.round((d.uniqueAppUsers / maxTrendValue) * 100),
              );
              return (
                <div
                  key={d.day}
                  className="flex flex-col items-center gap-1.5 h-full justify-end"
                  title={`${d.day}: ${d.uniqueVisitors} pengunjung unik, ${d.uniqueAppUsers} pemakai app, ${d.pageViews} views`}
                >
                  <div className="w-full flex items-end justify-center gap-1 h-32">
                    <div
                      className="w-3 rounded-t-md bg-[#bfd7ff] transition-all"
                      style={{ height: `${visitHeight}%` }}
                    />
                    <div
                      className="w-3 rounded-t-md bg-[#1557f9] transition-all"
                      style={{ height: `${userHeight}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-[#6d7c96]">
                    {d.day.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Countries + Devices + Top Prompts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Countries & Devices */}
        <div className="lg:col-span-5 space-y-6">
          <div className="ns-cms-card p-6 space-y-4">
            <h2 className="text-base font-bold text-[#0a1531] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#1557f9]" />
              <span>Asal Negara (Deteksi IP)</span>
            </h2>
            {summary.countries.length === 0 ? (
              <p className="text-xs text-[#505e76]">Belum ada data negara.</p>
            ) : (
              <div className="space-y-2.5">
                {summary.countries.map((c) => (
                  <div
                    key={c.countryCode}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#f8fbff] border border-[#e4ecf8] text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold px-2 py-0.5 rounded bg-white border border-[#dce5f4] text-[#0a1531]">
                        {c.countryCode === "ID"
                          ? "🇮🇩 ID"
                          : c.countryCode === "UNKNOWN"
                            ? "Lokal/N/A"
                            : c.countryCode}
                      </span>
                      <span className="text-[#505e76]">
                        {c.uniqueAppUsers} pakai app
                      </span>
                    </div>
                    <strong className="text-[#0a1531]">
                      {c.uniqueVisitors} IP unik
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="ns-cms-card p-6 space-y-4">
            <h2 className="text-base font-bold text-[#0a1531]">
              Perangkat Pengunjung
            </h2>
            {summary.devices.length === 0 ? (
              <p className="text-xs text-[#505e76]">Belum ada data perangkat.</p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {summary.devices.map((d) => (
                  <div
                    key={d.deviceType}
                    className="p-3.5 rounded-xl bg-[#f8fbff] border border-[#e4ecf8] text-center space-y-1"
                  >
                    <div className="flex justify-center">
                      {deviceIcon(d.deviceType)}
                    </div>
                    <p className="text-lg font-extrabold text-[#0a1531]">
                      {d.uniqueVisitors}
                    </p>
                    <p className="text-[11px] font-semibold capitalize text-[#505e76]">
                      {d.deviceType}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Top Prompts Used */}
        <div className="lg:col-span-7 ns-cms-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0a1531] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1557f9]" />
              <span>Prompt &amp; Agen Paling Banyak Dipakai</span>
            </h2>
            <span className="text-xs text-[#505e76]">Copy · Download · AI</span>
          </div>

          {summary.topPrompts.length === 0 ? (
            <p className="text-xs text-[#505e76] py-6 text-center">
              Belum ada aktivitas penggunaan prompt pada periode ini.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#e6ebf5] text-[#505e76] uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 pr-3">Prompt / Agen</th>
                    <th className="py-2.5 px-2 text-right">IP Unik</th>
                    <th className="py-2.5 px-2 text-right">
                      <Copy className="w-3.5 h-3.5 inline" />
                    </th>
                    <th className="py-2.5 px-2 text-right">
                      <Download className="w-3.5 h-3.5 inline" />
                    </th>
                    <th className="py-2.5 pl-2 text-right">
                      <ExternalLink className="w-3.5 h-3.5 inline" />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef2f8]">
                  {summary.topPrompts.map((p) => (
                    <tr key={p.slug} className="hover:bg-[#f8fbff]">
                      <td className="py-2.5 pr-3 font-semibold text-[#0a1531] font-mono">
                        {p.slug}
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-[#1557f9]">
                        {p.uniqueUsers}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#0a1531]">
                        {p.copies}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#0a1531]">
                        {p.downloads}
                      </td>
                      <td className="py-2.5 pl-2 text-right text-[#0a1531]">
                        {p.aiLaunches}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Recent Unique IP Visitors Table */}
      <section className="ns-cms-card p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-[#0a1531]">
            Daftar Pengunjung Unik Terbaru (Deteksi by IP)
          </h2>
          <p className="text-xs text-[#505e76]">
            Setiap baris mewakili satu alamat IP unik beserta jumlah halaman
            dikunjungi dan apakah pengunjung tersebut memakai aplikasi.
          </p>
        </div>

        {summary.recentVisitors.length === 0 ? (
          <p className="text-xs text-[#505e76] py-6 text-center">
            Belum ada pengunjung terekam pada rentang waktu ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e6ebf5] text-[#505e76] uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 pr-3">Alamat IP</th>
                  <th className="py-2.5 px-2">Negara / Bahasa</th>
                  <th className="py-2.5 px-2">Perangkat</th>
                  <th className="py-2.5 px-2 text-right">Kunjungan</th>
                  <th className="py-2.5 px-2 text-right">Pakai App</th>
                  <th className="py-2.5 px-2">Halaman / Prompt Terakhir</th>
                  <th className="py-2.5 pl-2 text-right">Terakhir Aktif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f8]">
                {summary.recentVisitors.map((v, i) => (
                  <tr key={`${v.ipAddress}-${i}`} className="hover:bg-[#f8fbff]">
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#0a1531]">
                      {v.ipAddress}
                    </td>
                    <td className="py-2.5 px-2">
                      <span className="font-mono font-semibold text-[#0a1531]">
                        {v.countryCode}
                      </span>{" "}
                      <span className="text-[#6d7c96]">({v.locale})</span>
                    </td>
                    <td className="py-2.5 px-2 capitalize text-[#505e76]">
                      {v.deviceType}
                    </td>
                    <td className="py-2.5 px-2 text-right font-semibold text-[#0a1531]">
                      {v.visitCount}
                    </td>
                    <td className="py-2.5 px-2 text-right">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          v.appActionCount > 0
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {v.appActionCount > 0
                          ? `${v.appActionCount} aksi`
                          : "Hanya lihat"}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-[#505e76] max-w-[220px] truncate">
                      <span className="font-mono text-[#0a1531]">{v.lastPath}</span>
                      {v.lastPrompt && (
                        <span className="block text-[10px] text-[#1557f9] truncate">
                          Prompt: {v.lastPrompt}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 pl-2 text-right font-mono text-[11px] text-[#6d7c96] whitespace-nowrap">
                      {new Date(v.lastSeen).toLocaleString("id-ID", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
