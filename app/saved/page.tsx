import { Library } from "@/components/toolkit/Library";
import { readCatalog } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return resolvePageMetadata("/saved", {
    title: "Saved AI agents",
    noIndex: true,
  });
}

export default async function Saved() {
  const [agents, config] = await Promise.all([
    readCatalog(),
    getWebsiteConfig(),
  ]);
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";

  return (
    <section className="ns ns-wrap ns-page">
      <h1>{isId ? "Agen tersimpan" : "Saved agents"}</h1>
      <p>
        {isId
          ? "Daftar bookmark Anda tersimpan di peramban ini."
          : "Your bookmarks stay in this browser."}
      </p>
      <Library mode="saved" items={agents} locale={locale} />
    </section>
  );
}
