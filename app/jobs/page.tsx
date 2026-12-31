import { LinkPending } from "@/components/toolkit/FilterControls";
import Link from "next/link";
import { Search } from "lucide-react";
import { jobIndex } from "@/lib/cms/store";
import { getWebsiteConfig, getLocalizedPageCopy } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { searchJobs, families } from "@/lib/data/jobs";
import { jobTitleId } from "@/lib/data/job-language";
import { JOB_FAMILY_LABELS_ID } from "@/lib/data/agents-id";
import {
  Banner,
  Pager,
  NoResults,
  directoryMetadata,
  type Props,
} from "@/components/toolkit/Directory";
import { pageSlice } from "@/lib/data/catalog";
import { ArrowUpRight, Plus } from "lucide-react";

export const dynamic = "force-dynamic";

export const generateMetadata = (props: Props) =>
  directoryMetadata("/jobs", props);
export default async function Jobs({ searchParams }: Props) {
  const params = await searchParams;
  const [jobs, config] = await Promise.all([
    jobIndex(Boolean(params.q)),
    getWebsiteConfig(),
  ]);
  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);
  const isId = locale === "id";

  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const family =
    typeof params.family === "string" && Object.hasOwn(families, params.family)
      ? params.family
      : "";
  const matches = searchJobs(q, family, jobs);
  const page = pageSlice(matches, params.page, 24);
  const filtered = !!(q || family);

  const shortcutTerms = isId
    ? ["HR", "Operasional", "Admin gudang", "Guru", "Kasir", "Barista"]
    : ["HR", "Operations", "Warehouse", "Teacher", "Cashier", "Accountant"];

  return (
    <section className="ns wk-directory wk-jobs">
      <Banner title={copy.jobs} copy={copy.jobIntro} visual={6}>
        <form action="/jobs" className="wk-jobform" key={q + family}>
          <label>
            <Search size={19} />
            <input
              name="q"
              type="search"
              maxLength={100}
              aria-label={isId ? "Nama profesi atau kode" : "Job title or code"}
              placeholder={
                isId
                  ? "HR, admin gudang, kasir, akuntan…"
                  : "HR, warehouse manager, cashier, accountant…"
              }
              defaultValue={q}
            />
          </label>
          <select
            name="family"
            aria-label={isId ? "Rumpun pekerjaan" : "Job family"}
            defaultValue={family}
          >
            <option value="">
              {isId ? "Semua rumpun pekerjaan" : "All job families"}
            </option>
            {Object.entries(families).map(([id, [name]]) => (
              <option key={id} value={id}>
                {isId && JOB_FAMILY_LABELS_ID[id]
                  ? JOB_FAMILY_LABELS_ID[id]
                  : name}
              </option>
            ))}
          </select>
          <button className="ns-btn ns-submit" type="submit">
            {isId ? "Cari" : "Search"}
          </button>
        </form>
      </Banner>
      <div className="ns-wrap">
        <div className="ns-shortcuts wk-shortcuts">
          {filtered ? (
            <>
              <strong>
                {matches.length} {isId ? "hasil" : "results"}
              </strong>
              <Link href="/jobs">
                {isId ? "Hapus pencarian" : "Clear search"}
                <LinkPending />
              </Link>
            </>
          ) : (
            shortcutTerms.map((term) => (
              <a key={term} href={"/jobs?q=" + encodeURIComponent(term)}>
                {term}
              </a>
            ))
          )}
          <Link className="ns-custom" href="/jobs/custom">
            <Plus size={16} />
            {isId ? "Buat peran sendiri" : "Create a custom role"}
            <LinkPending />
          </Link>
        </div>

        <section id="results">
          <h2>
            {isId ? "Daftar profesi" : "Professions"}{" "}
            <small>{matches.length.toLocaleString(locale)}</small>
          </h2>
          {!matches.length ? (
            <NoResults path="/jobs" locale={locale} />
          ) : (
            <div className="wk-jobs-grid">
              {page.items.map((j) => {
                const code = j.code.slice(0, 2);
                return (
                  <Link prefetch={false} key={j.code} href={"/jobs/" + j.code}>
                    <div>
                      <small>
                        {isId ? JOB_FAMILY_LABELS_ID[code] : families[code][0]}
                      </small>
                      <strong>
                        {isId ? jobTitleId(j.code, j.title) : j.title}
                      </strong>
                    </div>
                    <ArrowUpRight size={17} />
                    <LinkPending />
                  </Link>
                );
              })}
            </div>
          )}
          <Pager
            path="/jobs"
            filters={{ q, family }}
            current={page.current}
            last={page.last}
            locale={locale}
          />
        </section>
        <section className="ns-sources" id="sources">
          <h2>
            {isId ? "Tentang profil profesi ini" : "About these profiles"}
          </h2>
          <p>
            {isId
              ? "Latihan dasar hingga ahli dirancang oleh NewSystem dengan mengacu pada riset keterampilan dan kolaborasi manusia dengan AI dari "
              : "NewSystem’s exercises draw on skills and human–AI collaboration research by "}
            <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/3-skills-outlook">
              World Economic Forum
            </a>{" "}
            {isId ? "dan" : "and"}{" "}
            <a href="https://www.microsoft.com/en-us/research/publication/new-future-of-work-report-2025/">
              Microsoft Research
            </a>
            .
          </p>
          {isId ? (
            <p>
              Nama jabatan, alternatif peran, serta daftar keahlian dan
              aktivitas kerja bersumber dari{" "}
              <a href="https://www.onetcenter.org/database.html">
                O*NET® 31.1 Database
              </a>{" "}
              oleh{" "}
              <a href="https://www.dol.gov/agencies/eta">
                U.S. Department of Labor, Employment and Training Administration
              </a>{" "}
              (USDOL/ETA) di bawah lisensi{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/">
                CC BY 4.0
              </a>
              . Padanan Indonesia dan latihan disusun oleh NewSystem. Judul asli
              mengikuti klasifikasi pekerjaan Amerika Serikat. USDOL/ETA tidak
              meninjau atau mendukung adaptasi ini. O*NET® adalah merek
              terdaftar USDOL/ETA.
            </p>
          ) : (
            <p>
              Titles, alternative names and selected skill and activity ratings
              come from the{" "}
              <a href="https://www.onetcenter.org/database.html">
                O*NET® 31.1 Database
              </a>{" "}
              by the{" "}
              <a href="https://www.dol.gov/agencies/eta">
                U.S. Department of Labor, Employment and Training Administration
              </a>{" "}
              (USDOL/ETA), under{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/">
                CC BY 4.0
              </a>
              . NewSystem selected highlights, added local search terms and
              wrote structured workflow prompts. USDOL/ETA has not approved,
              endorsed or tested these changes. O*NET® is a trademark of
              USDOL/ETA.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
