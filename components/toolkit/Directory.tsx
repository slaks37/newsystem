import { localizeAgent } from "@/lib/data/agents-id";
import { LinkPending } from "@/components/toolkit/FilterControls";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Users,
  Boxes,
  Wallet,
  ChartPie,
  Megaphone,
  CalendarCheck,
  ScanSearch,
  Handshake,
  PenLine,
  Code2,
  Palette,
  GraduationCap,
  Headphones,
  Compass,
  ChartColumn,
  SearchX,
  Network,
  SlidersHorizontal,
} from "lucide-react";
import { roles } from "@/lib/data/roles";
import type { Locale } from "@/lib/i18n/locale";
import { readCatalog, jobCount } from "@/lib/cms/store";
import { getLocalizedPageCopy, getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { site, toolkit, resolvePageMetadata } from "@/lib/data/toolkit-seo";
import {
  urlFor,
  matchAgent,
  param,
  cardFor,
  pageSlice,
  type DirectoryParams,
} from "@/lib/data/catalog";
import { getOpcDivisionLabel, getCategoryLabel } from "@/lib/data/prompt-core";
import { Library } from "./Library";
import { Memory } from "./Memory";
import {
  ClearFilters,
  DirectoryFrame,
  DirectorySearch,
  SelectLink,
} from "./FilterControls";

export type Props = { searchParams: Promise<DirectoryParams> };
export async function directoryMetadata(path: string, props: Props) {
  const raw = await props.searchParams;
  const locale = await getRequestLocale((await getWebsiteConfig()).language);
  const page = Number(param(raw.page));
  const isPage = Number.isSafeInteger(page) && page > 1;
  const filtered = !!(
    raw.q ||
    raw.family ||
    raw.track ||
    raw.category ||
    raw.division ||
    raw.sort
  );
  const meta = await resolvePageMetadata(path, { locale });
  if (filtered) return { ...meta, robots: { index: false, follow: true } };
  if (!isPage) return meta;
  const url = path + "?page=" + page;
  const title =
    String(meta.title) + (locale === "id" ? " · Halaman " : " · Page ") + page;
  return {
    ...meta,
    title,
    openGraph: { ...meta.openGraph, title, url },
    alternates: {
      ...meta.alternates,
      canonical: url,
      languages: {
        "id-ID": url + "&lang=id",
        "en-US": url + "&lang=en",
        "x-default": url,
      },
    },
  };
}
export function Pager({
  path,
  filters,
  current,
  last,
  locale,
}: {
  path: string;
  filters: DirectoryParams;
  current: number;
  last: number;
  locale: Locale;
}) {
  if (last < 2) return null;
  const id = locale === "id",
    href = (p: number) =>
      urlFor(path, { ...filters, page: String(p) }) + "#results";
  const pages = Array.from(
    new Set([1, current - 1, current, current + 1, last]),
  ).filter((p) => p > 0 && p <= last);
  return (
    <nav
      className="wk-pager"
      aria-label={id ? "Halaman hasil" : "Result pages"}
    >
      {current > 1 ? (
        <Link
          prefetch={false}
          rel="prev"
          aria-label={id ? "Sebelumnya" : "Previous page"}
          href={href(current - 1)}
        >
          <ChevronLeft size={18} />
          <LinkPending />
        </Link>
      ) : (
        <span>
          <ChevronLeft size={18} />
        </span>
      )}
      {pages.map((p, i) => (
        <div key={p}>
          {i > 0 && p > pages[i - 1] + 1 && <span>…</span>}
          <Link
            prefetch={false}
            href={href(p)}
            aria-current={p === current ? "page" : undefined}
          >
            {p}
            <LinkPending />
          </Link>
        </div>
      ))}
      {current < last ? (
        <Link
          prefetch={false}
          rel="next"
          aria-label={id ? "Berikutnya" : "Next page"}
          href={href(current + 1)}
        >
          <ChevronRight size={18} />
          <LinkPending />
        </Link>
      ) : (
        <span>
          <ChevronRight size={18} />
        </span>
      )}
    </nav>
  );
}
export function Banner({
  title,
  copy,
  visual = 0,
  children,
}: {
  title: string;
  copy: string;
  visual?: number;
  children: React.ReactNode;
}) {
  return (
    <header className="wk-banner">
      <div className="ns-wrap">
        <div>
          <h1>{title}</h1>
          <p>{copy}</p>
          {children}
        </div>
        <div className="wk-orbit" aria-hidden="true">
          <i />
          <i />
          <i />
          {[visual === 3 ? 4 : 1, visual === 3 ? 5 : 3, visual].map((v, i) => (
            <Image
              key={i}
              width={300}
              height={300}
              unoptimized
              loading={i === 2 ? "eager" : "lazy"}
              src={"/team/" + v + ".webp"}
              alt=""
            />
          ))}
        </div>
      </div>
    </header>
  );
}
export function NoResults({ path, locale }: { path: string; locale: Locale }) {
  return (
    <div role="status" className="ns-empty wk-empty">
      <SearchX />
      <h2>{locale === "id" ? "Belum ada yang cocok" : "No matches yet"}</h2>
      <p>
        {locale === "id"
          ? "Coba kata yang lebih singkat atau pilih kategori lain."
          : "Try a shorter keyword or a different category."}
      </p>
      <ClearFilters href={path} className="ns-btn">
        {locale === "id" ? "Hapus filter" : "Clear filters"}
      </ClearFilters>
    </div>
  );
}
const icons = [
  LayoutGrid,
  Users,
  Boxes,
  SlidersHorizontal,
  Wallet,
  Megaphone,
  CalendarCheck,
  ScanSearch,
  Handshake,
  PenLine,
  Code2,
  Palette,
  GraduationCap,
  Headphones,
  Compass,
  ChartColumn,
];
const divIcons = [
  LayoutGrid,
  Compass,
  ScanSearch,
  Boxes,
  Megaphone,
  PenLine,
  Handshake,
  Headphones,
  ChartPie,
];
export async function Directory({
  searchParams,
  opc = false,
}: Props & { opc?: boolean }) {
  const [raw, all, config, jobs] = await Promise.all([
    searchParams,
    readCatalog(),
    getWebsiteConfig(),
    jobCount(),
  ]);
  const locale = await getRequestLocale(config.language),
    id = locale === "id",
    copy = getLocalizedPageCopy(config, locale);
  const solo = all.filter((a) => a.opc),
    path = opc ? "/opc" : toolkit;
  const q = param(raw.q);
  const track =
    opc && ["A", "B"].includes(param(raw.track)) ? param(raw.track) : "";
  const sort = raw.sort === "az" ? "az" : "";
  const categories = opc
    ? [...new Set(solo.map((a) => a.opc!.division))]
    : [...roles];
  const filterKey = opc ? "division" : "category";
  const active = categories.find((v) => v === raw[filterKey]) || "";
  const filters = { q, track, sort, [filterKey]: active };
  const base = (opc ? solo : all).filter(
    (a) =>
      (!track || !a.opc?.track || a.opc.track === track) && matchAgent(a, q),
  );
  const group = (a: (typeof all)[number]) =>
    opc ? a.opc?.division : a.category;
  const matches = base.filter((a) => !active || group(a) === active);
  const localLabel = (v: string) =>
    !v
      ? opc
        ? id
          ? "Semua divisi"
          : "All divisions"
        : id
          ? "Semua agen"
          : "All agents"
      : opc
        ? getOpcDivisionLabel(v, locale)
        : getCategoryLabel(v as (typeof roles)[number], locale);
  const label = id
    ? opc
      ? "Divisi"
      : "Kategori"
    : opc
      ? "Division"
      : "Category";
  const choices = ["", ...categories].map((v, i) => ({
    label: localLabel(v),
    url: urlFor(path, { ...filters, [filterKey]: v }),
    count: v ? base.filter((a) => group(a) === v).length : base.length,
    value: v,
    Icon: (opc ? divIcons : icons)[i] ?? LayoutGrid,
  }));
  if (sort)
    matches.sort((a, b) =>
      localizeAgent(a, locale).name.localeCompare(
        localizeAgent(b, locale).name,
        locale,
      ),
    );
  const page = pageSlice(matches, raw.page);
  const cards = page.items.map((a) => cardFor(a, locale));
  const title = opc ? copy.opc : copy.library;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: site + urlFor(path, { ...filters, page: String(page.current) }),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: page.total,
      itemListElement: cards.map((a, i) => ({
        "@type": "ListItem",
        position: page.start + i + 1,
        name: a.name,
        url: site + toolkit + "/" + a.slug,
      })),
    },
  };
  const href = urlFor(path, filters);
  return (
    <DirectoryFrame filters={href}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
      <Banner
        title={title}
        copy={opc ? copy.opcIntro : copy.catalogIntro}
        visual={opc ? 3 : 0}
      >
        <DirectorySearch
          path={path}
          q={q}
          locale={locale}
          params={Object.fromEntries(
            Object.entries(filters).filter(([k, v]) => k !== "q" && v),
          )}
          placeholder={
            opc
              ? id
                ? "Cari harga, stok…"
                : "Search pricing, stock…"
              : id
                ? "Cari notulen, stok, HR…"
                : "Search notes, payroll…"
          }
        />
      </Banner>
      <div className="ns-wrap">
        {opc && (
          <section className="wk-solo">
            <Memory locale={locale} />
            <nav aria-label={id ? "Jalur bisnis" : "Business track"}>
              {["", "A", "B"].map((v) => (
                <Link
                  key={v}
                  aria-current={track === v ? "page" : undefined}
                  prefetch={false}
                  href={urlFor(path, { ...filters, division: "", track: v })}
                >
                  {v === "A"
                    ? id
                      ? "A · Produk fisik"
                      : "A · Physical goods"
                    : v === "B"
                      ? id
                        ? "B · Solusi digital"
                        : "B · Digital solutions"
                      : id
                        ? "Semua jalur"
                        : "All tracks"}
                  <LinkPending />
                </Link>
              ))}
            </nav>
          </section>
        )}
        <section className="wk-browser" id="results">
          <aside className="wk-side">
            <h2>{label}</h2>
            <nav aria-label={label}>
              {choices.map(({ Icon, label, value, url, count }) => (
                <Link
                  key={value}
                  prefetch={false}
                  scroll={false}
                  href={url}
                  aria-current={active === value ? "page" : undefined}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                  <small>{count}</small>
                  <LinkPending />
                </Link>
              ))}
            </nav>
          </aside>
          <div className="wk-list">
            <div className="wk-tools">
              <h2>
                {q
                  ? (id ? "Hasil untuk “" : "Results for “") + q + "”"
                  : localLabel(active)}{" "}
                <small>{page.total}</small>
              </h2>
              {(q || track || active) && (
                <ClearFilters className="wk-clear" href={path}>
                  {id ? "Hapus filter" : "Clear filters"}
                </ClearFilters>
              )}
              <SelectLink
                className="wk-mobile-filter"
                label={label}
                value={href}
                options={choices.map((o) => [
                  o.url,
                  o.label + " (" + o.count + ")",
                ])}
              />
              <SelectLink
                label={id ? "Urutkan" : "Sort agents"}
                value={href}
                options={[
                  [
                    urlFor(path, { ...filters, sort: "" }),
                    id ? "Rekomendasi" : "Recommended",
                  ],
                  [
                    urlFor(path, { ...filters, sort: "az" }),
                    id ? "Nama A–Z" : "Name A–Z",
                  ],
                ]}
              />
            </div>
            {page.total ? (
              <Library items={cards} locale={locale} />
            ) : (
              <NoResults path={path} locale={locale} />
            )}
            <Pager
              path={path}
              filters={filters}
              current={page.current}
              last={page.last}
              locale={locale}
            />
          </div>
        </section>
        <Explore locale={locale} jobs={jobs} skills={solo.length} opc={opc} />
      </div>
    </DirectoryFrame>
  );
}

