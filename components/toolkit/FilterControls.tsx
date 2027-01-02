"use client";
import Link, { useLinkStatus } from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { Search, LoaderCircle, ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n/locale";

// Reset immediately on navigation. Keep the same empty form key when the
// server responds so typing begun during that request is never discarded.
const Reset = createContext<{ clearing: boolean; clear: () => void } | null>(
  null,
);
export function DirectoryFrame({
  children,
  filters,
  jobs = false,
}: {
  children: ReactNode;
  filters: string;
  jobs?: boolean;
}) {
  const [from, setFrom] = useState<string | null>(null);
  useEffect(() => setFrom(null), [filters]);
  const Tag = jobs ? "section" : "div";
  return (
    <Reset.Provider
      value={{ clearing: from === filters, clear: () => setFrom(filters) }}
    >
      <Tag className={jobs ? "ns wk-directory wk-jobs" : "ns wk-directory"}>
        {children}
      </Tag>
    </Reset.Provider>
  );
}

export function ClearFilters({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const state = useContext(Reset);
  return (
    <Link
      href={href}
      className={className}
      prefetch={false}
      onNavigate={state?.clear}
    >
      {children}
      <LinkPending />
    </Link>
  );
}

export function JobSearch({
  q,
  family,
  locale,
  children,
}: {
  q: string;
  family: string;
  locale: Locale;
  children: ReactNode;
}) {
  const id = locale === "id";
  const clearing = useContext(Reset)?.clearing;
  const term = clearing ? "" : q;
  const group = clearing ? "" : family;
  return (
    <form
      action="/jobs"
      className="wk-jobform"
      key={JSON.stringify([term, group])}
    >
      <label>
        <Search size={19} />
        <input
          name="q"
          type="search"
          maxLength={100}
          aria-label={id ? "Nama profesi atau kode" : "Job title or code"}
          placeholder={
            id
              ? "HR, admin gudang, kasir, akuntan…"
              : "HR, warehouse manager, cashier, accountant…"
          }
          defaultValue={term}
        />
      </label>
      <select
        name="family"
        aria-label={id ? "Rumpun pekerjaan" : "Job family"}
        defaultValue={group}
      >
        {children}
      </select>
      <button className="ns-btn ns-submit" type="submit">
        {id ? "Cari" : "Search"}
      </button>
    </form>
  );
}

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
  const clearing = useContext(Reset)?.clearing;
  const term = clearing ? "" : q;
  const filters = clearing ? {} : params;
  function search() {
    const query = new URLSearchParams(filters);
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
      key={term}
      role="search"
      action={path}
      className="wk-search"
      onSubmit={(e) => {
        e.preventDefault();
        search();
      }}
    >
      {Object.entries(filters).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <Search size={20} />
      <input
        type="search"
        name="q"
        ref={field}
        aria-label={id ? "Cari" : "Search"}
        autoComplete="off"
        defaultValue={term}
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
