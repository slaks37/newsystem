import { Saved as SavedList } from "@/components/toolkit/Library";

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
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";

  return (
    <section className="ns ns-wrap ns-page wk-saved">
      <h1>{isId ? "Agen tersimpan" : "Saved agents"}</h1>
      <p>
        {isId
          ? "Agen yang Anda tandai di perangkat ini."
          : "Your bookmarks stay in this browser."}
      </p>
      <SavedList locale={locale} />
    </section>
  );
}
