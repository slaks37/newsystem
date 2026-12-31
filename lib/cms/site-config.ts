import { cache } from "react";
import { eq, sql } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";
import { auditLogs, siteSettings } from "@/lib/db/schema";
import {
  WEBSITE_CONFIG_KEY,
  mergeWebsiteConfig,
  websiteConfigSchema,
  type PageCopyFields,
  type WebsiteConfig,
} from "./site-config-schema";

export * from "./site-config-schema";

export const getWebsiteConfig = cache(async (): Promise<WebsiteConfig> => {
  // Next build workers must not race to initialize one embedded database.
  // Public pages resolve CMS settings and locale per request.
  if (process.env.NEXT_PHASE === "phase-production-build")
    return mergeWebsiteConfig(null);
  try {
    await ensureDatabaseInitialized();
    const db = getDatabase();
    const [row] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, WEBSITE_CONFIG_KEY))
      .limit(1);

    let legacyCopy: Partial<PageCopyFields> | null = null;
    try {
      const legacyResult = await db.execute(
        sql`select value from ns_pages where id = 1 limit 1`,
      );
      const first = legacyResult.rows[0] as
        { value?: Partial<PageCopyFields> } | undefined;
      if (first?.value) legacyCopy = first.value;
    } catch {
      // ns_pages is optional
    }

    return mergeWebsiteConfig(
      (row?.value as Partial<WebsiteConfig> | undefined) ?? null,
      legacyCopy,
    );
  } catch {
    return mergeWebsiteConfig(null);
  }
});

export async function saveWebsiteConfig(
  input: unknown,
  actor: { userId: string; email: string },
): Promise<WebsiteConfig> {
  const parsed = websiteConfigSchema.parse(input);
  const merged = mergeWebsiteConfig(parsed as Partial<WebsiteConfig>);

  await ensureDatabaseInitialized();
  const db = getDatabase();

  const existing = await db
    .select({ key: siteSettings.key })
    .from(siteSettings)
    .where(eq(siteSettings.key, WEBSITE_CONFIG_KEY))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(siteSettings)
      .set({ value: merged, updatedAt: new Date() })
      .where(eq(siteSettings.key, WEBSITE_CONFIG_KEY));
  } else {
    await db.insert(siteSettings).values({
      key: WEBSITE_CONFIG_KEY,
      value: merged,
    });
  }

  // Keep legacy ns_pages synchronized with English copy for backwards compatibility
  try {
    await db.execute(
      sql`insert into ns_pages values (1, ${JSON.stringify(merged.copy.en)}::jsonb) on conflict(id) do update set value = excluded.value`,
    );
  } catch {
    // Non-fatal if ns_pages is unavailable
  }

  await db.insert(auditLogs).values({
    id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    userId: actor.userId,
    userEmail: actor.email,
    action: "WEBSITE_CONFIG_UPDATED",
    targetType: "WEBSITE_CONFIG",
    targetId: WEBSITE_CONFIG_KEY,
    notes: `Konfigurasi website (logo, robot, bahasa, menu, footer, SEO) diperbarui oleh ${actor.email}`,
    metadata: {
      siteName: merged.branding.siteName,
      heroMode: merged.heroVisual.mode,
      autoDetectByIp: merged.language.autoDetectByIp,
      menuCount: merged.navigation.items.length,
      seoPageCount: Object.keys(merged.seoPages).length,
    },
  });

  return merged;
}
