"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Users,
  Image as ImageIcon,
  UserCheck,
  Send,
  Sliders,
  Sparkles,
  ArrowRightLeft,
  ScrollText,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Globe,
  Palette,
  Menu as MenuIcon,
  X,
  Bot,
  SearchCheck,
  Activity,
} from "lucide-react";
import { UserRole, getRoleBadgeClass } from "@/lib/auth/rbac";
import type { BrandingConfig } from "@/lib/cms/site-config-schema";

interface AdminSidebarProps {
  user: {
    name: string;
    email: string;
    role: UserRole;
  };
  branding?: BrandingConfig;
  autoDetectByIp?: boolean;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  matchTab?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export function AdminSidebar({
  user,
  branding,
  autoDetectByIp = true,
}: AdminSidebarProps) {
  const pathname = usePathname() || "/admin";
  const searchParams = useSearchParams();
  const activeTab = searchParams?.get("tab") || "";
  const [mobileOpen, setMobileOpen] = useState(false);

  const siteName = branding?.siteName || "NewSystem";
  const logoUrl = branding?.logoUrl || "/brand/logo-mark.svg";

  const sections: NavSection[] = [
    {
      title: "Website & Tampilan",
      items: [
        { name: "Ikhtisar (Overview)", href: "/admin", icon: LayoutDashboard },
        {
          name: "Pengunjung & Pemakai (IP)",
          href: "/admin/analytics",
          icon: Activity,
        },
        {
          name: "Website, Logo & SEO",
          href: "/admin/website",
          icon: Palette,
        },
        {
          name: "Bahasa & Deteksi IP",
          href: "/admin/website?tab=language",
          icon: Globe,
          matchTab: "language",
        },
        {
          name: "Gambar Robot & Hero",
          href: "/admin/website?tab=robot",
          icon: Bot,
          matchTab: "robot",
        },
        {
          name: "SEO Tiap Halaman",
          href: "/admin/website?tab=seo",
          icon: SearchCheck,
          matchTab: "seo",
        },
      ],
    },
    {
      title: "Katalog & AI",
      items: [
        { name: "Agen, OPC & Profesi", href: "/admin/catalog", icon: Sparkles },
        ...(user.role === "SUPERADMIN"
          ? [
              {
                name: "Teks Halaman (Legacy)",
                href: "/admin/catalog?tab=pages",
                icon: FileText,
                matchTab: "pages",
              },
            ]
          : []),
        {
          name: "Pencarian & Token AI",
          href: "/admin/catalog?tab=ai",
          icon: Sliders,
          matchTab: "ai",
        },
        { name: "System Builder Ops", href: "/admin/builder", icon: ShieldCheck },
        {
          name: "Prompt Templates",
          href: "/admin/builder/templates",
          icon: Sparkles,
        },
      ],
    },
    {
      title: "Blog & Media",
      items: [
        { name: "Artikel & Posts", href: "/admin/posts", icon: FileText },
        { name: "Kategori", href: "/admin/categories", icon: FolderTree },
        { name: "Penulis (Authors)", href: "/admin/authors", icon: Users },
        { name: "Media Library", href: "/admin/media", icon: ImageIcon },
        { name: "AI Editorial", href: "/admin/ai-assistant", icon: Sparkles },
        { name: "Antrean Ingest", href: "/admin/ingest", icon: Send },
      ],
    },
    {
      title: "Operasional & Sistem",
      items: [
        { name: "Prospek (Leads)", href: "/admin/leads", icon: UserCheck },
        { name: "Pelanggan Buletin", href: "/admin/newsletter", icon: Send },
        { name: "SEO Redirects", href: "/admin/redirects", icon: ArrowRightLeft },
        { name: "Pengaturan & Matriks", href: "/admin/settings", icon: Sliders },
        { name: "Log Aktivitas", href: "/admin/audit-logs", icon: ScrollText },
        ...(user.role === "SUPERADMIN"
          ? [{ name: "Akun Admin", href: "/admin/account", icon: ShieldCheck }]
          : []),
      ],
    },
  ];

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  };

