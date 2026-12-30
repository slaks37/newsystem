"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  Download,
  FileCode2,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import type { Agent } from "@/lib/data/agents";
import { roles } from "@/lib/data/roles";
import {
  CATEGORY_META,
  buildReadyPrompt,
  getAudienceSuggestions,
  getCategoryDesc,
  getCategoryLabel,
  getDefaultAudience,
  type OutputFormatStyle,
} from "@/lib/data/prompt-library";
import { ContextChoice } from "./Memory";
import { trackAppEvent } from "@/lib/analytics/client-track";
import type { Locale } from "@/lib/i18n/locale";

const SAVED_KEY = "ns:agents";

function readSaved(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
    return Array.isArray(value)
      ? value.filter((v): v is string => typeof v === "string")
      : [];
  } catch {
    return [];
  }
}

function useSaved() {
  const [list, set] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => set(readSaved());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(SAVED_KEY, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(SAVED_KEY, sync);
    };
  }, []);
  return list;
}

export function Save({ slug, name }: { slug: string; name: string }) {
  const saved = useSaved().includes(slug);
  return (
    <button
      type="button"
      className="ns-save"
      aria-label={(saved ? "Remove from saved: " : "Save ") + name}
      aria-pressed={saved}
      onClick={() => {
        try {
          const next = readSaved().filter((s) => s !== slug);
          if (!saved) next.push(slug);
          localStorage.setItem(SAVED_KEY, JSON.stringify(next));
          window.dispatchEvent(new Event(SAVED_KEY));
        } catch {
          alert("Allow storage in this browser to save agents.");
        }
      }}
    >
      <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function Portrait({ agent }: { agent: Agent }) {
  const i = roles.indexOf(agent.category) + 1;
  return (
    <div className={"ns-art art" + i}>
      <Image
        unoptimized
        src={"/team/" + (((i - 1) % 6) + 1) + ".webp"}
        alt=""
        width={512}
        height={512}
      />
    </div>
  );
}

export function CopyButton({
  text,
  label = "Copy prompt",
  copiedLabel = "Copied!",
  slug,
  locale,
  compact = false,
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  slug?: string;
  locale?: Locale;
  compact?: boolean;
}) {
  const [status, set] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className={compact ? "ns-pcard-copy" : "ns-btn"}
      aria-live="polite"
      onClick={async (e) => {
        e.stopPropagation();
        try {
          await navigator.clipboard.writeText(text);
          set(copiedLabel);
          trackAppEvent({
            eventType: "prompt_copy",
            targetSlug: slug,
            locale,
          });
        } catch {
          set("Select & copy manually");
        }
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => set(""), 2200);
      }}
    >
      {status === copiedLabel ? (
        <Check size={compact ? 14 : 17} />
      ) : (
        <Copy size={compact ? 14 : 17} />
      )}
      <span>{status || label}</span>
    </button>
  );
}

function PromptCard({
  agent: a,
  locale = "en",
}: {
  agent: Agent;
  locale?: Locale;
}) {
  const isId = locale === "id";
  const accent = CATEGORY_META[a.category]?.accent || "#1557f9";
  const quickPrompt = buildReadyPrompt(
    a,
    {
      language: isId ? "Bahasa Indonesia" : "Match my language",
    },
    locale,
  );

  return (
    <article className="ns-card ns-pcard">
      <div className="ns-pcard-top">
        <div className="ns-pcard-badges">
          <span
            className="ns-pcard-cat"
            style={{
              color: accent,
              backgroundColor: `${accent}14`,
              borderColor: `${accent}30`,
            }}
          >
            {getCategoryLabel(a.category, locale)}
          </span>
          {a.opc && (
            <span className="ns-pcard-opc">
              OPC{a.opc.track ? ` ${a.opc.track}` : ""}
            </span>
          )}
        </div>
        <Save slug={a.slug} name={a.name} />
      </div>

      <Link
        prefetch={false}
        href={"/ai-agents-toolkit/" + a.slug}
        className="ns-pcard-body"
      >
        <h3>
          <span>{a.name}</span>
          <ArrowUpRight size={18} />
        </h3>
        <p>{a.summary}</p>
        <div className="ns-pcard-tags">
          {a.paths.map((p) => (
            <span key={p.focus}>{p.focus}</span>
          ))}
        </div>
      </Link>

      <div className="ns-pcard-foot">
        <Link
          prefetch={false}
          href={"/ai-agents-toolkit/" + a.slug}
          className="ns-pcard-open"
        >
          <Sparkles size={14} />
          <span>{isId ? "Isi Konteks & Pakai" : "Customize & Copy"}</span>
        </Link>
        <CopyButton
          compact
          text={quickPrompt}
          slug={a.slug}
          locale={locale}
          label={isId ? "Copy Cepat" : "Quick Copy"}
          copiedLabel={isId ? "Tersalin!" : "Copied!"}
        />
      </div>
    </article>
  );
}

