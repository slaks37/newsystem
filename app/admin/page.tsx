import React from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getDatabase } from "@/lib/db";
import { posts, leads, auditLogs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getAnalyticsSummary } from "@/lib/analytics/ip-tracker";
import {
  UserCheck,
  Clock,
  ArrowUpRight,
  AlertCircle,
  Globe,
  Palette,
  Bot,
  Menu,
  PanelBottom,
  SearchCheck,
  Plus,
  Sparkles,
  Activity,
} from "lucide-react";

export default async function AdminOverviewPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/admin/login");
  }

  const db = getDatabase();
  const [allPosts, allLeads, recentLogs, websiteConfig, analytics] =
    await Promise.all([
      db.select().from(posts),
      db.select().from(leads).orderBy(desc(leads.createdAt)).limit(5),
      db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(5),
      getWebsiteConfig(),
      getAnalyticsSummary(30),
    ]);

  const publishedCount = allPosts.filter((p) => p.status === "PUBLISHED").length;
  const inReviewCount = allPosts.filter((p) => p.status === "IN_REVIEW").length;
  const draftCount = allPosts.filter((p) => p.status === "DRAFT").length;
  const scheduledCount = allPosts.filter((p) => p.status === "SCHEDULED").length;
  const newLeadsCount = allLeads.filter((l) => l.status === "NEW").length;
  const articlesInReview = allPosts.filter((p) => p.status === "IN_REVIEW");

  const visibleMenus = websiteConfig.navigation.items.filter(
    (m) => m.visible,
  ).length;
  const seoPageCount = Object.keys(websiteConfig.seoPages).length;

  const studioShortcuts = [
    {
      title: "Bahasa & Deteksi IP",
      desc: websiteConfig.language.autoDetectByIp
        ? `Otomatis IP: ID → ${websiteConfig.language.indonesiaLocale.toUpperCase()}, Luar → ${websiteConfig.language.internationalLocale.toUpperCase()}`
        : `Mode manual · Fallback ${websiteConfig.language.fallbackLocale.toUpperCase()}`,
      href: "/admin/website?tab=language",
      icon: Globe,
      badge: websiteConfig.language.autoDetectByIp ? "Auto IP" : "Manual",
    },
    {
      title: "Logo & Identitas",
      desc: `${websiteConfig.branding.siteName} · ${websiteConfig.branding.logoWidth}×${websiteConfig.branding.logoHeight}px`,
      href: "/admin/website?tab=branding",
      icon: Palette,
      badge: "Brand",
    },
    {
      title: "Gambar Robot & Hero",
      desc:
        websiteConfig.heroVisual.mode === "3d-robot"
          ? `3D Robot Interaktif (Varian #${websiteConfig.heroVisual.robotVariant + 1})`
          : "Gambar Robot Kustom",
      href: "/admin/website?tab=robot",
      icon: Bot,
      badge: websiteConfig.heroVisual.mode === "3d-robot" ? "3D WebGL" : "Custom",
    },
    {
      title: "Menu Navigasi",
      desc: `${visibleMenus} menu aktif di header + tombol CTA`,
      href: "/admin/website?tab=navigation",
      icon: Menu,
      badge: `${visibleMenus} Menu`,
    },
    {
      title: "Footer Website",
      desc: `${websiteConfig.footer.columns.length} kolom tautan, tagline & legal`,
      href: "/admin/website?tab=footer",
      icon: PanelBottom,
      badge: `${websiteConfig.footer.columns.length} Kolom`,
    },
    {
      title: "SEO Tiap Halaman",
      desc: `${seoPageCount} halaman dikonfigurasi (ID & EN + OG Image)`,
      href: "/admin/website?tab=seo",
      icon: SearchCheck,
      badge: `${seoPageCount} Halaman`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* NewSystem Style Hero Banner */}
      <section className="ns-cms-hero p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#d6e3fa] px-3 py-1 text-xs font-semibold text-[#1557f9] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NewSystem CMS Studio</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#0a1531] tracking-[-0.04em] leading-tight">
              Halo, {user.name}.{" "}
              <span className="text-[#1557f9]">Kelola seluruh situs</span> dari
              satu tempat.
            </h1>
            <p className="text-sm text-[#505e76] mt-2 leading-relaxed">
              Atur multi-bahasa otomatis berdasarkan IP pengunjung, ganti logo &
              gambar robot hero, susun menu & footer, serta optimalkan SEO
              setiap halaman.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/admin/website" className="ns-cms-btn-primary">
                <Palette className="w-4 h-4" />
                <span>Buka Website Studio</span>
              </Link>
              <Link href="/admin/posts/new" className="ns-cms-btn-secondary">
                <Plus className="w-4 h-4" />
                <span>Buat Artikel Baru</span>
              </Link>
              <Link href="/admin/catalog" className="ns-cms-btn-secondary">
                <Sparkles className="w-4 h-4" />
                <span>Katalog Agen</span>
              </Link>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 rounded-2xl bg-white/90 backdrop-blur border border-[#d8e4fa] p-4 shadow-sm shrink-0">
            <div className="relative w-20 h-20 rounded-xl bg-[#f3f8ff] border border-[#e2ebfc] overflow-hidden flex items-center justify-center">
              <Image
                src={websiteConfig.heroVisual.robotImageUrl || "/team/0.webp"}
                alt={websiteConfig.heroVisual.robotAlt || "Robot"}
                width={76}
                height={76}
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="text-xs space-y-1">
              <p className="font-bold text-[#0a1531]">Status Situs Aktif</p>
              <p className="text-[#505e76]">
                Brand:{" "}
                <strong className="text-[#0a1531]">
                  {websiteConfig.branding.siteName}
                </strong>
              </p>
              <p className="text-[#505e76]">
                Bahasa IP:{" "}
                <strong className="text-emerald-600">
                  {websiteConfig.language.autoDetectByIp
                    ? "ID (Indo) / EN (Global)"
                    : "Manual"}
                </strong>
              </p>
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1 font-semibold text-[#1557f9] hover:underline pt-0.5"
              >
                Pratinjau Website <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Controls for All Website Elements */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#0a1531] tracking-[-0.02em]">
              Kontrol Penuh Tampilan, Bahasa & SEO Website
            </h2>
            <p className="text-xs text-[#505e76]">
              Klik modul di bawah untuk langsung mengatur setiap bagian website
              tanpa menyentuh kode.
            </p>
          </div>
          <Link
            href="/admin/website"
            className="text-xs font-semibold text-[#1557f9] hover:underline inline-flex items-center gap-1"
          >
            Semua Pengaturan <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {studioShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="ns-cms-card p-5 group hover:border-[#1557f9] hover:shadow-[0_14px_30px_-10px_rgba(21,87,249,0.16)] transition-all flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eef4ff] text-[#1557f9] flex items-center justify-center group-hover:bg-[#1557f9] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#f4f7fc] text-[#505e76] border border-[#e2e8f2]">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#0a1531] group-hover:text-[#1557f9] transition-colors flex items-center justify-between">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                  </h3>
                  <p className="text-xs text-[#505e76] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live IP Visitor & App Usage Banner */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/analytics"
          className="ns-cms-card p-5 border-[#c8dcff] bg-[#f8fbff] hover:border-[#1557f9] transition-all"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1557f9]">
              Pengunjung Unik (30 Hari · IP)
            </span>
            <Activity className="w-4 h-4 text-[#1557f9]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0a1531] tracking-tight">
            {analytics.kpis.uniqueVisitorsRange.toLocaleString("id-ID")}
          </p>
          <span className="text-[11px] text-[#505e76]">
            Hari ini: <strong>{analytics.kpis.uniqueVisitorsToday}</strong> IP ·
            Total views: <strong>{analytics.kpis.totalPageViewsRange}</strong>
          </span>
        </Link>

        <Link
          href="/admin/analytics"
          className="ns-cms-card p-5 hover:border-[#1557f9] transition-all"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Pemakai Aktif App (30 Hari · IP)
            </span>
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-700 tracking-tight">
            {analytics.kpis.uniqueAppUsersRange.toLocaleString("id-ID")}
          </p>
          <span className="text-[11px] text-[#505e76]">
            Copy: <strong>{analytics.kpis.totalPromptCopiesRange}</strong> ·
            Unduh: <strong>{analytics.kpis.totalPromptDownloadsRange}</strong> ·
            AI: <strong>{analytics.kpis.totalAiLaunchesRange}</strong>
          </span>
        </Link>

        <Link
          href="/admin/analytics"
          className="ns-cms-card p-5 hover:border-[#1557f9] transition-all flex flex-col justify-between"
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#505e76]">
              Negara Teratas (IP)
            </span>
            <p className="text-lg font-bold text-[#0a1531] mt-1">
              {analytics.countries.length > 0
                ? analytics.countries
                    .slice(0, 3)
                    .map((c) => `${c.countryCode} (${c.uniqueVisitors})`)
                    .join(" · ")
                : "Menunggu data kunjungan"}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#1557f9] inline-flex items-center gap-1 mt-2">
            Buka Laporan Pengunjung &amp; IP Lengkap{" "}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </section>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ns-cms-card p-5">
          <p className="text-[11px] font-semibold text-[#505e76] uppercase tracking-wider mb-1">
            Artikel Publik
          </p>
          <p className="text-3xl font-extrabold text-[#0a1531] tracking-tight">
            {publishedCount}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold">
            Tayang di situs resmi
          </span>
        </div>

        <div className="ns-cms-card p-5">
          <p className="text-[11px] font-semibold text-[#505e76] uppercase tracking-wider mb-1">
            Menunggu Review
          </p>
          <p className="text-3xl font-extrabold text-amber-600 tracking-tight">
            {inReviewCount}
          </p>
          <span className="text-[11px] text-[#505e76]">
            Perlu persetujuan reviewer
          </span>
        </div>

        <div className="ns-cms-card p-5">
          <p className="text-[11px] font-semibold text-[#505e76] uppercase tracking-wider mb-1">
            Draf Artikel
          </p>
          <p className="text-3xl font-extrabold text-[#334155] tracking-tight">
            {draftCount}
          </p>
          <span className="text-[11px] text-[#505e76]">
            {scheduledCount} terjadwal
          </span>
        </div>

        <div className="ns-cms-card p-5">
          <p className="text-[11px] font-semibold text-[#505e76] uppercase tracking-wider mb-1">
            Total Prospek (Leads)
          </p>
          <p className="text-3xl font-extrabold text-[#1557f9] tracking-tight">
            {allLeads.length}
          </p>
          <span className="text-[11px] text-rose-600 font-semibold">
            {newLeadsCount} belum difollow-up
          </span>
        </div>
      </div>

      {/* Reviewer Notice */}
      {articlesInReview.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <h2 className="text-base font-bold text-amber-900">
              Perhatian Reviewer: Ada {articlesInReview.length} Artikel Menunggu
              Tinjauan
            </h2>
          </div>
          <div className="space-y-2">
            {articlesInReview.map((art) => (
              <div
                key={art.id}
                className="bg-white p-3.5 rounded-xl border border-amber-200 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-[#0a1531]">{art.title}</p>
                  <p className="text-[#505e76] text-[11px]">
                    {art.excerpt.slice(0, 80)}...
                  </p>
                </div>
                <Link
                  href={`/admin/posts/${art.id}/edit`}
                  className="px-3 py-1.5 rounded-lg font-bold bg-amber-500 text-white hover:bg-amber-600 transition-colors"
                >
                  Tinjau & Setujui
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leads and Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="ns-cms-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#eef2f8] pb-3">
            <h2 className="text-base font-bold text-[#0a1531] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#1557f9]" />
              <span>Prospek & Pendaftaran Terbaru</span>
            </h2>
            <Link
              href="/admin/leads"
              className="text-xs font-semibold text-[#1557f9] hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          {allLeads.length === 0 ? (
            <p className="text-xs text-[#505e76] py-6 text-center">
              Belum ada data prospek masuk.
            </p>
          ) : (
            <div className="space-y-2.5">
              {allLeads.map((l) => (
                <div
                  key={l.id}
                  className="p-3.5 rounded-xl bg-[#f8fbff] border border-[#e4ecf8] flex items-start justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#0a1531]">
                      {l.company}{" "}
                      <span className="font-normal text-[#505e76]">
                        ({l.fullName})
                      </span>
                    </p>
                    <p className="text-[11px] text-[#505e76]">
                      {l.industry} • {l.businessEmail}
                    </p>
                    {l.businessProblem && (
                      <p className="text-[11px] text-[#505e76] mt-1 italic line-clamp-1">
                        &ldquo;{l.businessProblem}&rdquo;
                      </p>
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase flex-shrink-0 ${
                      l.status === "NEW"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="ns-cms-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#eef2f8] pb-3">
            <h2 className="text-base font-bold text-[#0a1531] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#505e76]" />
              <span>Log Aktivitas Terbaru</span>
            </h2>
            <Link
              href="/admin/audit-logs"
              className="text-xs font-semibold text-[#1557f9] hover:underline"
            >
              Seluruh Log
            </Link>
          </div>

          {recentLogs.length === 0 ? (
            <p className="text-xs text-[#505e76] py-6 text-center">
              Belum ada log aktivitas.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl bg-[#f8fbff] border border-[#e4ecf8] text-xs flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0a1531] truncate">
                      {log.action}
                    </p>
                    <p className="text-[11px] text-[#505e76] truncate">
                      {log.notes || "-"}
                    </p>
                  </div>
                  <span className="text-[10px] text-[#7a89a3] font-mono flex-shrink-0">
                    {log.createdAt
                      ? new Date(log.createdAt).toLocaleTimeString("id-ID")
                      : "-"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