  const isItemActive = (item: NavItem) => {
    const baseHref = item.href.split("?")[0];
    if (item.matchTab) {
      return pathname === baseHref && activeTab === item.matchTab;
    }
    if (baseHref === "/admin") {
      return pathname === "/admin";
    }
    if (baseHref === "/admin/website") {
      return (
        pathname === "/admin/website" &&
        !["language", "robot", "seo"].includes(activeTab)
      );
    }
    if (baseHref === "/admin/catalog") {
      return (
        pathname === "/admin/catalog" &&
        !["pages", "ai"].includes(activeTab)
      );
    }
    return pathname.startsWith(baseHref);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Brand Header — Matches public .ns-head */}
        <div className="px-5 py-5 border-b border-[#e6ebf5]">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 group"
              onClick={() => setMobileOpen(false)}
            >
              <Image
                src={logoUrl}
                alt={siteName}
                width={34}
                height={34}
                unoptimized
                className="w-8 h-8 object-contain"
              />
              <div>
                <span className="block text-[17px] font-bold tracking-[-0.04em] text-[#0a1531] leading-none">
                  {siteName}
                </span>
                <span className="block text-[11px] font-semibold text-[#1557f9] mt-0.5">
                  CMS Studio
                </span>
              </div>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-lg border border-[#d6ddea] bg-[#f6f9ff] px-2.5 py-1.5 text-[11px] font-semibold text-[#0a1531] hover:border-[#1557f9] hover:text-[#1557f9] transition-colors"
              title="Buka Website Publik"
            >
              <span>Situs</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#f3f8ff] border border-[#dce7fb] px-3 py-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0a1531]">
              <span
                className={`w-2 h-2 rounded-full ${
                  autoDetectByIp ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {autoDetectByIp ? "IP Auto-Lang: Aktif" : "Bahasa Manual"}
            </span>
            <span className="font-mono text-[10px] text-[#505e76]">ID · EN</span>
          </div>
        </div>

        {/* Grouped Navigation */}
        <nav
          aria-label="Navigasi CMS"
          className="px-3 py-4 space-y-5 overflow-y-auto"
        >
          {sections.map((section) => (
            <div key={section.title}>
              <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6d7c96]">
                {section.title}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isItemActive(item);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-all ${
                        active
                          ? "bg-[#eef4ff] text-[#1557f9] font-semibold shadow-[inset_3px_0_0_#1557f9]"
                          : "text-[#46556e] hover:text-[#0a1531] hover:bg-[#f6f9ff]"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 ${
                          active ? "text-[#1557f9]" : "text-[#7a89a3]"
                        }`}
                      />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-[#e6ebf5] bg-[#fafcff]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#0a1531] truncate">
              {user.name}
            </p>
            <p className="text-[11px] text-[#505e76] truncate">{user.email}</p>
          </div>
          <span
            className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${getRoleBadgeClass(
              user.role,
            )}`}
          >
            {user.role}
          </span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:text-white hover:bg-rose-600 rounded-xl transition-colors border border-rose-200 bg-white"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar (Logout)</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-16 bg-white/95 backdrop-blur border-b border-[#e6ebf5]">
        <Link href="/admin" className="flex items-center gap-2">
          <Image
            src={logoUrl}
            alt={siteName}
            width={30}
            height={30}
            unoptimized
            className="w-7 h-7 object-contain"
          />
          <span className="font-bold tracking-tight text-[#0a1531]">
            {siteName} <span className="text-[#1557f9] text-xs">CMS</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1 rounded-lg border border-[#d6ddea] px-2.5 py-1.5 text-xs font-semibold text-[#0a1531]"
          >
            Situs <ExternalLink className="w-3 h-3" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Tutup menu CMS" : "Buka menu CMS"}
            aria-expanded={mobileOpen}
            className="p-2 rounded-xl border border-[#d6ddea] bg-[#f6f9ff] text-[#0a1531]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#0a1531]/30 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full overflow-y-auto shadow-2xl border-r border-[#e6ebf5] z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-68 xl:w-72 bg-white border-r border-[#e6ebf5] flex-col shrink-0 lg:sticky lg:top-0 lg:h-screen overflow-y-auto">
        {sidebarContent}
      </aside>
    </>
  );
}
