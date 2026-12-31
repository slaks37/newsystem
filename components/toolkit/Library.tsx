"use client";
import { LinkPending } from "@/components/toolkit/FilterControls";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  Bookmark,
  Check,
  Copy,
  ArrowRight,
  Inbox,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import type { Agent } from "@/lib/data/agents";
import type { Locale } from "@/lib/i18n/locale";
import { roles } from "@/lib/data/roles";
import { trackAppEvent } from "@/lib/analytics/client-track";
import { getCategoryLabel, getOpcDivisionLabel } from "@/lib/data/prompt-core";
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

export function Save({
  slug,
  name,
  locale = "id",
}: {
  slug: string;
  name: string;
  locale?: Locale;
}) {
  const saved = useSaved().includes(slug);
  const isId = locale === "id";
  return (
    <button
      type="button"
      className="ns-save"
      aria-label={
        isId
          ? (saved ? "Hapus dari tersimpan: " : "Simpan ") + name
          : (saved ? "Remove from saved: " : "Save ") + name
      }
      aria-pressed={saved}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          const next = readSaved().filter((s) => s !== slug);
          if (!saved) next.push(slug);
          localStorage.setItem(SAVED_KEY, JSON.stringify(next));
          window.dispatchEvent(new Event(SAVED_KEY));
        } catch {
          alert(
            isId
              ? "Izinkan penyimpanan browser untuk menyimpan agen."
              : "Allow storage in this browser to save agents.",
          );
        }
      }}
    >
      <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function Portrait({
  agent,
}: {
  agent: Pick<Agent, "category" | "slug" | "opc">;
}) {
  const idx = roles.indexOf(agent.category);
  const alternate = agent.slug.startsWith("job-") || agent.opc !== undefined;
  const i = alternate
    ? ([...agent.slug].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 6) + 1
    : idx >= 0
      ? idx + 1
      : 1;
  return (
    <div className={"ns-art art" + i}>
      <Image
        unoptimized
        src={"/team/" + (((i - 1) % 6) + 1) + ".webp"}
        alt=""
        loading="lazy"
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
  locale = "id",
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
      className={compact ? "wk-copy" : "ns-btn"}
      aria-live="polite"
      title={label}
      onClick={async (e) => {
        e.preventDefault();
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
          window.prompt(
            locale === "id" ? "Salin teks ini" : "Copy this text",
            text,
          );
          set(locale === "id" ? "Salin manual" : "Select & copy");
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

export type CardInfo = Pick<
  Agent,
  "slug" | "name" | "summary" | "category" | "opc"
> & { text: string };
export function AgentCard({ a, locale }: { a: CardInfo; locale: Locale }) {
  const id = locale === "id";
  const href =
    a.slug === "custom-role"
      ? "/jobs/custom"
      : a.slug.startsWith("job-")
        ? "/jobs/" + a.slug.slice(4)
        : "/ai-agents-toolkit/" + a.slug;
  const group = a.opc
    ? getOpcDivisionLabel(a.opc.division, locale)
    : getCategoryLabel(a.category, locale);
  return (
    <article className="ns-card wk-card">
      <div className="wk-card-top">
        <Portrait agent={a} />
        <span>
          {group}
          {a.opc?.track ? " · " + a.opc.track : ""}
        </span>
        <Save name={a.name} slug={a.slug} locale={locale} />
      </div>
      <h3>
        <Link prefetch={false} href={href}>
          {a.name}
          <LinkPending />
        </Link>
      </h3>
      <p>{a.summary}</p>
      <div className="wk-card-base">
        <span>
          {id ? "Buka agen" : "Open agent"} <ArrowRight size={15} />
        </span>
        <CopyButton
          compact
          slug={a.slug}
          locale={locale}
          text={a.text}
          label={id ? "Salin prompt" : "Copy prompt"}
          copiedLabel={id ? "Tersalin" : "Copied!"}
        />
      </div>
    </article>
  );
}
export function Library({
  items,
  locale,
}: {
  items: CardInfo[];
  locale: Locale;
}) {
  return (
    <div className="wk-grid">
      {items.map((a) => (
        <AgentCard a={a} key={a.slug} locale={locale} />
      ))}
    </div>
  );
}
export function Saved({ locale }: { locale: Locale }) {
  const saved = useSaved(),
    id = locale === "id";
  const [page, setPage] = useState(1);
  const ids = [...new Set(saved)].reverse();
  const last = Math.ceil(ids.length / 12),
    current = Math.max(1, Math.min(page, last));
  const batch = ids.slice((current - 1) * 12, current * 12).join(",");
  const [data, load] = useState<{
    key: string;
    items: CardInfo[];
    error?: boolean;
  }>();
  const key = locale + batch;
  useEffect(() => {
    if (!batch) return;
    const controller = new AbortController();
    fetch(
      "/api/agent-cards?ids=" + encodeURIComponent(batch) + "&locale=" + locale,
      { signal: controller.signal },
    )
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((items) => load({ key, items }))
      .catch(() => {
        if (!controller.signal.aborted) load({ key, items: [], error: true });
      });
    return () => controller.abort();
  }, [batch, locale, key]);
  if (batch && data?.key !== key)
    return <p role="status">{id ? "Memuat agen…" : "Loading agents…"}</p>;
  const cards = batch ? data?.items : [];
  return (
    <>
      {cards?.length ? (
        <Library items={cards} locale={locale} />
      ) : (
        <div className="ns-empty wk-empty">
          <Inbox />
          <h2>
            {batch
              ? id
                ? "Agen belum tersedia"
                : "Agents unavailable"
              : id
                ? "Belum ada agen tersimpan"
                : "No saved agents yet"}
          </h2>
          <p>
            {batch
              ? id
                ? "Muat ulang atau coba halaman lain."
                : "Reload or try another page."
              : id
                ? "Gunakan ikon penanda di kartu agen agar mudah menemukannya lagi."
                : "Use the bookmark on an agent card to keep it here."}
          </p>
          <Link href="/ai-agents-toolkit" className="ns-btn">
            {id ? "Jelajahi agen" : "Explore AI agents"}
            <ArrowRight size={17} />
            <LinkPending />
          </Link>
        </div>
      )}
      {last > 1 && (
        <div className="wk-pager">
          <button
            disabled={current <= 1}
            aria-label={id ? "Sebelumnya" : "Previous"}
            onClick={() => setPage(current - 1)}
          >
            <ChevronLeft />
          </button>
          {current} / {last}
          <button
            disabled={current === last}
            aria-label={id ? "Berikutnya" : "Next"}
            onClick={() => setPage(current + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
