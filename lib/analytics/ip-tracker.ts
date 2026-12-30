import crypto from "node:crypto";
import { sql } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { ensureDatabaseInitialized } from "@/lib/db/init";

export type AnalyticsEventType =
  | "page_view"
  | "prompt_open"
  | "prompt_copy"
  | "prompt_download"
  | "ai_launch"
  | "search";

export const APP_USAGE_EVENTS: readonly AnalyticsEventType[] = [
  "prompt_copy",
  "prompt_download",
  "ai_launch",
  "search",
] as const;

export function detectDeviceType(
  userAgent: string | null | undefined,
): "desktop" | "mobile" | "tablet" | "bot" {
  const ua = (userAgent || "").toLowerCase();
  if (
    !ua ||
    /(bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|curl|wget|python|headless|lighthouse|uptime|monitor)/i.test(
      ua,
    )
  ) {
    return "bot";
  }
  if (/(ipad|tablet|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return "tablet";
  }
  if (/(mobile|iphone|ipod|android|blackberry|opera mini|iemobile)/i.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

export function hashIp(ip: string): string {
  const salt = process.env.CMS_JWT_SECRET || "newsystem_analytics_salt_v1";
  return crypto
    .createHmac("sha256", salt)
    .update(ip.trim().toLowerCase())
    .digest("hex")
    .slice(0, 32);
}

export function normalizeIp(raw: string | null | undefined): string {
  if (!raw) return "unknown";
  return raw.replace(/^::ffff:/i, "").trim().slice(0, 64) || "unknown";
}

export async function recordAnalyticsEvent(input: {
  ipAddress: string;
  countryCode?: string | null;
  locale?: string | null;
  eventType: AnalyticsEventType;
  path: string;
  targetSlug?: string | null;
  userAgent?: string | null;
  referrer?: string | null;
}): Promise<void> {
  try {
    await ensureDatabaseInitialized();
    const db = getDatabase();
    const ip = normalizeIp(input.ipAddress);
    const ipHash = hashIp(ip);
    const device = detectDeviceType(input.userAgent);
    const safePath = (input.path || "/").slice(0, 300);
    const safeSlug = input.targetSlug ? input.targetSlug.slice(0, 200) : null;
    const safeCountry = input.countryCode
      ? input.countryCode.trim().toUpperCase().slice(0, 8)
      : null;
    const safeLocale = input.locale ? input.locale.slice(0, 8) : null;
    const safeReferrer = input.referrer ? input.referrer.slice(0, 300) : null;
    const id = `evt_${Date.now()}_${crypto.randomBytes(5).toString("hex")}`;

    await db.execute(sql`
      INSERT INTO ns_analytics_events (
        id, ip_address, ip_hash, country_code, locale,
        event_type, path, target_slug, device_type, referrer
      ) VALUES (
        ${id}, ${ip}, ${ipHash}, ${safeCountry}, ${safeLocale},
        ${input.eventType}, ${safePath}, ${safeSlug}, ${device}, ${safeReferrer}
      )
    `);
  } catch (err) {
    // Non-blocking: never break user requests if analytics DB write fails
    console.warn("Analytics track skipped:", err instanceof Error ? err.message : err);
  }
}

export interface AnalyticsSummary {
  rangeDays: number | "all";
  kpis: {
    uniqueVisitorsToday: number;
    uniqueVisitorsRange: number;
    uniqueVisitorsAllTime: number;
    uniqueAppUsersToday: number;
    uniqueAppUsersRange: number;
    uniqueAppUsersAllTime: number;
    totalPageViewsRange: number;
    totalPromptCopiesRange: number;
    totalPromptDownloadsRange: number;
    totalAiLaunchesRange: number;
    totalSearchesRange: number;
    botEventsFiltered: number;
  };
  dailyTrend: Array<{
    day: string;
    uniqueVisitors: number;
    uniqueAppUsers: number;
    pageViews: number;
    appActions: number;
  }>;
  countries: Array<{
    countryCode: string;
    uniqueVisitors: number;
    uniqueAppUsers: number;
    events: number;
  }>;
  devices: Array<{
    deviceType: string;
    uniqueVisitors: number;
    events: number;
  }>;
  topPrompts: Array<{
    slug: string;
    uniqueUsers: number;
    copies: number;
    downloads: number;
    aiLaunches: number;
    totalUses: number;
  }>;
  topPages: Array<{
    path: string;
    uniqueVisitors: number;
    views: number;
  }>;
  recentVisitors: Array<{
    ipAddress: string;
    countryCode: string;
    locale: string;
    deviceType: string;
    visitCount: number;
    appActionCount: number;
    lastPath: string;
    lastPrompt: string | null;
    lastSeen: string;
  }>;
}

export async function getAnalyticsSummary(
  rangeDays: number | "all" = 30,
): Promise<AnalyticsSummary> {
  const empty: AnalyticsSummary = {
    rangeDays,
    kpis: {
      uniqueVisitorsToday: 0,
      uniqueVisitorsRange: 0,
      uniqueVisitorsAllTime: 0,
      uniqueAppUsersToday: 0,
      uniqueAppUsersRange: 0,
      uniqueAppUsersAllTime: 0,
      totalPageViewsRange: 0,
      totalPromptCopiesRange: 0,
      totalPromptDownloadsRange: 0,
      totalAiLaunchesRange: 0,
      totalSearchesRange: 0,
      botEventsFiltered: 0,
    },
    dailyTrend: [],
    countries: [],
    devices: [],
    topPrompts: [],
    topPages: [],
    recentVisitors: [],
  };

  try {
    await ensureDatabaseInitialized();
    const db = getDatabase();

    const cutoff =
      rangeDays === "all"
        ? new Date(0)
        : new Date(Date.now() - Math.max(1, rangeDays) * 24 * 60 * 60 * 1000);
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);

    const kpiRes = await db.execute(sql`
      SELECT
        COUNT(DISTINCT CASE WHEN device_type <> 'bot' AND created_at >= ${todayStart} THEN ip_hash END)::int AS unique_visitors_today,
        COUNT(DISTINCT CASE WHEN device_type <> 'bot' AND created_at >= ${cutoff} THEN ip_hash END)::int AS unique_visitors_range,
        COUNT(DISTINCT CASE WHEN device_type <> 'bot' THEN ip_hash END)::int AS unique_visitors_all,
        COUNT(DISTINCT CASE WHEN device_type <> 'bot' AND event_type IN ('prompt_copy','prompt_download','ai_launch','search') AND created_at >= ${todayStart} THEN ip_hash END)::int AS unique_app_users_today,
        COUNT(DISTINCT CASE WHEN device_type <> 'bot' AND event_type IN ('prompt_copy','prompt_download','ai_launch','search') AND created_at >= ${cutoff} THEN ip_hash END)::int AS unique_app_users_range,
        COUNT(DISTINCT CASE WHEN device_type <> 'bot' AND event_type IN ('prompt_copy','prompt_download','ai_launch','search') THEN ip_hash END)::int AS unique_app_users_all,
        COUNT(CASE WHEN device_type <> 'bot' AND event_type = 'page_view' AND created_at >= ${cutoff} THEN 1 END)::int AS total_page_views,
        COUNT(CASE WHEN device_type <> 'bot' AND event_type = 'prompt_copy' AND created_at >= ${cutoff} THEN 1 END)::int AS total_prompt_copies,
        COUNT(CASE WHEN device_type <> 'bot' AND event_type = 'prompt_download' AND created_at >= ${cutoff} THEN 1 END)::int AS total_prompt_downloads,
        COUNT(CASE WHEN device_type <> 'bot' AND event_type = 'ai_launch' AND created_at >= ${cutoff} THEN 1 END)::int AS total_ai_launches,
        COUNT(CASE WHEN device_type <> 'bot' AND event_type = 'search' AND created_at >= ${cutoff} THEN 1 END)::int AS total_searches,
        COUNT(CASE WHEN device_type = 'bot' AND created_at >= ${cutoff} THEN 1 END)::int AS bot_events
      FROM ns_analytics_events
    `);

    const k = (kpiRes.rows[0] || {}) as Record<string, number>;

    const trendCutoff = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
    const trendRes = await db.execute(sql`
      SELECT
        TO_CHAR(created_at, 'YYYY-MM-DD') AS day,
        COUNT(DISTINCT ip_hash)::int AS unique_visitors,
        COUNT(DISTINCT CASE WHEN event_type IN ('prompt_copy','prompt_download','ai_launch','search') THEN ip_hash END)::int AS unique_app_users,
        COUNT(CASE WHEN event_type = 'page_view' THEN 1 END)::int AS page_views,
        COUNT(CASE WHEN event_type IN ('prompt_copy','prompt_download','ai_launch','search') THEN 1 END)::int AS app_actions
      FROM ns_analytics_events
      WHERE device_type <> 'bot' AND created_at >= ${trendCutoff}
      GROUP BY TO_CHAR(created_at, 'YYYY-MM-DD')
      ORDER BY day ASC
    `);

    const countriesRes = await db.execute(sql`
      SELECT
        COALESCE(NULLIF(country_code, ''), 'UNKNOWN') AS country_code,
        COUNT(DISTINCT ip_hash)::int AS unique_visitors,
        COUNT(DISTINCT CASE WHEN event_type IN ('prompt_copy','prompt_download','ai_launch','search') THEN ip_hash END)::int AS unique_app_users,
        COUNT(*)::int AS events
      FROM ns_analytics_events
      WHERE device_type <> 'bot' AND created_at >= ${cutoff}
      GROUP BY COALESCE(NULLIF(country_code, ''), 'UNKNOWN')
      ORDER BY unique_visitors DESC, events DESC
      LIMIT 15
    `);

    const devicesRes = await db.execute(sql`
      SELECT
        device_type,
        COUNT(DISTINCT ip_hash)::int AS unique_visitors,
        COUNT(*)::int AS events
      FROM ns_analytics_events
      WHERE device_type <> 'bot' AND created_at >= ${cutoff}
      GROUP BY device_type
      ORDER BY unique_visitors DESC
    `);

    const topPromptsRes = await db.execute(sql`
      SELECT
        target_slug AS slug,
        COUNT(DISTINCT ip_hash)::int AS unique_users,
        COUNT(CASE WHEN event_type = 'prompt_copy' THEN 1 END)::int AS copies,
        COUNT(CASE WHEN event_type = 'prompt_download' THEN 1 END)::int AS downloads,
        COUNT(CASE WHEN event_type = 'ai_launch' THEN 1 END)::int AS ai_launches,
        COUNT(*)::int AS total_uses
      FROM ns_analytics_events
      WHERE device_type <> 'bot'
        AND created_at >= ${cutoff}
        AND target_slug IS NOT NULL
        AND event_type IN ('prompt_copy','prompt_download','ai_launch','prompt_open')
      GROUP BY target_slug
      ORDER BY total_uses DESC, unique_users DESC
      LIMIT 15
    `);

    const topPagesRes = await db.execute(sql`
      SELECT
        path,
        COUNT(DISTINCT ip_hash)::int AS unique_visitors,
        COUNT(*)::int AS views
      FROM ns_analytics_events
      WHERE device_type <> 'bot'
        AND created_at >= ${cutoff}
        AND event_type = 'page_view'
      GROUP BY path
      ORDER BY unique_visitors DESC, views DESC
      LIMIT 12
    `);

    const recentVisitorsRes = await db.execute(sql`
      SELECT
        ip_address,
        COALESCE(MAX(NULLIF(country_code, '')), 'UNKNOWN') AS country_code,
        COALESCE(MAX(NULLIF(locale, '')), '-') AS locale,
        MAX(device_type) AS device_type,
        COUNT(CASE WHEN event_type = 'page_view' THEN 1 END)::int AS visit_count,
        COUNT(CASE WHEN event_type IN ('prompt_copy','prompt_download','ai_launch','search') THEN 1 END)::int AS app_action_count,
        (ARRAY_AGG(path ORDER BY created_at DESC))[1] AS last_path,
        (ARRAY_AGG(target_slug ORDER BY created_at DESC) FILTER (WHERE target_slug IS NOT NULL))[1] AS last_prompt,
        MAX(created_at) AS last_seen
      FROM ns_analytics_events
      WHERE device_type <> 'bot' AND created_at >= ${cutoff}
      GROUP BY ip_hash, ip_address
      ORDER BY MAX(created_at) DESC
      LIMIT 30
    `);

    return {
      rangeDays,
      kpis: {
        uniqueVisitorsToday: Number(k.unique_visitors_today || 0),
        uniqueVisitorsRange: Number(k.unique_visitors_range || 0),
        uniqueVisitorsAllTime: Number(k.unique_visitors_all || 0),
        uniqueAppUsersToday: Number(k.unique_app_users_today || 0),
        uniqueAppUsersRange: Number(k.unique_app_users_range || 0),
        uniqueAppUsersAllTime: Number(k.unique_app_users_all || 0),
        totalPageViewsRange: Number(k.total_page_views || 0),
        totalPromptCopiesRange: Number(k.total_prompt_copies || 0),
        totalPromptDownloadsRange: Number(k.total_prompt_downloads || 0),
        totalAiLaunchesRange: Number(k.total_ai_launches || 0),
        totalSearchesRange: Number(k.total_searches || 0),
        botEventsFiltered: Number(k.bot_events || 0),
      },
      dailyTrend: trendRes.rows.map((r) => {
        const row = r as Record<string, unknown>;
        return {
          day: String(row.day || ""),
          uniqueVisitors: Number(row.unique_visitors || 0),
          uniqueAppUsers: Number(row.unique_app_users || 0),
          pageViews: Number(row.page_views || 0),
          appActions: Number(row.app_actions || 0),
        };
      }),
      countries: countriesRes.rows.map((r) => {
        const row = r as Record<string, unknown>;
        return {
          countryCode: String(row.country_code || "UNKNOWN"),
          uniqueVisitors: Number(row.unique_visitors || 0),
          uniqueAppUsers: Number(row.unique_app_users || 0),
          events: Number(row.events || 0),
        };
      }),
      devices: devicesRes.rows.map((r) => {
        const row = r as Record<string, unknown>;
        return {
          deviceType: String(row.device_type || "desktop"),
          uniqueVisitors: Number(row.unique_visitors || 0),
          events: Number(row.events || 0),
        };
      }),
      topPrompts: topPromptsRes.rows.map((r) => {
        const row = r as Record<string, unknown>;
        return {
          slug: String(row.slug || ""),
          uniqueUsers: Number(row.unique_users || 0),
          copies: Number(row.copies || 0),
          downloads: Number(row.downloads || 0),
          aiLaunches: Number(row.ai_launches || 0),
          totalUses: Number(row.total_uses || 0),
        };
      }),
      topPages: topPagesRes.rows.map((r) => {
        const row = r as Record<string, unknown>;
        return {
          path: String(row.path || "/"),
          uniqueVisitors: Number(row.unique_visitors || 0),
          views: Number(row.views || 0),
        };
      }),
      recentVisitors: recentVisitorsRes.rows.map((r) => {
        const row = r as Record<string, unknown>;
        return {
          ipAddress: String(row.ip_address || "unknown"),
          countryCode: String(row.country_code || "UNKNOWN"),
          locale: String(row.locale || "-"),
          deviceType: String(row.device_type || "desktop"),
          visitCount: Number(row.visit_count || 0),
          appActionCount: Number(row.app_action_count || 0),
          lastPath: String(row.last_path || "/"),
          lastPrompt: row.last_prompt ? String(row.last_prompt) : null,
          lastSeen: row.last_seen
            ? new Date(String(row.last_seen)).toISOString()
            : new Date().toISOString(),
        };
      }),
    };
  } catch (err) {
    console.error("Failed to compute analytics summary:", err);
    return empty;
  }
}
