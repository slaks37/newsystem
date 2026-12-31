"use client";

import { useState, useRef } from "react";
import type { runSearch } from "@/lib/cms/search";
import { ArrowUpRight, Search } from "lucide-react";
import type { Locale } from "@/lib/i18n/locale";

type Results = Awaited<ReturnType<typeof runSearch>> & { usedAI: boolean };

export function QueryBox({
  admin = false,
  ai,
  locale = "id",
}: {
  admin?: boolean;
  ai: boolean;
  locale?: Locale;
}) {
  const isId = locale === "id";
  const [q, set] = useState("");
  const [useAI, toggle] = useState(false);
  const [busy, wait] = useState(false);
  const [error, fail] = useState(false);
  const [results, show] = useState<Results>();

  const source = useRef("");
  const top = useRef<HTMLParagraphElement>(null);
  async function submit(value: string, page?: number) {
    if (!value.trim() || busy) return;
    if (!page) {
      set(value);
      source.current = value;
    }
    wait(true);
    fail(false);
    if (!page) show(undefined);
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: value,
          locale,
          ai: page ? false : useAI,
          page,
          previous: page ? results?.plan : undefined,
        }),
      });
      if (!res.ok) throw Error();
      const data = await res.json();
      show(page ? { ...data, usedAI: results?.usedAI } : data);
      if (page)
        requestAnimationFrame(() =>
          top.current?.scrollIntoView({ block: "start" }),
        );
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }

  const shortcuts = isId
    ? [
        "Berapa agen HR?",
        "Skill OPC jalur B",
        "Profesi admin gudang",
        "Artikel tentang AI",
      ]
    : [
        "How many HR agents?",
        "OPC track B skills",
        "Warehouse admin jobs",
        "Articles about AI",
      ];

  return (
    <div className="ns-query">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(q);
        }}
      >
        <div>
          <input
            aria-label={
              isId ? "Pertanyaan pencarian katalog" : "Catalog question"
            }
            value={q}
            onChange={(e) => set(e.target.value)}
            placeholder={
              isId
                ? "Cari agen untuk stok gudang, HR, marketing…"
                : "Search agents for warehouse stock, HR, marketing…"
            }
            maxLength={250}
            required
          />
          <button className="ns-btn" disabled={busy}>
            <Search size={17} />
            {busy ? "…" : isId ? "Cari" : "Search"}
          </button>
        </div>
        {ai && (
          <label>
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => toggle(e.target.checked)}
            />{" "}
            {isId
              ? "Gunakan bantuan AI untuk menerjemahkan pertanyaan ke query pencarian"
              : "Send this question to the configured AI provider for interpretation"}
          </label>
        )}
      </form>
      <div className="ns-shortcuts">
        {shortcuts.map((t) => (
          <button
            type="button"
            disabled={busy}
            key={t}
            onClick={() => submit(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert">
          {isId
            ? "Pencarian sedang tidak tersedia. Coba pertanyaan lebih singkat tanpa data sensitif."
            : "Search unavailable. Try a shorter question without sensitive data."}
        </p>
      )}
      {results && (
        <>
          <p ref={top} role="status">
            {results.total} {isId ? "hasil" : "results"} ·{" "}
            {results.usedAI
              ? isId
                ? "SQL berbantuan AI"
                : "AI-assisted SQL"
              : isId
                ? "SQL berbasis aturan"
                : "Rule-based SQL"}
            {results.total > 12 &&
              " · " +
                ((results.page - 1) * 12 + 1) +
                "–" +
                Math.min(results.page * 12, results.total)}
          </p>
          <details open={admin}>
            <summary>Text to SQL</summary>
            <pre>
              {results.query +
                "\n\nParameters\n" +
                JSON.stringify(results.params)}
            </pre>
          </details>
          {results.hits.map((i) => (
            <a href={i.url} key={i.url}>
              <span>
                <small>
                  {i.kind} · {i.category}
                </small>
                {i.title}
              </span>
              <ArrowUpRight size={17} />
            </a>
          ))}
          {results.total > 12 && (
            <div className="wk-pager">
              <button
                type="button"
                aria-label={isId ? "Sebelumnya" : "Previous"}
                disabled={busy || results.page <= 1}
                onClick={() => submit(source.current, results.page - 1)}
              >
                ←
              </button>
              {results.page} / {Math.ceil(results.total / 12)}
              <button
                type="button"
                aria-label={isId ? "Berikutnya" : "Next"}
                disabled={busy || results.page * 12 >= results.total}
                onClick={() => submit(source.current, results.page + 1)}
              >
                →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