export function Explore({
  locale,
  jobs,
  skills,
  opc = false,
}: {
  locale: Locale;
  jobs: number;
  skills: number;
  opc?: boolean;
}) {
  const id = locale === "id";
  return (
    <nav
      className="wk-paths"
      aria-label={id ? "Cara lain menemukan agen" : "More ways to browse"}
    >
      <Link href="/jobs" prefetch={false}>
        <BriefcaseBusiness />
        <span>
          {id ? "Telusuri per profesi" : "Browse by profession"}
          <small>
            {jobs.toLocaleString(locale)}{" "}
            {id ? "profesi dari 23 bidang" : "roles across 23 fields"}
          </small>
        </span>
        <ArrowRight />
        <LinkPending />
      </Link>
      <Link href={opc ? toolkit : "/opc"} prefetch={false}>
        <Network />
        <span>
          {opc
            ? id
              ? "Kembali ke pustaka"
              : "Agent library"
            : id
              ? "Kelola bisnis sendiri"
              : "Run a one-person company"}
          <small>
            {opc
              ? id
                ? "Cari berdasarkan tugas"
                : "Browse by task"
              : skills +
                (id ? " agen untuk bisnis solo" : " agents for solo founders")}
          </small>
        </span>
        <ArrowRight />
        <LinkPending />
      </Link>
    </nav>
  );
}
