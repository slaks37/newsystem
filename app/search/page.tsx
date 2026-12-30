import { QueryBox } from "@/components/toolkit/QueryBox";
import { status } from "@/lib/cms/provider";
import { meta } from "@/lib/data/toolkit-seo";
export const dynamic = "force-dynamic";
export const metadata = meta(
  "/search",
  "Search AI agents, professions and articles",
  "Search the NewSystem catalog with a question in English or Indonesian. Find an agent, compare skill counts and explore articles.",
);
export default async function SearchPage() {
  return (
    <section className="ns ns-wrap ns-page">
      <h1>Ask the catalog</h1>
      <p>
        Search agents, professions and articles in English or Indonesian. Ask
        for a task, a job title or a count.
      </p>
      <QueryBox ai={(await status()).search} />
    </section>
  );
}
