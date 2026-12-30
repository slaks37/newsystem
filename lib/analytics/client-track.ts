"use client";

export type ClientTrackEvent =
  | "page_view"
  | "prompt_open"
  | "prompt_copy"
  | "prompt_download"
  | "ai_launch"
  | "search";

/**
 * Lightweight fire-and-forget client analytics emitter backed by /api/analytics/track (IP-deduped on server).
 */
export function trackAppEvent(params: {
  eventType: ClientTrackEvent;
  path?: string;
  targetSlug?: string;
  locale?: string;
}) {
  if (typeof window === "undefined") return;
  const path = params.path || window.location.pathname || "/";
  if (/^\/(admin|api)(\/|$)/.test(path)) return;

  const payload = JSON.stringify({
    eventType: params.eventType,
    path,
    targetSlug: params.targetSlug,
    locale: params.locale,
    referrer: document.referrer ? document.referrer.slice(0, 300) : undefined,
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/track", blob);
      return;
    }
  } catch {
    // fallback to fetch
  }

  fetch("/api/analytics/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}