const keywords: Record<string, string> = {
  "recruitment-planner": "rekrutmen perekrutan lowongan kerja",
  "structured-interview-designer": "wawancara kandidat",
  "warehouse-reconciliation": "stok opname stock opname gudang persediaan",
  "employee-onboarding": "karyawan baru orientasi",
  "attendance-reconciliation": "absensi kehadiran lembur",
  "payroll-review": "gaji penggajian",
  "training-needs-analyst": "pelatihan",
  "shift-handover": "serah terima pergantian sif",
  "purchase-request-planner": "pengadaan pembelian",
  "dispatch-coordinator": "pengiriman logistik",
  "goods-receiving": "penerimaan barang gudang",
  "operations-sop-writer": "prosedur standar",
};

export function Library({
  items = [],
  mode,
  locale = "en",
}: {
  items?: Agent[];
  mode: "agents" | "featured" | "saved";
  locale?: Locale;
}) {
  const isId = locale === "id";
  const [term, setTerm] = useState("");
  const [category, choose] = useState("All");

  useEffect(() => {
    if (mode !== "agents") return;
    function readFilter() {
      const requested = new URLSearchParams(window.location.search).get(
        "category",
      );
      choose(roles.find((r) => r === requested) || "All");
    }
    readFilter();
    window.addEventListener("popstate", readFilter);
    return () => window.removeEventListener("popstate", readFilter);
  }, [mode]);

  function selectCategory(r: string) {
    choose(r);
    const url = new URL(window.location.href);
    if (r === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", r);
    window.history.replaceState(null, "", url);
  }

  const saved = useSaved();
  const normalizedTerm = term.trim().toLowerCase();

  const filtered = items.filter((a) => {
    const inCategory = category === "All" || category === a.category;
    const searchable = [
      a.name,
      a.summary,
      a.category,
      getCategoryLabel(a.category, "id"),
      getCategoryLabel(a.category, "en"),
      a.opc ? "OPC " + a.opc.division : "",
      a.category === "Operations"
        ? "operasional"
        : a.category === "HR"
          ? "human resources hrd personalia sdm"
          : "",
      keywords[a.slug] || "",
      ...a.paths.map((p) => p.focus),
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = !normalizedTerm || searchable.includes(normalizedTerm);
    const matchesMode = mode !== "saved" || saved.includes(a.slug);
    return inCategory && matchesSearch && matchesMode;
  });

  const categoryCounts = new Map<string, number>();
  for (const item of items) {
    categoryCounts.set(
      item.category,
      (categoryCounts.get(item.category) || 0) + 1,
    );
  }

  const groupedByCategory =
    mode === "agents" && category === "All" && !normalizedTerm
      ? roles
          .map((role) => ({
            role,
            agents: filtered.filter((a) => a.category === role),
          }))
          .filter((g) => g.agents.length > 0)
      : null;

  return (
    <>
      {mode === "agents" && (
        <div className="ns-filter ns-plib-filter">
          <label>
            <Search size={19} />
            <input
              type="search"
              placeholder={
                isId
                  ? "Cari prompt berdasarkan tugas, divisi, atau tujuan (mis. HR, SOP, marketing, sales)…"
                  : "Search prompts by task, role, or goal (e.g. HR, SOP, marketing, sales)…"
              }
              aria-label={isId ? "Cari prompt" : "Search prompts"}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </label>
          <div className="ns-plib-cats">
            <button
              type="button"
              aria-pressed={category === "All"}
              onClick={() => selectCategory("All")}
            >
              {isId ? "Semua" : "All"} ({items.length})
            </button>
            {roles.map((r) => {
              const cnt = categoryCounts.get(r) || 0;
              if (!cnt) return null;
              return (
                <button
                  type="button"
                  key={r}
                  aria-pressed={category === r}
                  onClick={() => selectCategory(r)}
                >
                  {getCategoryLabel(r, locale)} ({cnt})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="ns-empty" role="status">
          {mode === "saved" ? (
            <>
              <p>
                {isId
                  ? "Simpan prompt favorit Anda agar mudah diakses kembali di browser ini."
                  : "Bookmark a prompt to keep it here on this browser."}
              </p>
              <Link
                prefetch={false}
                href="/ai-agents-toolkit"
                className="ns-btn"
              >
                {isId ? "Jelajahi Prompt Library" : "Explore AI agents"}{" "}
                <ArrowRight size={18} />
              </Link>
            </>
          ) : (
            <>
              <p>
                {isId
                  ? "Tidak ada prompt yang cocok. Coba kata kunci atau kategori lain."
                  : "No matches. Try a different task or category."}
              </p>
              <button
                type="button"
                className="ns-btn"
                onClick={() => {
                  setTerm("");
                  selectCategory("All");
                }}
              >
                {isId ? "Hapus filter" : "Clear filters"} <X size={16} />
              </button>
            </>
          )}
        </div>
      ) : groupedByCategory ? (
        <div className="ns-plib-groups" id="agents">
          {groupedByCategory.map(({ role, agents: groupAgents }) => {
            const accent = CATEGORY_META[role]?.accent || "#1557f9";
            return (
              <section
                key={role}
                id={`cat-${role.toLowerCase()}`}
                className="ns-plib-group"
              >
                <div className="ns-plib-group-head">
                  <div>
                    <div className="ns-plib-group-title">
                      <span
                        className="ns-plib-dot"
                        style={{ backgroundColor: accent }}
                      />
                      <h2>{getCategoryLabel(role, locale)}</h2>
                      <span className="ns-plib-count">
                        {groupAgents.length}{" "}
                        {isId ? "prompt" : "prompts"}
                      </span>
                    </div>
                    <p>{getCategoryDesc(role, locale)}</p>
                  </div>
                  <button
                    type="button"
                    className="ns-link"
                    onClick={() => selectCategory(role)}
                  >
                    {isId ? "Filter kategori ini" : "Filter this category"}{" "}
                    <ArrowRight size={15} />
                  </button>
                </div>

                <div className="ns-grid ns-pgrid">
                  {groupAgents.map((a) => (
                    <PromptCard key={a.slug} agent={a} locale={locale} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="ns-grid ns-pgrid">
          {filtered.map((a) => (
            <PromptCard key={a.slug} agent={a} locale={locale} />
          ))}
        </div>
      )}
    </>
  );
}

/**
 * Interactive Prompt Library Customizer (replaces multi-turn chat interview).
 * Lets visitors fill in their specific context, pick their priority focus and output format,
 * and immediately copy/download the live-generated Markdown prompt into ChatGPT, Claude, Gemini, or Perplexity.
 */
export function Editor({
  agent: a,
  ai = false,
  locale = "en",
}: {
  agent: Agent;
  ai?: boolean;
  locale?: Locale;
}) {
  const isId = locale === "id";
  const [roleOverride, setRoleOverride] = useState("");
  const [brief, setBrief] = useState("");
  const [focusIndex, setFocusIndex] = useState<0 | 1>(0);
  const [focusDetail, setFocusDetail] = useState("");
  const [outputStyle, setOutputStyle] = useState<OutputFormatStyle>("detailed");
  const [audience, setAudience] = useState("");
  const [language, setLanguage] = useState(
    isId ? "Bahasa Indonesia" : "Match my language",
  );
  const [business, setBusiness] = useState("");

  // Optional AI preview (only when admin enables AI provider)
  const [previewResult, setPreviewResult] = useState<{
    forText: string;
    preview: string;
    error?: boolean;
  }>();
  const [busy, setBusy] = useState(false);

  const selectedPath = a.paths[focusIndex] ?? a.paths[0];
  const defaultAudience = getDefaultAudience(a.category, locale);
  const audienceSuggestions = getAudienceSuggestions(a.category, locale);

  const promptText = buildReadyPrompt(
    a,
    {
      roleOverride,
      brief,
      focusIndex,
      focusDetail,
      outputStyle,
      audience,
      language,
      businessContext: business,
    },
    locale,
  );

  const preview =
    previewResult?.forText === promptText ? previewResult.preview : "";

  useEffect(() => {
    trackAppEvent({
      eventType: "prompt_open",
      targetSlug: a.slug,
      locale,
    });
  }, [a.slug, locale]);

  async function generatePreview() {
    setBusy(true);
    try {
      const history = [
        { question: a.opening, answer: brief.trim() || a.example },
        { question: "Focus", answer: selectedPath.focus },
        ...(focusDetail.trim()
          ? [{ question: selectedPath.question, answer: focusDetail.trim() }]
          : []),
      ];
      const res = await fetch("/api/overview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: a.slug, history, language, business }),
      });
      if (!res.ok) throw Error();
      const data = await res.json();
      if (!data.preview) throw Error();
      setPreviewResult({ forText: promptText, preview: data.preview });
    } catch {
      setPreviewResult({ forText: promptText, preview: "", error: true });
    } finally {
      setBusy(false);
    }
  }

  const wordCount = promptText.trim().split(/\s+/).length;

  return (
    <section
      className="ns-prompt-studio"
      aria-label={isId ? "Kustomisasi Prompt" : "Prompt customizer"}
    >
      {/* STEP 1: Role · Context · Task · Format · Audience */}
      <div className="ns-ps-form">
        <div className="ns-ps-head">
          <div>
            <span className="ns-ps-step">
              Role · Context · Task · Format · Audience
            </span>
            <h2>
              {isId
                ? "Isi konteks Anda, lalu copy ke AI"
                : "Fill in your details, then copy to AI"}
            </h2>
          </div>
          {(roleOverride || brief || focusDetail || audience) && (
            <button
              type="button"
              className="ns-link"
              onClick={() => {
                setRoleOverride("");
                setBrief("");
                setFocusDetail("");
                setAudience("");
                setPreviewResult(undefined);
              }}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          )}
        </div>

        {a.opc && (
          <ContextChoice onChange={setBusiness} included={Boolean(business)} />
        )}

        {/* 1. ROLE */}
        <div className="ns-ps-field">
          <label htmlFor="prompt-role">
            1. Role{" "}
            <span className="font-normal text-[#505e76]">
              ({isId ? "Peran AI — opsional untuk diubah" : "AI Role — optional override"})
            </span>
          </label>
          <input
            id="prompt-role"
            type="text"
            maxLength={400}
            value={roleOverride}
            onChange={(e) => setRoleOverride(e.target.value)}
            placeholder={
              isId
                ? `Default: Senior ${a.name} (${getCategoryLabel(a.category, locale)})`
                : `Default: Senior ${a.name} (${getCategoryLabel(a.category, locale)})`
            }
          />
        </div>

        {/* 2. CONTEXT */}
        <div className="ns-ps-field">
          <div className="ns-ps-label-row">
            <label htmlFor="prompt-brief">
              2. Context — {a.opening}
            </label>
            <button
              type="button"
              className="ns-link"
              onClick={() => setBrief(brief === a.example ? "" : a.example)}
            >
              {brief === a.example
                ? isId
                  ? "Kosongkan contoh"
                  : "Clear example"
                : isId
                  ? "Isi contoh cepat"
                  : "Use example brief"}
            </button>
          </div>
          <textarea
            id="prompt-brief"
            rows={4}
            maxLength={10000}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder={
              isId
                ? `Ceritakan situasi & data Anda… (Contoh: ${a.example})`
                : `Describe your situation & data… (Example: ${a.example})`
            }
          />
          <p className="ns-ps-hint">
            {isId
              ? "Opsional: boleh langsung klik Copy Prompt jika ingin mengisi langsung di AI. Jangan masukkan password/rahasia."
              : "Optional: copy right away or fill this in to embed directly into your prompt. Leave out secrets."}
          </p>
        </div>

        {/* 3. TASK */}
        <fieldset className="ns-ps-field">
          <legend>
            3. Task — {isId ? "Pilih fokus tugas utama" : "Choose primary task focus"}
          </legend>
          <div className="ns-ps-pills">
            {a.paths.map((p, idx) => (
              <button
                key={p.focus}
                type="button"
                aria-pressed={focusIndex === idx}
                className={focusIndex === idx ? "is-active" : undefined}
                onClick={() => setFocusIndex(idx as 0 | 1)}
              >
                {p.focus}
              </button>
            ))}
          </div>
          <label htmlFor="prompt-focus-detail" className="mt-2">
            {selectedPath.question}
          </label>
          <input
            id="prompt-focus-detail"
            type="text"
            maxLength={1000}
            value={focusDetail}
            onChange={(e) => setFocusDetail(e.target.value)}
            placeholder={
              isId
                ? "Tambahkan detail target, batasan, atau deadline (opsional)…"
                : "Add specific targets, constraints, or deadlines (optional)…"
            }
          />
        </fieldset>

        {/* 4. FORMAT */}
        <div className="ns-ps-row-two">
          <fieldset className="ns-ps-field">
            <legend>
              4. Format — {isId ? "Gaya output" : "Output format"}
            </legend>
            <div className="ns-ps-pills">
              {(
                [
                  ["concise", isId ? "Ringkas" : "Concise"],
                  ["detailed", isId ? "Lengkap" : "Detailed"],
                  ["checklist", isId ? "Checklist" : "Checklist"],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={outputStyle === val}
                  className={outputStyle === val ? "is-active" : undefined}
                  onClick={() => setOutputStyle(val)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="ns-ps-field">
            <label htmlFor="prompt-lang">
              {isId ? "Bahasa jawaban AI" : "AI response language"}
            </label>
            <select
              id="prompt-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {[
                "Match my language",
                "Bahasa Indonesia",
                "English",
                "Español",
                "Français",
                "日本語",
                "中文",
              ].map((l) => (
                <option key={l} value={l}>
                  {l === "Match my language" && isId
                    ? "Ikuti bahasa konteks saya"
                    : l}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 5. AUDIENCE */}
        <div className="ns-ps-field">
          <label htmlFor="prompt-audience">
            5. Audience —{" "}
            {isId ? "Siapa target pembaca/penerima hasil?" : "Who is the target audience?"}
          </label>
          <input
            id="prompt-audience"
            type="text"
            maxLength={300}
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder={defaultAudience}
          />
          {audienceSuggestions.length > 0 && (
            <div className="ns-ps-pills">
              {audienceSuggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={audience === item}
                  className={audience === item ? "is-active" : undefined}
                  onClick={() => setAudience(audience === item ? "" : item)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* STEP 2: Ready-to-Copy Prompt Card */}
      <div className="ns-ps-output-card">
        <div className="ns-ps-filebar">
          <div className="ns-ps-filename">
            <FileCode2 size={16} />
            <code>{a.slug}.md</code>
            <span>{getCategoryLabel(a.category, locale)}</span>
          </div>
          <span className="ns-ps-meta">
            {wordCount} {isId ? "kata · Siap Copy" : "words · Ready to paste"}
          </span>
        </div>

        <div className="ns-ps-actions">
          <CopyButton
            text={promptText}
            slug={a.slug}
            locale={locale}
            label={isId ? "Copy Prompt ke Clipboard" : "Copy Prompt"}
            copiedLabel={isId ? "Prompt Tersalin!" : "Copied!"}
          />
          <a
            className="ns-btn ns-secondary"
            download={a.slug + ".md"}
            href={
              "data:text/markdown;charset=utf-8," +
              encodeURIComponent(promptText)
            }
            onClick={() =>
              trackAppEvent({
                eventType: "prompt_download",
                targetSlug: a.slug,
                locale,
              })
            }
          >
            <Download size={17} />
            <span>Download .md</span>
          </a>
        </div>

        <div className="ns-apps ns-ps-apps">
          <span className="ns-ps-apps-label">
            {isId ? "Lalu paste ke:" : "Then paste into:"}
          </span>
          {[
            ["ChatGPT", "https://chatgpt.com/"],
            ["Claude", "https://claude.ai/"],
            ["Gemini", "https://gemini.google.com/"],
            ["Perplexity", "https://www.perplexity.ai/"],
          ].map(([name, url]) => (
            <a
              key={name}
              href={url}
              rel="noreferrer"
              target="_blank"
              onClick={() =>
                trackAppEvent({
                  eventType: "ai_launch",
                  targetSlug: `${a.slug}:${name.toLowerCase()}`,
                  locale,
                })
              }
            >
              {name} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <pre className="ns-output ns-ps-code">{promptText}</pre>

        {ai && (
          <div className="ns-ps-ai-preview">
            <button
              type="button"
              className="ns-link"
              disabled={busy}
              onClick={generatePreview}
            >
              <Sparkles size={15} />
              {busy
                ? isId
                  ? "Menyiapkan pratinjau AI…"
                  : "Preparing AI preview…"
                : preview
                  ? isId
                    ? "Segarkan pratinjau AI"
                    : "Refresh AI preview"
                  : isId
                    ? "Lihat pratinjau AI cepat"
                    : "Generate AI preview"}
            </button>
            {preview && (
              <p className="ns-output" role="status">
                {preview}
              </p>
            )}
            {previewResult?.forText === promptText && previewResult.error && (
              <p role="alert">
                {isId
                  ? "Pratinjau AI sedang tidak tersedia. Prompt Markdown Anda tetap siap disalin."
                  : "Preview unavailable right now. Your Markdown prompt is ready to copy."}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
