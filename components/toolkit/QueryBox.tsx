"use client";

import { useState } from "react";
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

  async function submit(value: string) {
    if (!value.trim() || busy) return;
    set(value);
    wait(true);
    fail(false);
    show(undefined);
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: value, ai: useAI }),
      });
      if (!res.ok) throw Error();
      show(await res.json());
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
            aria-label={isId ? "Pertanyaan pencarian katalog" : "Catalog question"}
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
          <p role="status">
            {results.total} {isId ? "hasil" : "results"} ·{" "}
            {results.usedAI
              ? isId
                ? "SQL berbantuan AI"
                : "AI-assisted SQL"
              : isId
                ? "SQL berbasis aturan"
                : "Rule-based SQL"}
            {results.total > 40
              ? isId
                ? " · Menampilkan 40 hasil pertama"
                : " · Showing the first 40"
              : ""}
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
        </>
      )}
    </div>
  );
}
