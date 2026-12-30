import { pageCopy } from "@/lib/cms/store";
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
  const copy = await pageCopy();
  return (
    <section className="ns ns-wrap ns-page">
      <h1>{copy.searchTitle}</h1>
      <p>{copy.searchIntro}</p>
      <QueryBox ai={(await status()).search} />
    </section>
  );
}
