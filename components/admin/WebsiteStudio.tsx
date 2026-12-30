"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Check,
  ExternalLink,
  FileText,
  Globe,
  Loader2,
  Menu as MenuIcon,
  Palette,
  PanelBottom,
  Plus,
  RotateCcw,
  Save,
  SearchCheck,
  Trash2,
  Upload,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  PAGE_COPY_LABELS,
  type FooterColumnConfig,
  type NavItemConfig,
  type PageSeoConfig,
  type WebsiteConfig,
} from "@/lib/cms/site-config-schema";
import type { Locale } from "@/lib/i18n/locale";

interface MediaOption {
  id: string;
  originalName: string;
  fileUrl: string;
  mimeType: string;
}

interface WebsiteStudioProps {
  initialConfig: WebsiteConfig;
  defaultConfig: WebsiteConfig;
  mediaItems: MediaOption[];
}

type StudioTab =
  | "branding"
  | "robot"
  | "language"
  | "navigation"
  | "footer"
  | "seo"
  | "copy";

const TABS: Array<{
  id: StudioTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "branding", label: "Logo & Brand", icon: Palette },
  { id: "robot", label: "Gambar Robot", icon: Bot },
  { id: "language", label: "Bahasa & IP", icon: Globe },
  { id: "navigation", label: "Menu Header", icon: MenuIcon },
  { id: "footer", label: "Footer", icon: PanelBottom },
  { id: "seo", label: "SEO Tiap Halaman", icon: SearchCheck },
  { id: "copy", label: "Teks Halaman (ID/EN)", icon: FileText },
];

const ROBOT_VARIANTS = [
  { id: 0, name: "NewSystem Blue", hex: "#084fff" },
  { id: 1, name: "Electric Violet", hex: "#7244ee" },
  { id: 2, name: "Studio Orange", hex: "#ff6e17" },
  { id: 3, name: "Teal Cyan", hex: "#008e86" },
  { id: 4, name: "Cobalt", hex: "#125bed" },
  { id: 5, name: "Magenta", hex: "#de3375" },
  { id: 6, name: "Deep Navy", hex: "#273150" },
];

const BUILTIN_LOGOS = [
  { label: "Logo Mark SVG", url: "/brand/logo-mark.svg" },
  { label: "Horizontal Light SVG", url: "/brand/logo-horizontal-light.svg" },
  { label: "Horizontal Dark SVG", url: "/brand/logo-horizontal-dark.svg" },
  { label: "App Icon PNG", url: "/brand/app-icon.png" },
];

const BUILTIN_ROBOTS = [
  { label: "Robot Utama (Biru)", url: "/team/0.webp" },
  { label: "Robot #1", url: "/team/1.webp" },
  { label: "Robot #2", url: "/team/2.webp" },
  { label: "Robot #3", url: "/team/3.webp" },
  { label: "Robot #4", url: "/team/4.webp" },
  { label: "Robot #5", url: "/team/5.webp" },
  { label: "Robot #6", url: "/team/6.webp" },
  { label: "Emblem Mark", url: "/team/mark.webp" },
];

function ImageUploaderField({
  id,
  label,
  value,
  onChange,
  presets,
  uploadedMedia,
  onUploaded,
  helperText,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  presets: Array<{ label: string; url: string }>;
  uploadedMedia: MediaOption[];
  onUploaded: (item: MediaOption) => void;
  helperText?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("altText", label);
      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengunggah gambar");
      }
      if (data.media?.fileUrl) {
        onChange(data.media.fileUrl);
        onUploaded({
          id: data.media.id,
          originalName: data.media.originalName,
          fileUrl: data.media.fileUrl,
          mimeType: data.media.mimeType,
        });
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Gagal mengunggah gambar",
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const imageMedia = uploadedMedia.filter((m) =>
    m.mimeType.startsWith("image/"),
  );

  return (
    <div className="space-y-2.5">
      <label htmlFor={id} className="ns-cms-label">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/brand/logo-mark.svg atau https://..."
          className="ns-cms-input flex-1"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
        />
        <label className="ns-cms-btn-secondary cursor-pointer shrink-0">
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Mengunggah…</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>Upload Gambar</span>
            </>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif,image/x-icon,image/avif"
            className="sr-only"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      </div>
      {helperText && <p className="text-xs text-[#505e76]">{helperText}</p>}
      {uploadError && (
        <p role="alert" className="text-xs text-rose-600 font-medium">
          {uploadError}
        </p>
      )}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {presets.map((p) => (
          <button
            key={p.url}
            type="button"
            onClick={() => onChange(p.url)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
              value === p.url
                ? "bg-[#eef4ff] border-[#1557f9] text-[#1557f9]"
                : "bg-white border-[#dce5f4] text-[#505e76] hover:border-[#1557f9]"
            }`}
          >
            {p.label}
          </button>
        ))}
        {imageMedia.slice(0, 6).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.fileUrl)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors max-w-[160px] truncate ${
              value === m.fileUrl
                ? "bg-[#eef4ff] border-[#1557f9] text-[#1557f9]"
                : "bg-[#f8fbff] border-[#dce5f4] text-[#505e76] hover:border-[#1557f9]"
            }`}
            title={m.originalName}
          >
            Media: {m.originalName}
          </button>
        ))}
      </div>
    </div>
  );
}

