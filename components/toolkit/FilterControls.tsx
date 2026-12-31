"use client";
import { useLinkStatus } from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useTransition } from "react";
import { Search, LoaderCircle, ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n/locale";

export function DirectorySearch({
  path,
  q,
  placeholder,
  locale,
  params,
}: {
  path: string;
  q: string;
  placeholder: string;
  locale: Locale;
  params: Record<string, string>;
}) {
  const id = locale === "id";
  const router = useRouter();
  const [pending, start] = useTransition();
  const field = useRef<HTMLInputElement>(null);
  function search() {
    const query = new URLSearchParams(params);
    const input = field.current?.value.trim();
    if (input) query.set("q", input);
    start(() =>
      router.push(path + (query.size ? "?" + query.toString() : ""), {
        scroll: false,
      }),
    );
  }
  return (
    <form
      key={q}
      role="search"
      action={path}
      className="wk-search"
      onSubmit={(e) => {
        e.preventDefault();
        search();
      }}
    >
      {Object.entries(params).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <Search size={20} />
      <input
        type="search"
        name="q"
        ref={field}
        aria-label={id ? "Cari" : "Search"}
        autoComplete="off"
        defaultValue={q}
        maxLength={100}
        placeholder={placeholder}
      />
      <button type="submit" disabled={pending} className="ns-btn ns-submit">
        {pending ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : id ? (
          "Cari"
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}
export function SelectLink({
  label,
  value,
  options,
  className = "",
}: {
  label: string;
  value: string;
  options: [string, string][];
  className?: string;
}) {
  const router = useRouter();
  return (
    <label className={"wk-picker ns-interactive " + className}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => router.push(e.target.value, { scroll: false })}
      >
        {options.map(([url, text]) => (
          <option key={url} value={url}>
            {text}
          </option>
        ))}
      </select>
      <ChevronDown size={16} />
    </label>
  );
}

export function LinkPending() {
  const { pending } = useLinkStatus();
  return pending ? (
    <LoaderCircle className="wk-fetching" size={15} aria-hidden="true" />
  ) : null;
}
