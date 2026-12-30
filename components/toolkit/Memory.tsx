"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
const key = "ns:opc-v1";
const fields = [
  "Business & customer",
  "Current goal",
  "Time, budget & limits",
  "Decisions to carry forward",
];
function read() {
  const data: unknown = JSON.parse(localStorage.getItem(key) || "[]");
  return fields.map((_, i) =>
    Array.isArray(data) && typeof data[i] === "string"
      ? data[i].slice(0, 1500)
      : "",
  );
}
export function readSavedOpcContext(): string {
  try {
    return read()
      .map((v, i) => (v.trim() ? `${fields[i]}: ${v.trim()}` : ""))
      .filter(Boolean)
      .join("\n");
  } catch {
    return "";
  }
}
export function Memory() {
  const [values, set] = useState<string[]>(fields.map(() => ""));
  const [note, message] = useState("");
  useEffect(() => {
    try {
      set(read());
    } catch {
      message("Local storage is unavailable.");
    }
  }, []);
  function persist(clear: boolean) {
    try {
      if (clear) {
        localStorage.removeItem(key);
        set(fields.map(() => ""));
      } else localStorage.setItem(key, JSON.stringify(values));
      message(clear ? "Cleared from this browser." : "Saved on this browser.");
    } catch {
      message("Unable to update local storage. Check your browser settings.");
    }
  }
  return (
    <details className="ns-memory">
      <summary>Business context &amp; memory</summary>
      <p>
        Keep one brief for all eight divisions on this browser. Save only what
        you want to reuse, leave out sensitive information and choose whether to
        include it in each agent. Add approved decisions here after each chat.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          persist(false);
        }}
      >
        <div>
          {fields.map((label, i) => (
            <label key={label}>
              {label}
              <textarea
                rows={2}
                maxLength={1500}
                value={values[i]}
                onChange={(e) => {
                  set(values.map((v, j) => (i === j ? e.target.value : v)));
                  message("Unsaved changes");
                }}
              />
            </label>
          ))}
        </div>
        <div className="ns-buttons">
          <button className="ns-btn ns-small">Save context</button>
          <button
            type="button"
            className="ns-link"
            onClick={() => persist(true)}
          >
            Clear context
          </button>
          <span role="status">{note}</span>
        </div>
      </form>
    </details>
  );
}
export function ContextChoice({
  included,
  onChange,
}: {
  included: boolean;
  onChange: (s: string) => void;
}) {
  const [context, set] = useState("");
  useEffect(() => {
    function sync() {
      let saved = "";
      try {
        saved = read()
          .map((v, i) => (v.trim() ? fields[i] + ": " + v : ""))
          .filter(Boolean)
          .join("\n");
      } catch {}
      set(saved);
      onChange("");
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [onChange]);
  return (
    <div className="ns-use">
      {context ? (
        <>
          <label>
            <input
              type="checkbox"
              checked={included}
              onChange={(e) => onChange(e.target.checked ? context : "")}
            />{" "}
            Include saved business context
          </label>
          <details>
            <summary>Review saved context</summary>
            <p>{context}</p>
          </details>
        </>
      ) : (
        <Link href="/opc">Set up optional business context ↗</Link>
      )}
    </div>
  );
}
