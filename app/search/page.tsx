import { QueryBox } from "@/components/toolkit/QueryBox";
import { status } from "@/lib/cms/provider";
import {
  getWebsiteConfig,
  getLocalizedPageCopy,
} from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return resolvePageMetadata("/search", {
    title: "Search AI agents, professions and articles",
    description:
      "Search the NewSystem catalog with a question in English or Indonesian. Find an agent, compare skill counts and explore articles.",
  });
}

export default async function SearchPage() {
  const [config, providerStatus] = await Promise.all([
    getWebsiteConfig(),
    status(),
  ]);
  const locale = await getRequestLocale(config.language);
  const copy = getLocalizedPageCopy(config, locale);

  return (
    <section className="ns ns-wrap ns-page">
      <h1>{copy.searchTitle}</h1>
      <p>{copy.searchIntro}</p>
      <QueryBox ai={providerStatus.search} />
    </section>
  );
}
