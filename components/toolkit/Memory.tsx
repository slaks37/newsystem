"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/locale";

const key = "ns:opc-v1";

const fieldsEn = [
  "Business & customer",
  "Current goal",
  "Time, budget & limits",
  "Decisions to carry forward",
];

const fieldsId = [
  "Bisnis & pelanggan utama",
  "Target saat ini",
  "Waktu, anggaran & batasan",
  "Keputusan yang sudah disepakati",
];

function read() {
  const data: unknown = JSON.parse(localStorage.getItem(key) || "[]");
  return fieldsEn.map((_, i) =>
    Array.isArray(data) && typeof data[i] === "string"
      ? data[i].slice(0, 1500)
      : "",
  );
}

export function readSavedOpcContext(locale: Locale = "id"): string {
  const labels = locale === "id" ? fieldsId : fieldsEn;
  try {
    return read()
      .map((v, i) => (v.trim() ? `${labels[i]}: ${v.trim()}` : ""))
      .filter(Boolean)
      .join("\n");
  } catch {
    return "";
  }
}

export function Memory({ locale = "id" }: { locale?: Locale }) {
  const isId = locale === "id";
  const labels = isId ? fieldsId : fieldsEn;
  const [values, set] = useState<string[]>(fieldsEn.map(() => ""));
  const [note, message] = useState("");

  useEffect(() => {
    try {
      set(read());
    } catch {
      message(
        isId
          ? "Penyimpanan browser tidak tersedia."
          : "Local storage is unavailable.",
      );
    }
  }, [isId]);

  function persist(clear: boolean) {
    try {
      if (clear) {
        localStorage.removeItem(key);
        set(fieldsEn.map(() => ""));
      } else {
        localStorage.setItem(key, JSON.stringify(values));
      }
      message(
        clear
          ? isId
            ? "Dihapus dari browser ini."
            : "Cleared from this browser."
          : isId
            ? "Tersimpan di browser ini."
            : "Saved on this browser.",
      );
    } catch {
      message(
        isId
          ? "Gagal menyimpan di browser. Periksa pengaturan browser Anda."
          : "Unable to update local storage. Check your browser settings.",
      );
    }
  }

  return (
    <details className="ns-memory">
      <summary>
        {isId
          ? "Konteks & Memori Bisnis OPC (Tersimpan di Browser)"
          : "Business context & memory"}
      </summary>
      <p>
        {isId
          ? "Simpan satu profil bisnis singkat untuk dipakai ulang di seluruh 8 divisi OPC pada browser ini. Jangan masukkan data rahasia/password, dan centang saat ingin menyertakannya ke dalam prompt."
          : "Keep one brief for all eight divisions on this browser. Save only what you want to reuse, leave out sensitive information and choose whether to include it in each prompt."}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          persist(false);
        }}
      >
        <div>
          {labels.map((label, i) => (
            <label key={fieldsEn[i]}>
              {label}
              <textarea
                rows={2}
                maxLength={1500}
                value={values[i]}
                onChange={(e) => {
                  set(values.map((v, j) => (i === j ? e.target.value : v)));
                  message(
                    isId ? "Perubahan belum disimpan" : "Unsaved changes",
                  );
                }}
              />
            </label>
          ))}
        </div>
        <div className="ns-buttons">
          <button className="ns-btn ns-small">
            {isId ? "Simpan konteks" : "Save context"}
          </button>
          <button
            type="button"
            className="ns-link"
            onClick={() => persist(true)}
          >
            {isId ? "Hapus konteks" : "Clear context"}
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
  locale = "id",
}: {
  included: boolean;
  onChange: (s: string) => void;
  locale?: Locale;
}) {
  const isId = locale === "id";
  const [context, set] = useState("");

  useEffect(() => {
    function sync() {
      const saved = readSavedOpcContext(locale);
      set(saved);
      onChange("");
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [onChange, locale]);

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
            {isId
              ? "Sertakan memori konteks bisnis OPC yang tersimpan"
              : "Include saved business context"}
          </label>
          <details>
            <summary>
              {isId ? "Lihat konteks tersimpan" : "Review saved context"}
            </summary>
            <p>{context}</p>
          </details>
        </>
      ) : (
        <Link href="/opc">
          {isId
            ? "Atur konteks bisnis OPC opsional ↗"
            : "Set up optional business context ↗"}
        </Link>
      )}
    </div>
  );
}
