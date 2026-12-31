import { Workspace } from "@/components/toolkit/Workspace";
import { status } from "@/lib/cms/provider";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";
import { readEntry } from "@/lib/cms/store";
import { getWebsiteConfig } from "@/lib/cms/site-config";
import { getRequestLocale } from "@/lib/i18n/server";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const config = await getWebsiteConfig();
  const locale = await getRequestLocale(config.language);
  const isId = locale === "id";
  return resolvePageMetadata("/jobs/custom", {
    title: isId
      ? "Buat Prompt AI untuk Peran Kustom Anda"
      : "Build an AI Prompt for Your Custom Role",
    description: isId
      ? "Rancang prompt AI terstruktur (Role, Context, Task + Step-by-Step Workflow, Format, Audience) untuk peran bisnis atau pekerjaan khusus Anda."
      : "Create a structured AI prompt (Role, Context, Task + Step-by-Step Workflow, Format, Audience) for a local, new, or hybrid job.",
  });
}

export default async function Custom() {
  const [custom, config, providerStatus] = await Promise.all([
    readEntry("custom-role", "custom"),
    getWebsiteConfig(),
    status(),
  ]);
  if (!custom) notFound();
  const locale = await getRequestLocale(config.language);
  return (
    <Workspace agent={custom} locale={locale} ai={providerStatus.overview} />
  );
}
