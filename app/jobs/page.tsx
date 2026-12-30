import Link from "next/link";
import { Search } from "lucide-react";
import { pageCopy, jobIndex } from "@/lib/cms/store";
import { searchJobs, families } from "@/lib/data/jobs";
import { meta } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  "/jobs",
  "AI Agents by Profession | 1,016 Occupations",
  "Find an interactive AI assistant by occupation, job title or code. Explore HR, operations, education, technology, logistics and more across 23 job families.",
);
type Params = Promise<{ q?: string; family?: string }>;
export default async function Jobs({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const [jobs, copy] = await Promise.all([
    jobIndex(Boolean(params.q)),
    pageCopy(),
  ]);
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const family =
    typeof params.family === "string" && Object.hasOwn(families, params.family)
      ? params.family
      : "";
  const matches = searchJobs(q, family, jobs);
  const filtered = !!(q || family);
  return (
    <section className="ns ns-wrap ns-page">
      <h1>{copy.jobs}</h1>
      <p>
        Find your role among {jobs.length.toLocaleString("en-US")} occupations
        in 23 job families. Each guide pairs your role with questions about the
        work you do. Try an English job title or an Indonesian keyword.
      </p>
      <form action="/jobs" className="ns-filter ns-jobform" key={q + family}>
        <label>
          <Search size={19} />
          <input
            name="q"
            type="search"
            maxLength={100}
            aria-label="Job title or code"
            placeholder="HR, admin gudang, kasir…"
            defaultValue={q}
          />
        </label>
        <select name="family" aria-label="Job family" defaultValue={family}>
          <option value="">All job families</option>
          {Object.entries(families).map(([id, [name]]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <button className="ns-btn ns-submit" type="submit">
          Search
        </button>
      </form>
      <div className="ns-shortcuts">
        {filtered ? (
          <>
            <strong>{matches.length} results</strong>
            <Link href="/jobs">Clear search</Link>
          </>
        ) : (
          ["HR", "Operasional", "Admin gudang", "Guru", "Kasir", "Barista"].map(
            (term) => (
              <a key={term} href={"/jobs?q=" + encodeURIComponent(term)}>
                {term}
              </a>
            ),
          )
        )}
        <Link className="ns-custom" href="/jobs/custom">
          Create a custom role ↗
        </Link>
      </div>
      {!matches.length && (
        <p>
          Try a shorter title or{" "}
          <Link href="/ai-agents-toolkit">browse by task</Link>.
        </p>
      )}
      <div className="ns-families">
        {Object.entries(families).map(([id, [name]]) => {
          const group = matches.filter((j) => j.code.startsWith(id));
          if (!group.length) return null;
          return (
            <details key={id} open={filtered}>
              <summary>
                {name} <small>{group.length}</small>
              </summary>
              <div>
                {group.map((j) => (
                  <a key={j.code} href={"/jobs/" + j.code}>
                    {j.title}
                  </a>
                ))}
              </div>
            </details>
          );
        })}
      </div>
      <section className="ns-sources" id="sources">
        <h2>About these profiles</h2>
        <p>
          Titles, alternative names and selected skill and activity ratings come
          from the{" "}
          <a href="https://www.onetcenter.org/database.html">
            O*NET® 31.1 Database
          </a>{" "}
          by the{" "}
          <a href="https://www.dol.gov/agencies/eta">
            U.S. Department of Labor, Employment and Training Administration
          </a>{" "}
          (USDOL/ETA), under{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
          This US classification includes broad groups. When ratings are
          missing, the guide asks about your duties. NewSystem selected
          highlights, added local search terms and wrote interview guides.
          USDOL/ETA has not approved, endorsed or tested these changes. O*NET®
          is a trademark of USDOL/ETA.
        </p>
        <p>
          For skill development and local task examples, we consulted the{" "}
          <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/5-region-economy-and-industry-insights/">
            World Economic Forum
          </a>{" "}
          and Jobstreet Indonesia listings for{" "}
          <a href="https://id.jobstreet.com/id/staff-rekrutmen-dan-personalia-jobs/full-time">
            HR
          </a>{" "}
          and{" "}
          <a href="https://id.jobstreet.com/id/warehouse%2Badmin-jobs">
            warehouse work
          </a>
          .
        </p>
      </section>
    </section>
  );
}
