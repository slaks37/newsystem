import Image from "next/image";
import { QueryBox } from "@/components/toolkit/QueryBox";
import { status } from "@/lib/cms/provider";
import { getWebsiteConfig, getLocalizedPageCopy } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  return resolvePageMetadata("/search", {
    title: isId
      ? "Cari AI Agents, Profesi, dan Artikel"
      : "Search AI agents, professions and articles",
    description: isId
      ? "Cari katalog NewSystem dengan pertanyaan dalam Bahasa Indonesia atau Inggris. Temukan agent, profesi, dan artikel."
      : "Search the NewSystem catalog with a question in English or Indonesian. Find an agent, compare skill counts and explore articles.",
    locale,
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
    <section className="ns ns-wrap ns-page wk-query">
      <Image unoptimized width={100} height={100} alt="" src="/team/4.webp" />
      <h1>{copy.searchTitle}</h1>
      <p>{copy.searchIntro}</p>
      <QueryBox ai={providerStatus.search} locale={locale} />
    </section>
  );
}
