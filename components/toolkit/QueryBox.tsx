"use client";
import { useState } from "react";
import type { runSearch } from "@/lib/cms/search";
import { ArrowUpRight, Search } from "lucide-react";
type Results = Awaited<ReturnType<typeof runSearch>> & { usedAI: boolean };
export function QueryBox({
  admin = false,
  ai,
}: {
  admin?: boolean;
  ai: boolean;
}) {
  const [q, set] = useState(""),
    [useAI, toggle] = useState(false),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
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
            aria-label="Catalog question"
            value={q}
            onChange={(e) => set(e.target.value)}
            placeholder="Cari agen untuk stok gudang…"
            maxLength={250}
            required
          />
          <button className="ns-btn" disabled={busy}>
            <Search size={17} />
            {busy ? "…" : "Search"}
          </button>
        </div>
        {ai && (
          <label>
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => toggle(e.target.checked)}
            />{" "}
            Send this question to the configured AI provider for interpretation
          </label>
        )}
      </form>
      <div className="ns-shortcuts">
        {[
          "Berapa agen HR?",
          "Skill OPC track B",
          "Profesi admin gudang",
          "Artikel tentang AI",
        ].map((t) => (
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
          Search unavailable. Try a shorter question without sensitive data.
        </p>
      )}
      {results && (
        <>
          <p role="status">
            {results.total} results ·{" "}
            {results.usedAI ? "AI-assisted SQL" : "Rule-based SQL"}
            {results.total > 40 ? " · Showing the first 40" : ""}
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