export function WebsiteStudio({
  initialConfig,
  defaultConfig,
  mediaItems,
}: WebsiteStudioProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams?.get("tab") as StudioTab | null;

  const [activeTab, setActiveTab] = useState<StudioTab>(
    tabParam && TABS.some((t) => t.id === tabParam) ? tabParam : "branding",
  );
  const [config, setConfig] = useState<WebsiteConfig>(initialConfig);
  const [uploadedMedia, setUploadedMedia] = useState<MediaOption[]>(mediaItems);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Selected SEO page & SERP preview language
  const seoPaths = Object.keys(config.seoPages);
  const [selectedSeoPath, setSelectedSeoPath] = useState<string>(
    seoPaths[0] || "/",
  );
  const [seoPreviewLang, setSeoPreviewLang] = useState<Locale>("id");
  const [newSeoPath, setNewSeoPath] = useState("");
  const [newSeoLabel, setNewSeoLabel] = useState("");

  // Copy editor language
  const [copyLang, setCopyLang] = useState<Locale>("id");

  // Live IP locale diagnostic state
  const [ipDiag, setIpDiag] = useState<{
    locale: string;
    source: string;
    countryCode: string | null;
    isLocalIp: boolean;
  } | null>(null);

  useEffect(() => {
    if (tabParam && TABS.some((t) => t.id === tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  useEffect(() => {
    fetch("/api/locale")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setIpDiag(data);
      })
      .catch(() => {});
  }, []);

  const updateConfig = (updater: (prev: WebsiteConfig) => WebsiteConfig) => {
    setConfig((prev) => updater(prev));
    setDirty(true);
    setStatusMessage(null);
  };

  const handleTabSelect = (tab: StudioTab) => {
    setActiveTab(tab);
    router.replace(`/admin/website?tab=${tab}`, { scroll: false });
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/website-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan pengaturan website");
      }
      setConfig(data.config);
      setDirty(false);
      setStatusMessage({
        type: "success",
        text: "Semua pengaturan website berhasil disimpan dan langsung aktif di situs publik.",
      });
      router.refresh();
    } catch (err) {
      setStatusMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat menyimpan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = () => {
    if (
      !window.confirm(
        "Kembalikan seluruh pengaturan tampilan, bahasa, menu, footer, dan SEO ke bawaan awal? Anda tetap perlu menekan Simpan untuk menerapkan.",
      )
    ) {
      return;
    }
    setConfig(defaultConfig);
    setSelectedSeoPath("/");
    setDirty(true);
    setStatusMessage({
      type: "success",
      text: "Konfigurasi dikembalikan ke nilai bawaan. Klik 'Simpan Perubahan' untuk menerapkannya.",
    });
  };

  // --- Navigation helpers ---
  const moveNavItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= config.navigation.items.length) return;
    updateConfig((prev) => {
      const items = [...prev.navigation.items];
      const [moved] = items.splice(index, 1);
      items.splice(target, 0, moved);
      return { ...prev, navigation: { ...prev.navigation, items } };
    });
  };

  const updateNavItem = (
    index: number,
    patch: Partial<NavItemConfig>,
  ) => {
    updateConfig((prev) => {
      const items = prev.navigation.items.map((item, i) =>
        i === index ? { ...item, ...patch } : item,
      );
      return { ...prev, navigation: { ...prev.navigation, items } };
    });
  };

  const addNavItem = () => {
    updateConfig((prev) => ({
      ...prev,
      navigation: {
        ...prev.navigation,
        items: [
          ...prev.navigation.items,
          {
            id: `nav-${Date.now()}`,
            href: "/about",
            label: { en: "New Link", id: "Menu Baru" },
            visible: true,
            external: false,
          },
        ],
      },
    }));
  };

  const removeNavItem = (index: number) => {
    updateConfig((prev) => ({
      ...prev,
      navigation: {
        ...prev.navigation,
        items: prev.navigation.items.filter((_, i) => i !== index),
      },
    }));
  };

  // --- Footer helpers ---
  const updateFooterColumn = (
    colIndex: number,
    updater: (col: FooterColumnConfig) => FooterColumnConfig,
  ) => {
    updateConfig((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        columns: prev.footer.columns.map((c, idx) =>
          idx === colIndex ? updater(c) : c,
        ),
      },
    }));
  };

  const addFooterColumn = () => {
    updateConfig((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        columns: [
          ...prev.footer.columns,
          {
            id: `col-${Date.now()}`,
            title: { en: "New Column", id: "Kolom Baru" },
            links: [
              {
                id: `fl-${Date.now()}`,
                href: "/contact",
                label: { en: "Contact", id: "Kontak" },
              },
            ],
          },
        ],
      },
    }));
  };

  const removeFooterColumn = (colIndex: number) => {
    updateConfig((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        columns: prev.footer.columns.filter((_, i) => i !== colIndex),
      },
    }));
  };

  // --- SEO helpers ---
  const activeSeo: PageSeoConfig =
    config.seoPages[selectedSeoPath] ||
    Object.values(config.seoPages)[0] ||
    defaultConfig.seoPages["/"];

  const updateActiveSeo = (patch: Partial<PageSeoConfig>) => {
    updateConfig((prev) => ({
      ...prev,
      seoPages: {
        ...prev.seoPages,
        [activeSeo.path]: {
          ...prev.seoPages[activeSeo.path],
          ...patch,
        },
      },
    }));
  };

  const handleAddCustomSeoPage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPath = newSeoPath.trim().startsWith("/")
      ? newSeoPath.trim()
      : `/${newSeoPath.trim()}`;
    if (cleanedPath.length < 2) return;
    const label = newSeoLabel.trim() || cleanedPath;
    updateConfig((prev) => ({
      ...prev,
      seoPages: {
        ...prev.seoPages,
        [cleanedPath]: {
          path: cleanedPath,
          label,
          title: {
            en: `${label} | ${prev.branding.siteName}`,
            id: `${label} | ${prev.branding.siteName}`,
          },
          description: {
            en: prev.footer.tagline.en,
            id: prev.footer.tagline.id,
          },
          keywords: { en: "", id: "" },
          ogImage: "/team/share.jpg",
          noIndex: false,
        },
      },
    }));
    setSelectedSeoPath(cleanedPath);
    setNewSeoPath("");
    setNewSeoLabel("");
  };

  const handleDeleteCustomSeoPage = (pathToRemove: string) => {
    if (pathToRemove === "/") return;
    updateConfig((prev) => {
      const next = { ...prev.seoPages };
      delete next[pathToRemove];
      return { ...prev, seoPages: next };
    });
    setSelectedSeoPath("/");
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Studio Header */}
      <header className="ns-cms-hero p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#d6e3fa] px-3 py-1 text-[11px] font-semibold text-[#1557f9] mb-2">
              <Palette className="w-3.5 h-3.5" />
              Website Studio Terpadu
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0a1531] tracking-[-0.04em]">
              Kendali Tampilan, Bahasa, &amp; SEO Website
            </h1>
            <p className="text-sm text-[#505e76] mt-1">
              Semua komponen situs — logo, gambar robot hero, deteksi bahasa
              berbasis IP, menu navigasi, footer, teks halaman, dan SEO tiap
              halaman — diatur langsung dari sini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="ns-cms-btn-secondary !text-xs"
            >
              <span>Pratinjau Situs</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="ns-cms-btn-secondary !text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Default</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="ns-cms-btn-primary !text-xs"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menyimpan…</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Status Alert */}
      {statusMessage && (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={`p-4 rounded-2xl border text-sm font-medium flex items-center gap-2.5 ${
            statusMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {statusMessage.type === "success" ? (
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <nav
        aria-label="Bagian Pengaturan Website"
        className="flex flex-wrap gap-2 p-2 rounded-2xl bg-white border border-[#e2e8f2] shadow-sm"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabSelect(tab.id)}
              aria-current={active ? "page" : undefined}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all ${
                active
                  ? "bg-[#1557f9] text-white shadow-[0_4px_12px_rgba(21,87,249,0.22)]"
                  : "text-[#505e76] hover:text-[#0a1531] hover:bg-[#f3f8ff]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ==================================================================== */}
      {/* TAB 1: LOGO & BRANDING */}
      {/* ==================================================================== */}
      {activeTab === "branding" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 ns-cms-card p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0a1531]">
                Logo &amp; Identitas Brand
              </h2>
              <p className="text-xs text-[#505e76] mt-0.5">
                Perubahan diterapkan ke header website, footer, tab browser
                (favicon), serta sidebar CMS ini.
              </p>
            </div>

            <div>
              <label htmlFor="brand-site-name" className="ns-cms-label">
                Nama Brand / Situs
              </label>
              <input
                id="brand-site-name"
                type="text"
                value={config.branding.siteName}
                onChange={(e) =>
                  updateConfig((prev) => ({
                    ...prev,
                    branding: { ...prev.branding, siteName: e.target.value },
                  }))
                }
                className="ns-cms-input"
              />
            </div>

            <ImageUploaderField
              id="brand-logo-url"
              label="Logo Utama Website"
              value={config.branding.logoUrl}
              onChange={(logoUrl) =>
                updateConfig((prev) => ({
                  ...prev,
                  branding: { ...prev.branding, logoUrl },
                }))
              }
              presets={BUILTIN_LOGOS}
              uploadedMedia={uploadedMedia}
              onUploaded={(item) =>
                setUploadedMedia((prev) => [item, ...prev])
              }
              helperText="Gunakan SVG, PNG transparan, atau WEBP. Anda bisa langsung upload dari perangkat."
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="brand-logo-w" className="ns-cms-label">
                  Lebar Logo (px)
                </label>
                <input
                  id="brand-logo-w"
                  type="number"
                  min={16}
                  max={320}
                  value={config.branding.logoWidth}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      branding: {
                        ...prev.branding,
                        logoWidth: Math.max(
                          16,
                          Math.min(320, Number(e.target.value) || 45),
                        ),
                      },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
              <div>
                <label htmlFor="brand-logo-h" className="ns-cms-label">
                  Tinggi Logo (px)
                </label>
                <input
                  id="brand-logo-h"
                  type="number"
                  min={16}
                  max={160}
                  value={config.branding.logoHeight}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      branding: {
                        ...prev.branding,
                        logoHeight: Math.max(
                          16,
                          Math.min(160, Number(e.target.value) || 45),
                        ),
                      },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
              <div>
                <label htmlFor="brand-logo-alt" className="ns-cms-label">
                  Alt Text Logo
                </label>
                <input
                  id="brand-logo-alt"
                  type="text"
                  value={config.branding.logoAlt}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      branding: { ...prev.branding, logoAlt: e.target.value },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8fbff] border border-[#e2e8f2] cursor-pointer">
              <input
                type="checkbox"
                checked={config.branding.showBrandText}
                onChange={(e) =>
                  updateConfig((prev) => ({
                    ...prev,
                    branding: {
                      ...prev.branding,
                      showBrandText: e.target.checked,
                    },
                  }))
                }
                className="w-4 h-4 accent-[#1557f9]"
              />
              <span className="text-xs sm:text-sm text-[#0a1531] font-medium">
                Tampilkan teks nama brand di samping logo (matikan jika logo
                sudah berupa wordmark horizontal)
              </span>
            </label>

            <ImageUploaderField
              id="brand-favicon-url"
              label="Favicon / Ikon Tab Browser"
              value={config.branding.faviconUrl}
              onChange={(faviconUrl) =>
                updateConfig((prev) => ({
                  ...prev,
                  branding: { ...prev.branding, faviconUrl },
                }))
              }
              presets={[
                { label: "App Icon PNG", url: "/brand/app-icon.png" },
                { label: "Logo Mark SVG", url: "/brand/logo-mark.svg" },
              ]}
              uploadedMedia={uploadedMedia}
              onUploaded={(item) =>
                setUploadedMedia((prev) => [item, ...prev])
              }
            />
          </div>

          {/* Live Header Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="ns-cms-card p-6 space-y-4">
              <h3 className="text-sm font-bold text-[#0a1531]">
                Pratinjau Langsung di Header Website
              </h3>
              <div className="rounded-2xl border border-[#e6ebf5] bg-white px-5 py-4 flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2">
                  {config.branding.logoUrl && (
                    <Image
                      src={config.branding.logoUrl}
                      alt={config.branding.logoAlt || config.branding.siteName}
                      width={config.branding.logoWidth}
                      height={config.branding.logoHeight}
                      unoptimized
                      style={{
                        width: `${Math.min(config.branding.logoWidth, 180)}px`,
                        height: `${Math.min(config.branding.logoHeight, 56)}px`,
                        objectFit: "contain",
                      }}
                    />
                  )}
                  {config.branding.showBrandText && (
                    <span className="text-xl font-bold tracking-[-0.05em] text-[#0a1531]">
                      {config.branding.siteName}
                    </span>
                  )}
                </div>
                <span className="rounded-lg bg-[#1557f9] text-white text-[11px] font-semibold px-3 py-1.5">
                  {config.navigation.ctaLabel.id} ↗
                </span>
              </div>
              <div className="rounded-xl bg-[#f6f9ff] border border-[#e2e8f2] p-4 flex items-center gap-3">
                <Image
                  src={config.branding.faviconUrl || "/brand/app-icon.png"}
                  alt="Favicon"
                  width={24}
                  height={24}
                  unoptimized
                  className="w-6 h-6 rounded object-contain bg-white p-0.5 border border-[#dce5f4]"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0a1531] truncate">
                    {config.seoPages["/"]?.title.id || config.branding.siteName}
                  </p>
                  <p className="text-[11px] text-[#505e76] truncate">
                    newsystem.space
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: ROBOT & HERO VISUAL */}
      {/* ==================================================================== */}
      {activeTab === "robot" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 ns-cms-card p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0a1531]">
                Gambar Robot &amp; Visual Hero Beranda
              </h2>
              <p className="text-xs text-[#505e76] mt-0.5">
                Pilih apakah hero beranda menampilkan Robot 3D interaktif (ikuti
                kursor + fallback gambar) atau gambar robot/ilustrasi kustom
                pilihan Anda.
              </p>
            </div>

            <fieldset className="space-y-2.5">
              <legend className="ns-cms-label">Mode Tampilan Robot</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    config.heroVisual.mode === "3d-robot"
                      ? "bg-[#eef4ff] border-[#1557f9]"
                      : "bg-white border-[#dce5f4] hover:border-[#b7c8e6]"
                  }`}
                >
                  <input
                    type="radio"
                    name="hero-mode"
                    checked={config.heroVisual.mode === "3d-robot"}
                    onChange={() =>
                      updateConfig((prev) => ({
                        ...prev,
                        heroVisual: { ...prev.heroVisual, mode: "3d-robot" },
                      }))
                    }
                    className="mt-0.5 accent-[#1557f9]"
                  />
                  <div>
                    <strong className="block text-sm text-[#0a1531]">
                      Robot 3D Interaktif (WebGL)
                    </strong>
                    <span className="text-xs text-[#505e76]">
                      Robot 3D bergerak mengikuti kursor, dengan gambar di bawah
                      sebagai pratinjau instan / fallback.
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    config.heroVisual.mode === "custom-image"
                      ? "bg-[#eef4ff] border-[#1557f9]"
                      : "bg-white border-[#dce5f4] hover:border-[#b7c8e6]"
                  }`}
                >
                  <input
                    type="radio"
                    name="hero-mode"
                    checked={config.heroVisual.mode === "custom-image"}
                    onChange={() =>
                      updateConfig((prev) => ({
                        ...prev,
                        heroVisual: {
                          ...prev.heroVisual,
                          mode: "custom-image",
                        },
                      }))
                    }
                    className="mt-0.5 accent-[#1557f9]"
                  />
                  <div>
                    <strong className="block text-sm text-[#0a1531]">
                      Gambar Robot Kustom
                    </strong>
                    <span className="text-xs text-[#505e76]">
                      Tampilkan gambar robot/mascot unggahan Anda secara penuh
                      tanpa ditimpa kanvas 3D.
                    </span>
                  </div>
                </label>
              </div>
            </fieldset>

            {config.heroVisual.mode === "3d-robot" && (
              <div>
                <span className="ns-cms-label">Varian Warna Robot 3D</span>
                <div className="flex flex-wrap gap-2">
                  {ROBOT_VARIANTS.map((v) => {
                    const selected = config.heroVisual.robotVariant === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() =>
                          updateConfig((prev) => ({
                            ...prev,
                            heroVisual: {
                              ...prev.heroVisual,
                              robotVariant: v.id,
                            },
                          }))
                        }
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                          selected
                            ? "border-[#1557f9] bg-[#eef4ff] text-[#0a1531] ring-2 ring-[#1557f9]/20"
                            : "border-[#dce5f4] bg-white text-[#505e76] hover:border-[#1557f9]"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/10"
                          style={{ backgroundColor: v.hex }}
                        />
                        <span>{v.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <ImageUploaderField
              id="hero-robot-image"
              label="Gambar Robot (Utama / Fallback)"
              value={config.heroVisual.robotImageUrl}
              onChange={(robotImageUrl) =>
                updateConfig((prev) => ({
                  ...prev,
                  heroVisual: { ...prev.heroVisual, robotImageUrl },
                }))
              }
              presets={BUILTIN_ROBOTS}
              uploadedMedia={uploadedMedia}
              onUploaded={(item) =>
                setUploadedMedia((prev) => [item, ...prev])
              }
              helperText="Upload PNG/WEBP berlatar transparan untuk hasil terbaik di stage hero."
            />

            <div>
              <label htmlFor="hero-robot-alt" className="ns-cms-label">
                Deskripsi Alt Gambar Robot
              </label>
              <input
                id="hero-robot-alt"
                type="text"
                value={config.heroVisual.robotAlt}
                onChange={(e) =>
                  updateConfig((prev) => ({
                    ...prev,
                    heroVisual: {
                      ...prev.heroVisual,
                      robotAlt: e.target.value,
                    },
                  }))
                }
                className="ns-cms-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8fbff] border border-[#e2e8f2] cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.heroVisual.showOrbitRings}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      heroVisual: {
                        ...prev.heroVisual,
                        showOrbitRings: e.target.checked,
                      },
                    }))
                  }
                  className="w-4 h-4 accent-[#1557f9]"
                />
                <span className="text-xs font-semibold text-[#0a1531]">
                  Tampilkan cincin orbit &amp; bintang
                </span>
              </label>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8fbff] border border-[#e2e8f2] cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.heroVisual.showFloatingBadges}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      heroVisual: {
                        ...prev.heroVisual,
                        showFloatingBadges: e.target.checked,
                      },
                    }))
                  }
                  className="w-4 h-4 accent-[#1557f9]"
                />
                <span className="text-xs font-semibold text-[#0a1531]">
                  Tampilkan 4 badge platform AI mengambang
                </span>
              </label>
            </div>

            {config.heroVisual.showFloatingBadges && (
              <div className="space-y-3 pt-2 border-t border-[#eef2f8]">
                <span className="ns-cms-label">
                  Ikon Badge Platform AI Mengambang (maks. 4)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {config.heroVisual.floatingBadges.map((badge, idx) => (
                    <div
                      key={badge.id}
                      className="p-3 rounded-xl border border-[#e2e8f2] bg-[#fafcff] space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <Image
                          src={badge.imageUrl}
                          alt={badge.label}
                          width={24}
                          height={24}
                          unoptimized
                          className="w-6 h-6 object-contain"
                        />
                        <input
                          type="text"
                          value={badge.label}
                          onChange={(e) =>
                            updateConfig((prev) => ({
                              ...prev,
                              heroVisual: {
                                ...prev.heroVisual,
                                floatingBadges: prev.heroVisual.floatingBadges.map(
                                  (b, i) =>
                                    i === idx
                                      ? { ...b, label: e.target.value }
                                      : b,
                                ),
                              },
                            }))
                          }
                          className="ns-cms-input !py-1.5 !text-xs"
                          placeholder="Nama badge"
                        />
                      </div>
                      <input
                        type="text"
                        value={badge.imageUrl}
                        onChange={(e) =>
                          updateConfig((prev) => ({
                            ...prev,
                            heroVisual: {
                              ...prev.heroVisual,
                              floatingBadges: prev.heroVisual.floatingBadges.map(
                                (b, i) =>
                                  i === idx
                                    ? { ...b, imageUrl: e.target.value }
                                    : b,
                              ),
                            },
                          }))
                        }
                        className="ns-cms-input !py-1.5 !text-xs font-mono"
                        placeholder="/team/openai.svg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Live Robot Hero Preview */}
          <div className="lg:col-span-5">
            <div className="ns-cms-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0a1531]">
                  Pratinjau Stage Hero
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#eef4ff] text-[#1557f9]">
                  {config.heroVisual.mode === "3d-robot"
                    ? `3D WebGL · ${ROBOT_VARIANTS[config.heroVisual.robotVariant]?.name}`
                    : "Gambar Kustom"}
                </span>
              </div>
              <div className="relative h-80 rounded-2xl border border-[#dce7fb] overflow-hidden flex items-center justify-center bg-[radial-gradient(ellipse_65%_85%_at_55%_50%,#cfe2ff_0%,#eef4ff_55%,#f8fbff_100%)]">
                {config.heroVisual.showOrbitRings && (
                  <>
                    <div className="absolute w-64 h-64 rounded-full border border-[#1557f9]/20" />
                    <div className="absolute w-48 h-48 rounded-full border border-dashed border-[#1557f9]/25" />
                  </>
                )}
                <div className="relative w-52 h-52 z-10">
                  <Image
                    src={config.heroVisual.robotImageUrl || "/team/0.webp"}
                    alt={config.heroVisual.robotAlt || "Robot"}
                    fill
                    unoptimized
                    className="object-contain drop-shadow-xl"
                  />
                </div>
                {config.heroVisual.showFloatingBadges &&
                  config.heroVisual.floatingBadges.slice(0, 4).map((b, i) => {
                    const positions = [
                      "top-6 left-6",
                      "top-6 right-6",
                      "bottom-6 left-8",
                      "bottom-6 right-8",
                    ];
                    return (
                      <span
                        key={b.id}
                        className={`absolute ${positions[i]} z-20 w-11 h-11 rounded-2xl bg-white shadow-md border border-[#e2e8f2] flex items-center justify-center`}
                      >
                        <Image
                          src={b.imageUrl}
                          alt={b.label}
                          width={26}
                          height={26}
                          unoptimized
                          className="object-contain"
                        />
                      </span>
                    );
                  })}
              </div>
              <p className="text-xs text-[#505e76]">
                Saat mode <strong>3D Robot Interaktif</strong> aktif, website
                akan merender model WebGL interaktif dengan aksen warna yang
                dipilih dan memakai gambar ini saat loading / mode hemat gerak.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: MULTI-LANGUAGE & IP DETECTION */}
      {/* ==================================================================== */}
      {activeTab === "language" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 ns-cms-card p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0a1531]">
                Pengaturan Multi-Language &amp; Deteksi Otomatis by IP
              </h2>
              <p className="text-xs text-[#505e76] mt-0.5">
                Standar bawaan: pengunjung dari IP Indonesia otomatis memakai{" "}
                <strong>Bahasa Indonesia (ID)</strong>, pengunjung dari luar
                Indonesia otomatis memakai <strong>English (EN)</strong>.
              </p>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-xl bg-[#eef4ff] border border-[#c8dcff] cursor-pointer">
              <input
                type="checkbox"
                checked={config.language.autoDetectByIp}
                onChange={(e) =>
                  updateConfig((prev) => ({
                    ...prev,
                    language: {
                      ...prev.language,
                      autoDetectByIp: e.target.checked,
                    },
                  }))
                }
                className="w-4 h-4 mt-0.5 accent-[#1557f9]"
              />
              <div>
                <strong className="block text-sm text-[#0a1531]">
                  Aktifkan Deteksi Bahasa Otomatis Berdasarkan IP
                </strong>
                <span className="text-xs text-[#505e76]">
                  Membaca header geolokasi IP (Vercel, Cloudflare, CloudFront,
                  Reverse Proxy) serta lookup IP publik otomatis. Jika pengunjung
                  memilih bahasa manual dari tombol switcher, pilihan mereka
                  disimpan di cookie.
                </span>
              </div>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="lang-indo" className="ns-cms-label">
                  Bahasa IP Indonesia (ID)
                </label>
                <select
                  id="lang-indo"
                  value={config.language.indonesiaLocale}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      language: {
                        ...prev.language,
                        indonesiaLocale: e.target.value as Locale,
                      },
                    }))
                  }
                  className="ns-cms-input"
                >
                  <option value="id">Bahasa Indonesia (ID)</option>
                  <option value="en">English (EN)</option>
                </select>
              </div>

              <div>
                <label htmlFor="lang-intl" className="ns-cms-label">
                  Bahasa Luar Indonesia
                </label>
                <select
                  id="lang-intl"
                  value={config.language.internationalLocale}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      language: {
                        ...prev.language,
                        internationalLocale: e.target.value as Locale,
                      },
                    }))
                  }
                  className="ns-cms-input"
                >
                  <option value="en">English (EN)</option>
                  <option value="id">Bahasa Indonesia (ID)</option>
                </select>
              </div>

              <div>
                <label htmlFor="lang-fallback" className="ns-cms-label">
                  Fallback (IP Tidak Dikenal)
                </label>
                <select
                  id="lang-fallback"
                  value={config.language.fallbackLocale}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      language: {
                        ...prev.language,
                        fallbackLocale: e.target.value as Locale,
                      },
                    }))
                  }
                  className="ns-cms-input"
                >
                  <option value="en">English (EN)</option>
                  <option value="id">Bahasa Indonesia (ID)</option>
                </select>
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="ns-cms-label">Bahasa yang Diaktifkan</legend>
              <div className="flex flex-wrap gap-3">
                {(["id", "en"] as Locale[]).map((code) => {
                  const checked = config.language.enabledLocales.includes(code);
                  return (
                    <label
                      key={code}
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#dce5f4] bg-white cursor-pointer text-sm font-medium text-[#0a1531]"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          const next = e.target.checked
                            ? Array.from(
                                new Set([
                                  ...config.language.enabledLocales,
                                  code,
                                ]),
                              )
                            : config.language.enabledLocales.filter(
                                (c) => c !== code,
                              );
                          if (next.length === 0) return;
                          updateConfig((prev) => ({
                            ...prev,
                            language: {
                              ...prev.language,
                              enabledLocales: next,
                            },
                          }));
                        }}
                        className="w-4 h-4 accent-[#1557f9]"
                      />
                      <span>
                        {code === "id"
                          ? "Bahasa Indonesia (ID)"
                          : "English (EN)"}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8fbff] border border-[#e2e8f2] cursor-pointer">
              <input
                type="checkbox"
                checked={config.language.showLanguageSwitcher}
                onChange={(e) =>
                  updateConfig((prev) => ({
                    ...prev,
                    language: {
                      ...prev.language,
                      showLanguageSwitcher: e.target.checked,
                    },
                  }))
                }
                className="w-4 h-4 accent-[#1557f9]"
              />
              <span className="text-xs sm:text-sm font-medium text-[#0a1531]">
                Tampilkan tombol pemilih bahasa (ID | EN) di header website
              </span>
            </label>
          </div>

          {/* IP Diagnostic & Live Test Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="ns-cms-card p-6 space-y-4">
              <h3 className="text-sm font-bold text-[#0a1531] flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#1557f9]" />
                <span>Diagnostik Deteksi IP Saat Ini</span>
              </h3>
              <div className="rounded-xl bg-[#f6f9ff] border border-[#dce7fb] p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#505e76]">Negara Terdeteksi:</span>
                  <strong className="font-mono text-[#0a1531]">
                    {ipDiag?.countryCode || "Lokal / Tidak ada header geo"}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#505e76]">Bahasa Aktif Sesi Ini:</span>
                  <strong className="uppercase text-[#1557f9]">
                    {ipDiag?.locale || "-"}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#505e76]">Sumber Penentuan:</span>
                  <strong className="font-mono text-[#0a1531]">
                    {ipDiag?.source || "-"}
                  </strong>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0a1531]">
                  Uji Tampilan Website Secara Langsung:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="/?lang=id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ns-cms-btn-secondary !text-xs"
                  >
                    Buka Versi ID <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/?lang=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ns-cms-btn-secondary !text-xs"
                  >
                    Buka Versi EN <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-[#505e76] leading-relaxed border-t border-[#eef2f8] pt-3">
                <strong className="text-[#0a1531]">Cara kerja di produksi:</strong>{" "}
                Middleware membaca <code className="text-[#1557f9]">x-vercel-ip-country</code>,{" "}
                <code className="text-[#1557f9]">cf-ipcountry</code>,{" "}
                <code className="text-[#1557f9]">cloudfront-viewer-country</code>, atau
                lookup IP publik. Jika kode negara <code className="text-[#1557f9]">ID</code>,
                pengunjung langsung melihat Bahasa Indonesia; selain{" "}
                <code className="text-[#1557f9]">ID</code> langsung melihat English.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: NAVIGATION MENU */}
      {/* ==================================================================== */}
      {activeTab === "navigation" && (
        <div className="space-y-6">
          <div className="ns-cms-card p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#0a1531]">
                  Menu Navigasi Header
                </h2>
                <p className="text-xs text-[#505e76]">
                  Atur urutan, label Bahasa Indonesia &amp; Inggris, tautan URL,
                  serta visibilitas setiap menu header.
                </p>
              </div>
              <button
                type="button"
                onClick={addNavItem}
                className="ns-cms-btn-secondary !text-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Menu</span>
              </button>
            </div>

            <div className="space-y-3">
              {config.navigation.items.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-[#e2e8f2] bg-[#fafcff] grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <div className="md:col-span-3">
                    <label className="ns-cms-label !text-xs">
                      Label (Bahasa Indonesia)
                    </label>
                    <input
                      type="text"
                      value={item.label.id}
                      onChange={(e) =>
                        updateNavItem(idx, {
                          label: { ...item.label, id: e.target.value },
                        })
                      }
                      className="ns-cms-input !py-2 !text-xs"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="ns-cms-label !text-xs">
                      Label (English)
                    </label>
                    <input
                      type="text"
                      value={item.label.en}
                      onChange={(e) =>
                        updateNavItem(idx, {
                          label: { ...item.label, en: e.target.value },
                        })
                      }
                      className="ns-cms-input !py-2 !text-xs"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="ns-cms-label !text-xs">
                      URL / Path Tujuan
                    </label>
                    <input
                      type="text"
                      value={item.href}
                      onChange={(e) =>
                        updateNavItem(idx, { href: e.target.value })
                      }
                      className="ns-cms-input !py-2 !text-xs font-mono"
                    />
                  </div>
                  <div className="md:col-span-3 flex flex-wrap items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateNavItem(idx, { visible: !item.visible })
                      }
                      title={item.visible ? "Sembunyikan menu" : "Tampilkan menu"}
                      className={`p-2 rounded-lg border text-xs ${
                        item.visible
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-slate-100 border-slate-200 text-slate-500"
                      }`}
                    >
                      {item.visible ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <label className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[#dce5f4] bg-white text-[11px] text-[#505e76] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(item.external)}
                        onChange={(e) =>
                          updateNavItem(idx, { external: e.target.checked })
                        }
                        className="accent-[#1557f9]"
                      />
                      Tab baru
                    </label>
                    <button
                      type="button"
                      onClick={() => moveNavItem(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Geser ke atas"
                      className="p-2 rounded-lg border border-[#dce5f4] bg-white text-[#505e76] disabled:opacity-30 hover:text-[#1557f9]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveNavItem(idx, 1)}
                      disabled={idx === config.navigation.items.length - 1}
                      aria-label="Geser ke bawah"
                      className="p-2 rounded-lg border border-[#dce5f4] bg-white text-[#505e76] disabled:opacity-30 hover:text-[#1557f9]"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeNavItem(idx)}
                      aria-label="Hapus menu"
                      className="p-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Header Actions & CTA */}
          <div className="ns-cms-card p-6 space-y-5">
            <h3 className="text-base font-bold text-[#0a1531]">
              Tombol Aksi Kanan Header (Saved &amp; CTA Utama)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl border border-[#e2e8f2] bg-[#fafcff] space-y-3">
                <label className="flex items-center gap-2.5 text-sm font-semibold text-[#0a1531] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.navigation.ctaVisible}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        navigation: {
                          ...prev.navigation,
                          ctaVisible: e.target.checked,
                        },
                      }))
                    }
                    className="w-4 h-4 accent-[#1557f9]"
                  />
                  Tampilkan Tombol CTA Utama
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="ns-cms-label !text-xs">Label ID</label>
                    <input
                      type="text"
                      value={config.navigation.ctaLabel.id}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          navigation: {
                            ...prev.navigation,
                            ctaLabel: {
                              ...prev.navigation.ctaLabel,
                              id: e.target.value,
                            },
                          },
                        }))
                      }
                      className="ns-cms-input !py-2 !text-xs"
                    />
                  </div>
                  <div>
                    <label className="ns-cms-label !text-xs">Label EN</label>
                    <input
                      type="text"
                      value={config.navigation.ctaLabel.en}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          navigation: {
                            ...prev.navigation,
                            ctaLabel: {
                              ...prev.navigation.ctaLabel,
                              en: e.target.value,
                            },
                          },
                        }))
                      }
                      className="ns-cms-input !py-2 !text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="ns-cms-label !text-xs">URL CTA</label>
                  <input
                    type="text"
                    value={config.navigation.ctaHref}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        navigation: {
                          ...prev.navigation,
                          ctaHref: e.target.value,
                        },
                      }))
                    }
                    className="ns-cms-input !py-2 !text-xs font-mono"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#e2e8f2] bg-[#fafcff] space-y-3">
                <label className="flex items-center gap-2.5 text-sm font-semibold text-[#0a1531] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.navigation.showSavedLink}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        navigation: {
                          ...prev.navigation,
                          showSavedLink: e.target.checked,
                        },
                      }))
                    }
                    className="w-4 h-4 accent-[#1557f9]"
                  />
                  Tampilkan Tautan Bookmark (Saved)
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="ns-cms-label !text-xs">Label ID</label>
                    <input
                      type="text"
                      value={config.navigation.savedLabel.id}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          navigation: {
                            ...prev.navigation,
                            savedLabel: {
                              ...prev.navigation.savedLabel,
                              id: e.target.value,
                            },
                          },
                        }))
                      }
                      className="ns-cms-input !py-2 !text-xs"
                    />
                  </div>
                  <div>
                    <label className="ns-cms-label !text-xs">Label EN</label>
                    <input
                      type="text"
                      value={config.navigation.savedLabel.en}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          navigation: {
                            ...prev.navigation,
                            savedLabel: {
                              ...prev.navigation.savedLabel,
                              en: e.target.value,
                            },
                          },
                        }))
                      }
                      className="ns-cms-input !py-2 !text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 5: FOOTER BUILDER */}
      {/* ==================================================================== */}
      {activeTab === "footer" && (
        <div className="space-y-6">
          <div className="ns-cms-card p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0a1531]">
                Identitas &amp; Kontak Footer
              </h2>
              <p className="text-xs text-[#505e76]">
                Atur deskripsi singkat brand, kontak opsional, hak cipta, dan
                seluruh kolom tautan di bagian bawah website.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="ns-cms-label">Tagline Footer (ID)</label>
                <input
                  type="text"
                  value={config.footer.tagline.id}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      footer: {
                        ...prev.footer,
                        tagline: { ...prev.footer.tagline, id: e.target.value },
                      },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
              <div>
                <label className="ns-cms-label">Tagline Footer (EN)</label>
                <input
                  type="text"
                  value={config.footer.tagline.en}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      footer: {
                        ...prev.footer,
                        tagline: { ...prev.footer.tagline, en: e.target.value },
                      },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8fbff] border border-[#e2e8f2] cursor-pointer">
              <input
                type="checkbox"
                checked={config.footer.showContactInfo}
                onChange={(e) =>
                  updateConfig((prev) => ({
                    ...prev,
                    footer: {
                      ...prev.footer,
                      showContactInfo: e.target.checked,
                    },
                  }))
                }
                className="w-4 h-4 accent-[#1557f9]"
              />
              <span className="text-xs sm:text-sm font-medium text-[#0a1531]">
                Tampilkan email &amp; nomor telepon kontak di bawah logo footer
              </span>
            </label>

            {config.footer.showContactInfo && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="ns-cms-label">Email Kontak</label>
                  <input
                    type="email"
                    value={config.footer.contactEmail}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        footer: {
                          ...prev.footer,
                          contactEmail: e.target.value,
                        },
                      }))
                    }
                    className="ns-cms-input"
                  />
                </div>
                <div>
                  <label className="ns-cms-label">Nomor Telepon</label>
                  <input
                    type="text"
                    value={config.footer.contactPhone}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        footer: {
                          ...prev.footer,
                          contactPhone: e.target.value,
                        },
                      }))
                    }
                    className="ns-cms-input"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="ns-cms-label">Teks Hak Cipta (ID)</label>
                <input
                  type="text"
                  value={config.footer.copyright.id}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      footer: {
                        ...prev.footer,
                        copyright: {
                          ...prev.footer.copyright,
                          id: e.target.value,
                        },
                      },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
              <div>
                <label className="ns-cms-label">Teks Hak Cipta (EN)</label>
                <input
                  type="text"
                  value={config.footer.copyright.en}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      footer: {
                        ...prev.footer,
                        copyright: {
                          ...prev.footer.copyright,
                          en: e.target.value,
                        },
                      },
                    }))
                  }
                  className="ns-cms-input"
                />
              </div>
            </div>
          </div>

          {/* Footer Columns */}
          <div className="ns-cms-card p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#0a1531]">
                  Kolom Tautan Footer
                </h3>
                <p className="text-xs text-[#505e76]">
                  Kelola kolom dan daftar tautan di footer website.
                </p>
              </div>
              <button
                type="button"
                onClick={addFooterColumn}
                className="ns-cms-btn-secondary !text-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kolom</span>
              </button>
            </div>

            <div className="space-y-5">
              {config.footer.columns.map((col, colIdx) => (
                <div
                  key={col.id}
                  className="p-4 rounded-2xl border border-[#dce5f4] bg-[#fafcff] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                      <div>
                        <label className="ns-cms-label !text-xs">
                          Judul Kolom (ID)
                        </label>
                        <input
                          type="text"
                          value={col.title.id}
                          onChange={(e) =>
                            updateFooterColumn(colIdx, (c) => ({
                              ...c,
                              title: { ...c.title, id: e.target.value },
                            }))
                          }
                          className="ns-cms-input !py-2 !text-xs"
                        />
                      </div>
                      <div>
                        <label className="ns-cms-label !text-xs">
                          Judul Kolom (EN)
                        </label>
                        <input
                          type="text"
                          value={col.title.en}
                          onChange={(e) =>
                            updateFooterColumn(colIdx, (c) => ({
                              ...c,
                              title: { ...c.title, en: e.target.value },
                            }))
                          }
                          className="ns-cms-input !py-2 !text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateFooterColumn(colIdx, (c) => ({
                            ...c,
                            links: [
                              ...c.links,
                              {
                                id: `fl-${Date.now()}`,
                                href: "/",
                                label: { en: "New Link", id: "Tautan Baru" },
                              },
                            ],
                          }))
                        }
                        className="ns-cms-btn-secondary !py-1.5 !px-3 !text-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tautan</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFooterColumn(colIdx)}
                        className="p-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white"
                        aria-label="Hapus kolom"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {col.links.map((lnk, lnkIdx) => (
                      <div
                        key={lnk.id}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-white p-2.5 rounded-xl border border-[#e6ebf5]"
                      >
                        <input
                          type="text"
                          value={lnk.label.id}
                          onChange={(e) =>
                            updateFooterColumn(colIdx, (c) => ({
                              ...c,
                              links: c.links.map((l, i) =>
                                i === lnkIdx
                                  ? {
                                      ...l,
                                      label: { ...l.label, id: e.target.value },
                                    }
                                  : l,
                              ),
                            }))
                          }
                          placeholder="Label ID"
                          className="sm:col-span-4 ns-cms-input !py-1.5 !text-xs"
                        />
                        <input
                          type="text"
                          value={lnk.label.en}
                          onChange={(e) =>
                            updateFooterColumn(colIdx, (c) => ({
                              ...c,
                              links: c.links.map((l, i) =>
                                i === lnkIdx
                                  ? {
                                      ...l,
                                      label: { ...l.label, en: e.target.value },
                                    }
                                  : l,
                              ),
                            }))
                          }
                          placeholder="Label EN"
                          className="sm:col-span-4 ns-cms-input !py-1.5 !text-xs"
                        />
                        <input
                          type="text"
                          value={lnk.href}
                          onChange={(e) =>
                            updateFooterColumn(colIdx, (c) => ({
                              ...c,
                              links: c.links.map((l, i) =>
                                i === lnkIdx
                                  ? { ...l, href: e.target.value }
                                  : l,
                              ),
                            }))
                          }
                          placeholder="/path"
                          className="sm:col-span-3 ns-cms-input !py-1.5 !text-xs font-mono"
                        />
                        <div className="sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              updateFooterColumn(colIdx, (c) => ({
                                ...c,
                                links: c.links.filter((_, i) => i !== lnkIdx),
                              }))
                            }
                            aria-label="Hapus tautan"
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="ns-cms-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0a1531]">
                Tautan Legal Bawah (Privacy, Terms, dll.)
              </h3>
              <button
                type="button"
                onClick={() =>
                  updateConfig((prev) => ({
                    ...prev,
                    footer: {
                      ...prev.footer,
                      legalLinks: [
                        ...prev.footer.legalLinks,
                        {
                          id: `leg-${Date.now()}`,
                          href: "/privacy",
                          label: { en: "Policy", id: "Kebijakan" },
                        },
                      ],
                    },
                  }))
                }
                className="ns-cms-btn-secondary !text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Tautan Legal</span>
              </button>
            </div>
            <div className="space-y-2">
              {config.footer.legalLinks.map((lnk, idx) => (
                <div
                  key={lnk.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#fafcff] border border-[#e6ebf5]"
                >
                  <input
                    type="text"
                    value={lnk.label.id}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        footer: {
                          ...prev.footer,
                          legalLinks: prev.footer.legalLinks.map((l, i) =>
                            i === idx
                              ? { ...l, label: { ...l.label, id: e.target.value } }
                              : l,
                          ),
                        },
                      }))
                    }
                    className="sm:col-span-4 ns-cms-input !py-1.5 !text-xs"
                    placeholder="Label ID"
                  />
                  <input
                    type="text"
                    value={lnk.label.en}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        footer: {
                          ...prev.footer,
                          legalLinks: prev.footer.legalLinks.map((l, i) =>
                            i === idx
                              ? { ...l, label: { ...l.label, en: e.target.value } }
                              : l,
                          ),
                        },
                      }))
                    }
                    className="sm:col-span-4 ns-cms-input !py-1.5 !text-xs"
                    placeholder="Label EN"
                  />
                  <input
                    type="text"
                    value={lnk.href}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        footer: {
                          ...prev.footer,
                          legalLinks: prev.footer.legalLinks.map((l, i) =>
                            i === idx ? { ...l, href: e.target.value } : l,
                          ),
                        },
                      }))
                    }
                    className="sm:col-span-3 ns-cms-input !py-1.5 !text-xs font-mono"
                    placeholder="/privacy"
                  />
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
                          ...prev,
                          footer: {
                            ...prev.footer,
                            legalLinks: prev.footer.legalLinks.filter(
                              (_, i) => i !== idx,
                            ),
                          },
                        }))
                      }
                      aria-label="Hapus tautan legal"
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 6: PER-PAGE SEO MANAGER */}
      {/* ==================================================================== */}
      {activeTab === "seo" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Page List Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="ns-cms-card p-4 space-y-3">
              <h2 className="text-sm font-bold text-[#0a1531] px-1">
                Pilih Halaman ({Object.keys(config.seoPages).length})
              </h2>
              <div className="space-y-1 max-h-[460px] overflow-y-auto pr-1">
                {Object.values(config.seoPages).map((page) => {
                  const selected = activeSeo.path === page.path;
                  return (
                    <button
                      key={page.path}
                      type="button"
                      onClick={() => setSelectedSeoPath(page.path)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between gap-2 ${
                        selected
                          ? "bg-[#eef4ff] text-[#1557f9] font-semibold border border-[#c8dcff]"
                          : "hover:bg-[#f6f9ff] text-[#0a1531] border border-transparent"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block text-xs truncate">
                          {page.label}
                        </span>
                        <span className="block text-[11px] font-mono text-[#6d7c96] truncate">
                          {page.path}
                        </span>
                      </div>
                      {page.noIndex && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold shrink-0">
                          noindex
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <form
                onSubmit={handleAddCustomSeoPage}
                className="pt-3 border-t border-[#eef2f8] space-y-2"
              >
                <p className="text-xs font-bold text-[#0a1531]">
                  Tambah Halaman SEO Kustom
                </p>
                <input
                  type="text"
                  value={newSeoPath}
                  onChange={(e) => setNewSeoPath(e.target.value)}
                  placeholder="/path-halaman"
                  className="ns-cms-input !py-2 !text-xs font-mono"
                />
                <input
                  type="text"
                  value={newSeoLabel}
                  onChange={(e) => setNewSeoLabel(e.target.value)}
                  placeholder="Nama halaman (mis. Promo)"
                  className="ns-cms-input !py-2 !text-xs"
                />
                <button
                  type="submit"
                  className="ns-cms-btn-secondary w-full !py-2 !text-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Halaman</span>
                </button>
              </form>
            </div>
          </div>

          {/* SEO Detail Editor Column */}
          <div className="lg:col-span-8 space-y-5">
            {/* Google SERP Preview */}
            <div className="ns-cms-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#505e76]">
                  Pratinjau Hasil Pencarian Google (SERP)
                </h3>
                <div className="inline-flex rounded-lg border border-[#dce5f4] p-0.5 bg-[#f6f9ff]">
                  {(["id", "en"] as Locale[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setSeoPreviewLang(l)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                        seoPreviewLang === l
                          ? "bg-[#1557f9] text-white"
                          : "text-[#505e76]"
                      }`}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#e6ebf5]">
                <p className="text-xs text-[#202124]">
                  newsystem.space
                  <span className="text-[#5f6368]">{activeSeo.path}</span>
                </p>
                <p className="text-lg text-[#1a0dab] font-medium leading-snug mt-0.5 truncate">
                  {activeSeo.title[seoPreviewLang] || "(Judul belum diisi)"}
                </p>
                <p className="text-xs text-[#4d5156] mt-1 line-clamp-2 leading-relaxed">
                  {activeSeo.description[seoPreviewLang] ||
                    "(Meta deskripsi belum diisi)"}
                </p>
              </div>
            </div>

            <div className="ns-cms-card p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#eef2f8] pb-3">
                <div>
                  <h2 className="text-base font-bold text-[#0a1531]">
                    SEO: {activeSeo.label}
                  </h2>
                  <p className="text-xs font-mono text-[#1557f9]">
                    {activeSeo.path}
                  </p>
                </div>
                {activeSeo.path !== "/" &&
                  !defaultConfig.seoPages[activeSeo.path] && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustomSeoPage(activeSeo.path)}
                      className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Hapus Halaman
                    </button>
                  )}
              </div>

              {/* Meta Title ID & EN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="ns-cms-label !mb-0">
                      Meta Title (Indonesia)
                    </label>
                    <span
                      className={`text-[11px] font-mono ${
                        activeSeo.title.id.length > 65
                          ? "text-amber-600 font-semibold"
                          : "text-[#6d7c96]"
                      }`}
                    >
                      {activeSeo.title.id.length}/60
                    </span>
                  </div>
                  <input
                    type="text"
                    value={activeSeo.title.id}
                    onChange={(e) =>
                      updateActiveSeo({
                        title: { ...activeSeo.title, id: e.target.value },
                      })
                    }
                    className="ns-cms-input"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="ns-cms-label !mb-0">
                      Meta Title (English)
                    </label>
                    <span
                      className={`text-[11px] font-mono ${
                        activeSeo.title.en.length > 65
                          ? "text-amber-600 font-semibold"
                          : "text-[#6d7c96]"
                      }`}
                    >
                      {activeSeo.title.en.length}/60
                    </span>
                  </div>
                  <input
                    type="text"
                    value={activeSeo.title.en}
                    onChange={(e) =>
                      updateActiveSeo({
                        title: { ...activeSeo.title, en: e.target.value },
                      })
                    }
                    className="ns-cms-input"
                  />
                </div>
              </div>

              {/* Meta Description ID & EN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="ns-cms-label !mb-0">
                      Meta Description (Indonesia)
                    </label>
                    <span
                      className={`text-[11px] font-mono ${
                        activeSeo.description.id.length > 165
                          ? "text-amber-600 font-semibold"
                          : "text-[#6d7c96]"
                      }`}
                    >
                      {activeSeo.description.id.length}/160
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={activeSeo.description.id}
                    onChange={(e) =>
                      updateActiveSeo({
                        description: {
                          ...activeSeo.description,
                          id: e.target.value,
                        },
                      })
                    }
                    className="ns-cms-input"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="ns-cms-label !mb-0">
                      Meta Description (English)
                    </label>
                    <span
                      className={`text-[11px] font-mono ${
                        activeSeo.description.en.length > 165
                          ? "text-amber-600 font-semibold"
                          : "text-[#6d7c96]"
                      }`}
                    >
                      {activeSeo.description.en.length}/160
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={activeSeo.description.en}
                    onChange={(e) =>
                      updateActiveSeo({
                        description: {
                          ...activeSeo.description,
                          en: e.target.value,
                        },
                      })
                    }
                    className="ns-cms-input"
                  />
                </div>
              </div>

              {/* Keywords ID & EN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="ns-cms-label">
                    Keywords (Indonesia, pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={activeSeo.keywords.id}
                    onChange={(e) =>
                      updateActiveSeo({
                        keywords: { ...activeSeo.keywords, id: e.target.value },
                      })
                    }
                    className="ns-cms-input"
                  />
                </div>
                <div>
                  <label className="ns-cms-label">
                    Keywords (English, comma-separated)
                  </label>
                  <input
                    type="text"
                    value={activeSeo.keywords.en}
                    onChange={(e) =>
                      updateActiveSeo({
                        keywords: { ...activeSeo.keywords, en: e.target.value },
                      })
                    }
                    className="ns-cms-input"
                  />
                </div>
              </div>

              {/* OG Image */}
              <ImageUploaderField
                id="seo-og-image"
                label="Gambar Share Sosial (OpenGraph / Twitter Card 1200×630)"
                value={activeSeo.ogImage || "/team/share.jpg"}
                onChange={(ogImage) => updateActiveSeo({ ogImage })}
                presets={[
                  { label: "Default Share Banner", url: "/team/share.jpg" },
                  { label: "Robot Utama", url: "/team/0.webp" },
                ]}
                uploadedMedia={uploadedMedia}
                onUploaded={(item) =>
                  setUploadedMedia((prev) => [item, ...prev])
                }
              />

              {/* Canonical & Robots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="ns-cms-label">
                    Canonical URL (opsional)
                  </label>
                  <input
                    type="text"
                    value={activeSeo.canonical || ""}
                    onChange={(e) =>
                      updateActiveSeo({ canonical: e.target.value })
                    }
                    placeholder={activeSeo.path}
                    className="ns-cms-input font-mono !text-xs"
                  />
                </div>
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f8fbff] border border-[#e2e8f2] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(activeSeo.noIndex)}
                    onChange={(e) =>
                      updateActiveSeo({ noIndex: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#1557f9]"
                  />
                  <span className="text-xs font-semibold text-[#0a1531]">
                    Sembunyikan dari mesin pencari (noindex)
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 7: BILINGUAL PAGE COPY */}
      {/* ==================================================================== */}
      {activeTab === "copy" && (
        <div className="ns-cms-card p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#eef2f8] pb-4">
            <div>
              <h2 className="text-lg font-bold text-[#0a1531]">
                Teks Konten Halaman (Bilingual ID / EN)
              </h2>
              <p className="text-xs text-[#505e76]">
                Edit judul beranda, tombol utama, langkah cara kerja, contoh
                percakapan, FAQ, dan pengantar tiap halaman dalam dua bahasa.
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-[#dce5f4] p-1 bg-[#f6f9ff] shrink-0">
              <button
                type="button"
                onClick={() => setCopyLang("id")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  copyLang === "id"
                    ? "bg-[#1557f9] text-white shadow-sm"
                    : "text-[#505e76]"
                }`}
              >
                Bahasa Indonesia (ID)
              </button>
              <button
                type="button"
                onClick={() => setCopyLang("en")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  copyLang === "en"
                    ? "bg-[#1557f9] text-white shadow-sm"
                    : "text-[#505e76]"
                }`}
              >
                English (EN)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(config.copy[copyLang]).map(([key, val]) => {
              const isLong = val.length > 75 || key.startsWith("answer") || key.startsWith("step");
              return (
                <div
                  key={`${copyLang}-${key}`}
                  className={isLong ? "md:col-span-2" : ""}
                >
                  <label className="ns-cms-label">
                    {PAGE_COPY_LABELS[key] || key}{" "}
                    <span className="text-[10px] font-mono text-[#1557f9] uppercase ml-1">
                      [{copyLang}]
                    </span>
                  </label>
                  {isLong ? (
                    <textarea
                      rows={3}
                      value={val}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          copy: {
                            ...prev.copy,
                            [copyLang]: {
                              ...prev.copy[copyLang],
                              [key]: e.target.value,
                            },
                          },
                        }))
                      }
                      className="ns-cms-input"
                    />
                  ) : (
                    <input
                      type="text"
                      value={val}
                      onChange={(e) =>
                        updateConfig((prev) => ({
                          ...prev,
                          copy: {
                            ...prev.copy,
                            [copyLang]: {
                              ...prev.copy[copyLang],
                              [key]: e.target.value,
                            },
                          },
                        }))
                      }
                      className="ns-cms-input"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sticky Save Bar when unsaved changes exist */}
      {dirty && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,680px)] rounded-2xl bg-[#0a1531] text-white px-5 py-3.5 shadow-2xl border border-white/10 flex items-center justify-between gap-4">
          <div className="text-xs sm:text-sm">
            <strong className="block">Ada perubahan belum disimpan</strong>
            <span className="text-slate-300 text-xs">
              Simpan sekarang agar langsung tampil di website publik.
            </span>
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="ns-cms-btn-primary shrink-0 !text-xs"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan…</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Simpan Semua</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
