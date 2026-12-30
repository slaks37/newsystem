import { NextRequest } from "next/server";

/**
 * Verifies that a mutating browser request originates from the same host/origin (CSRF mitigation).
 * Allows non-browser server-to-server requests that omit both Origin and Referer headers
 * (e.g., Bearer-authenticated automation APIs or internal tests), while blocking mismatched origins.
 */
export function verifySameOrigin(req: NextRequest): {
  ok: boolean;
  reason?: string;
} {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const host =
    req.headers.get("x-forwarded-host") || req.headers.get("host") || "";

  if (!origin && !referer) {
    return { ok: true };
  }

  const allowedHosts = new Set<string>();
  if (host) allowedHosts.add(host.toLowerCase());

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    try {
      const parsed = new URL(siteUrl);
      allowedHosts.add(parsed.host.toLowerCase());
      allowedHosts.add(`cms.${parsed.host.toLowerCase()}`);
    } catch {
      // Ignore malformed env
    }
  }

  const checkUrlHost = (raw: string): boolean => {
    try {
      const u = new URL(raw);
      const h = u.host.toLowerCase();
      if (allowedHosts.has(h)) return true;
      // Allow cms.* subdomain of the same base domain
      if (host && (h === `cms.${host.toLowerCase()}` || host.toLowerCase() === `cms.${h}`)) {
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  if (origin && !checkUrlHost(origin)) {
    return { ok: false, reason: "Origin mismatch" };
  }

  if (!origin && referer && !checkUrlHost(referer)) {
    return { ok: false, reason: "Referer mismatch" };
  }

  return { ok: true };
}

/**
 * Inspects uploaded SVG content to block script execution, event handlers, or dangerous URIs (Stored XSS defense).
 */
export function isSafeSvgContent(svgText: string): boolean {
  const lower = svgText.toLowerCase();
  const forbiddenPatterns = [
    /<script[\s>]/i,
    /<foreignobject[\s>]/i,
    /<iframe[\s>]/i,
    /<object[\s>]/i,
    /<embed[\s>]/i,
    /\bon[a-z]+\s*=/i,
    /javascript\s*:/i,
    /vbscript\s*:/i,
    /data\s*:\s*text\/html/i,
  ];
  return !forbiddenPatterns.some((re) => re.test(lower));
}

/**
 * Checks basic file signature (magic bytes) for common image/PDF uploads to prevent spoofed file extensions.
 */
export function verifyFileMagicBytes(ext: string, buf: Buffer): boolean {
  if (buf.length < 4) return false;
  switch (ext) {
    case ".png":
      return (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      );
    case ".jpg":
    case ".jpeg":
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case ".gif":
      return (
        buf[0] === 0x47 &&
        buf[1] === 0x49 &&
        buf[2] === 0x46 &&
        buf[3] === 0x38
      );
    case ".webp":
      return (
        buf.length >= 12 &&
        buf.subarray(0, 4).toString("ascii") === "RIFF" &&
        buf.subarray(8, 12).toString("ascii") === "WEBP"
      );
    case ".pdf":
      return buf.subarray(0, 4).toString("ascii") === "%PDF";
    case ".ico":
      return (
        (buf[0] === 0x00 && buf[1] === 0x00 && buf[2] === 0x01 && buf[3] === 0x00) ||
        (buf[0] === 0x89 && buf[1] === 0x50)
      );
    case ".svg": {
      const text = buf.toString("utf8");
      return text.includes("<svg") && isSafeSvgContent(text);
    }
    case ".avif":
      return buf.length >= 12 && buf.subarray(4, 8).toString("ascii") === "ftyp";
    default:
      return false;
  }
}
