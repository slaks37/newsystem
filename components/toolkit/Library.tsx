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
  Pencil,
  Send,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import type { Agent } from "@/lib/data/agents";
import { roles } from "@/lib/data/roles";
import { markdown } from "@/lib/data/markdown";

import { instructions, nextTurn, type Reply } from "@/lib/data/interview";
import { ContextChoice } from "./Memory";
const key = "ns:agents";
function read() {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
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
    const sync = () => set(read());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(key, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(key, sync);
    };
  }, []);
  return list;
}
export function Save({ slug, name }: { slug: string; name: string }) {
  const saved = useSaved().includes(slug);
  return (
    <button
      className="ns-save"
      aria-label={(saved ? "Remove from saved: " : "Save ") + name}
      aria-pressed={saved}
      onClick={() => {
        try {
          const next = read().filter((s) => s !== slug);
          if (!saved) next.push(slug);
          localStorage.setItem(key, JSON.stringify(next));
          window.dispatchEvent(new Event(key));
        } catch {
          alert("Allow storage in this browser to save agents.");
        }
      }}
    >
      <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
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
function Card({ agent: a }: { agent: Agent }) {
  return (
    <article className="ns-card">
      <Link prefetch={false} href={"/ai-agents-toolkit/" + a.slug}>
        <Portrait agent={a} />
        <div>
          <span className="ns-role">
            {a.category}
            {a.opc && " · OPC" + (a.opc.track ? " " + a.opc.track : "")}
          </span>
          <h3>
            {a.name}
            <ArrowUpRight size={20} />
          </h3>
          <p>{a.summary}</p>
        </div>
      </Link>
      <Save {...a} />
    </article>
  );
}
export function CopyButton({
  text,
  label = "Copy agent",
}: {
  text: string;
  label?: string;
}) {
  const [status, set] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      className="ns-btn"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied!");
        } catch {
          set("Select and copy the text manually");
        }
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => set(""), 2400);
      }}
    >
      {status === "Copied!" ? <Check size={17} /> : <Copy size={17} />}
      {status || label}
    </button>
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
}: {
  items?: Agent[];
  mode: "agents" | "featured" | "saved";
}) {
  const [term, setTerm] = useState(""),
    [category, choose] = useState("All");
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
  const matches = (cat: string, value: string) =>
    (category === "All" || category === cat) &&
    value.toLowerCase().includes(term.trim().toLowerCase());
  const filtered = items.filter(
    (a) =>
      matches(
        a.category,
        [
          a.name,
          a.summary,
          a.category,
          a.opc ? "OPC " + a.opc.division : "",
          a.category === "Operations"
            ? "operasional"
            : a.category === "HR"
              ? "human resources hrd personalia sdm"
              : "",
          keywords[a.slug],
          ...a.paths.map((p) => p.focus),
        ].join(" "),
      ) &&
      (mode !== "saved" || saved.includes(a.slug)),
  );
  const count = filtered.length;
  return (
    <>
      {mode === "agents" && (
        <div className="ns-filter">
          <label>
            <Search size={20} />
            <input
              type="search"
              placeholder={"Search agents by task or goal"}
              aria-label="Search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </label>
          <div>
            {["All", ...roles].map((r) => (
              <button
                key={r}
                aria-pressed={category === r}
                onClick={() => selectCategory(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
      {count ? (
        <div className="ns-grid">
          {filtered.map((a) => (
            <Card key={a.slug} agent={a} />
          ))}
        </div>
      ) : (
        <div className="ns-empty" role="status">
          {mode === "saved" ? (
            <>
              <p>Bookmark an agent to keep it here on this browser.</p>
              <Link
                prefetch={false}
                href="/ai-agents-toolkit"
                className="ns-btn"
              >
                Explore AI agents <ArrowRight size={18} />
              </Link>
            </>
          ) : (
            <>
              <p>No matches. Try a different task or category.</p>
              <button
                className="ns-btn"
                onClick={() => {
                  setTerm("");
                  selectCategory("All");
                }}
              >
                Clear filters <X size={16} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

export function Editor({
  agent: a,
  ai = false,
}: {
  agent: Agent;
  ai?: boolean;
}) {
  const [history, setHistory] = useState<Reply[]>([]);
  const [draft, setDraft] = useState("");
  // A fast input before hydration can leave the DOM ahead of the interview state.
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const [language, setLanguage] = useState("Match my language");
  const [ready, setReady] = useState(false);
  const active = nextTurn(a, history);
  const focusInput = Boolean(active && !ready && !active.choices);
  const field = useRef<HTMLTextAreaElement>(null);
  const latest = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const [business, setBusiness] = useState("");
  const text = instructions(a, history, language, business);
  const [result, update] = useState<{
    forText: string;
    preview: string;
    error?: boolean;
  }>();
  const [busy, wait] = useState(false);
  const preview = result?.forText === text ? result.preview : "";
  async function generate() {
    wait(true);
    try {
      const res = await fetch("/api/overview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: a.slug, history, language, business }),
      });
      if (!res.ok) throw Error();
      const data = await res.json();
      if (!data.preview) throw Error();
      update({ forText: text, preview: data.preview });
    } catch {
      update({ forText: text, preview: "", error: true });
    } finally {
      wait(false);
    }
  }

  useEffect(() => {
    if (!interacted.current) return;
    latest.current?.scrollIntoView({ block: "nearest" });
    if (focusInput) field.current?.focus({ preventScroll: true });
  }, [history, ready, focusInput]);

  function answer(value: string) {
    if (!active || !value.trim()) return;
    interacted.current = true;
    setHistory([
      ...history,
      { question: active.question, answer: value.trim() },
    ]);
    setDraft("");
  }
  function edit(i: number) {
    interacted.current = true;
    setReady(false);
    setDraft(history[i].answer);
    setHistory(history.slice(0, i));
  }
  return (
    <section className="ns-editor" aria-label="Agent setup">
      <fieldset className="ns-interactive" disabled={!interactive}>
        <div className="ns-dialog-header">
          <h2>
            {ready
              ? "Your agent is ready"
              : active
                ? "Let’s talk"
                : "Review your answers"}
          </h2>
          {(ready || history.length > 0) && (
            <button
              type="button"
              className="ns-link"
              onClick={() => {
                interacted.current = true;
                update(undefined);
                setHistory([]);
                setDraft("");
                setReady(false);
              }}
            >
              <RotateCcw size={15} />
              Restart
            </button>
          )}
        </div>
        {a.opc && (
          <ContextChoice onChange={setBusiness} included={!!business} />
        )}
        {!ready && (
          <div className="ns-thread">
            {history.map(({ question, answer }, i) => (
              <div key={i} className="ns-turn">
                <p>{question}</p>
                <button
                  type="button"
                  aria-label={"Edit answer " + (i + 1)}
                  title="Edit this reply and redo the next steps"
                  onClick={() => edit(i)}
                >
                  {answer}
                  <Pencil size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
        <div ref={latest}>
          {!ready && active ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                answer(draft);
              }}
            >
              <div className="ns-question" aria-live="polite">
                <Image
                  src="/brand/logo-mark.svg"
                  width={28}
                  height={28}
                  alt=""
                  unoptimized
                />
                <label htmlFor="context">{active.question}</label>
              </div>
              {active.choices && (
                <div className="ns-choices">
                  {active.choices.map((c) => (
                    <button type="button" key={c} onClick={() => answer(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              )}
              <textarea
                ref={field}
                id="context"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={history.length ? 3 : 4}
                maxLength={10000}
                placeholder={
                  history.length === 0
                    ? "Share a few details to get started…"
                    : active.hint ||
                      (active.choices
                        ? "Or type your own answer…"
                        : "Type your answer…")
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey))
                    answer(draft);
                }}
              />
              <div className="ns-reply">
                {history.length === 0 ? (
                  <button
                    type="button"
                    className="ns-link"
                    onClick={() => {
                      setDraft(draft === a.example ? "" : a.example);
                      field.current?.focus();
                    }}
                  >
                    {draft === a.example
                      ? "Clear example"
                      : "Use example brief"}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="ns-link"
                    onClick={() => answer("Not sure")}
                  >
                    I’m not sure
                  </button>
                )}
                <button
                  type="submit"
                  className="ns-btn ns-small"
                  disabled={!draft.trim()}
                >
                  Send <Send size={16} />
                </button>
              </div>
              <p className="ns-private">
                Guided setup runs in this browser. Leave out sensitive details.
              </p>
              {history.length === 0 && !draft.trim() && (
                <button
                  className="ns-link"
                  type="button"
                  onClick={() => {
                    interacted.current = true;
                    setReady(true);
                  }}
                >
                  Start the interview in my AI app <ArrowRight size={16} />
                </button>
              )}
            </form>
          ) : !ready ? (
            <div className="ns-review">
              <p>
                Does this capture your goal? Select a reply to change it, or
                confirm to build the agent.
              </p>
              <button className="ns-btn" onClick={() => setReady(true)}>
                Confirm and build agent <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <>
              <p aria-live="polite">
                Copy the agent below and paste it into your AI chat. It will ask
                one question at a time and wait for your approval before
                drafting.
              </p>
              {history.length > 0 && (
                <button
                  type="button"
                  className="ns-link"
                  onClick={() => setReady(false)}
                >
                  Review answers
                </button>
              )}
              <label className="ns-lang">
                Conversation language
                <select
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
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </label>
            </>
          )}
        </div>
      </fieldset>
      <div className={ready ? "ns-package" : "ns-package ns-fallback"}>
        {ready && history.length > 0 && (
          <div className="ns-brief">
            <h3>Your overview</h3>
            <p>
              <strong>{a.name}</strong> · {a.summary}
            </p>
            <p>{history[0].answer}</p>
            <ul>
              {history.slice(1).map((r, i) => (
                <li key={i}>
                  <small>{r.question}</small>
                  <br />
                  {r.answer}
                </li>
              ))}
            </ul>
            {ai && (
              <>
                <p>
                  Generate a short AI preview by sending these replies and any
                  selected business context to the configured AI provider. Leave
                  out sensitive information.
                </p>
                <button className="ns-link" disabled={busy} onClick={generate}>
                  {busy
                    ? "Preparing…"
                    : preview
                      ? "Refresh AI preview"
                      : "Generate AI preview"}
                </button>
              </>
            )}
            {preview && (
              <p className="ns-output" role="status">
                {preview}
              </p>
            )}
            {result?.forText === text && result.error && (
              <p role="alert">
                Preview unavailable. Check for sensitive details or try again
                later. Your Markdown is ready.
              </p>
            )}
          </div>
        )}
        <div className="ns-buttons">
          <CopyButton text={text} />
          <a
            className="ns-btn ns-secondary"
            download={a.slug + ".md"}
            href={
              "data:text/markdown;charset=utf-8," +
              encodeURIComponent(markdown(a.name, text, preview, history))
            }
          >
            <Download size={18} />
            Download .md
          </a>
          <a
            className="ns-btn ns-secondary"
            href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
            download={a.slug + ".txt"}
          >
            <Download size={18} /> Download
          </a>
        </div>
        <div className="ns-apps">
          {[
            ["ChatGPT", "https://chatgpt.com/"],
            ["Claude", "https://claude.ai/"],
            ["Gemini", "https://gemini.google.com/"],
            ["Perplexity", "https://www.perplexity.ai/"],
          ].map(([name, url]) => (
            <a key={name} href={url} rel="noreferrer" target="_blank">
              {name} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
        <details open>
          <summary>Agent instructions</summary>
          <p className="ns-output">{text}</p>
        </details>
      </div>
    </section>
  );
}
