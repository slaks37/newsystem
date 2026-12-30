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
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import { Agent, roles, instructions, examples } from "@/lib/data/agents";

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
        src={"/team/" + i + ".webp"}
        alt=""
        width={520}
        height={520}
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
          <span className="ns-role">{a.category}</span>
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
  label = "Copy prompt",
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
export function Library({
  items = [],
  mode,
}: {
  items?: Agent[];
  mode: "agents" | "featured" | "saved" | "prompts";
}) {
  const [term, setTerm] = useState(""),
    [category, choose] = useState("All");
  const saved = useSaved();
  const matches = (cat: string, value: string) =>
    (category === "All" || category === cat) &&
    value.toLowerCase().includes(term.trim().toLowerCase());
  const prompts = examples.filter(([name, cat, body]) =>
    matches(cat, name + " " + body),
  );
  const filtered = items.filter(
    (a) =>
      matches(a.category, [a.name, a.summary, a.category].join(" ")) &&
      (mode !== "saved" || saved.includes(a.slug)),
  );
  const count = mode === "prompts" ? prompts.length : filtered.length;
  return (
    <>
      {(mode === "agents" || mode === "prompts") && (
        <div className="ns-filter">
          <label>
            <Search size={20} />
            <input
              type="search"
              placeholder={
                mode === "agents" ? "Search agents by task" : "Search prompts"
              }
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
                onClick={() => choose(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
      {count ? (
        <div className={"ns-grid " + (mode === "prompts" ? "ns-prompts" : "")}>
          {mode === "prompts"
            ? prompts.map(([name, cat, body]) => (
                <article key={name}>
                  <span className="ns-role">{cat}</span>
                  <h2>{name}</h2>
                  <p>{body}</p>
                  <CopyButton text={body} />
                </article>
              ))
            : filtered.map((a) => <Card key={a.slug} agent={a} />)}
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
                  choose("All");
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
export function Editor({ agent: a }: { agent: Agent }) {
  const [value, set] = useState("");
  const text = instructions(a, value);
  return (
    <div className="ns-editor">
      <div className="ns-interactive">
        <h2>Customize your agent</h2>
        <label htmlFor="context">{a.input}</label>
        <textarea
          id="context"
          placeholder={a.example}
          value={value}
          onChange={(e) => set(e.target.value)}
          rows={4}
        />
        <button
          className="ns-link"
          onClick={() => set(value === a.example ? "" : a.example)}
        >
          {value === a.example ? "Clear example" : "Use example brief"}
        </button>
      </div>
      <h2>Agent instructions</h2>
      <p className="ns-output">{text}</p>
      <div className="ns-buttons">
        <CopyButton text={text} label="Copy instructions" />
        <a
          className="ns-btn ns-secondary"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
          download={a.slug + ".txt"}
        >
          <Download size={18} /> Download
        </a>
      </div>
      <p>
        Paste the instructions into your AI chat and review the response before
        using it. Leave out private or sensitive data.
      </p>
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
    </div>
  );
}
