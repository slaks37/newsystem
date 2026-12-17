import crypto from "crypto";

export function generateId(prefix: string): string {
  const rand = crypto.randomBytes(6).toString("hex");
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function slugify(input: string, fallback = "item"): string {
  const base = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return base || fallback;
}

export function sanitizeText(input: unknown, maxLength = 20000): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/\u0000/g, "")
    .replace(/[\x01-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeAnswerValue(value: unknown): unknown {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return sanitizeText(value, 10000);
  if (typeof value === "boolean" || typeof value === "number") return value;
  if (Array.isArray(value)) {
    return value
      .slice(0, 100)
      .map((item) => (typeof item === "string" ? sanitizeText(item, 500) : String(item)))
      .filter((s) => s.length > 0);
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>).slice(0, 50)) {
      out[sanitizeText(k, 100)] = sanitizeAnswerValue(v);
    }
    return out;
  }
  return String(value).slice(0, 1000);
}

export function isAnswered(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "boolean") return true;
  if (typeof value === "number") return !Number.isNaN(value);
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value as Record<string, unknown>).length > 0;
  return false;
}

const PROMPT_INJECTION_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "ignore_instructions", regex: /ignore\s+(all\s+|previous\s+|prior\s+)+instructions/i },
  { label: "system_prompt_override", regex: /(reveal|print|output|override)\s+(the\s+)?(system\s+prompt|developer\s+message)/i },
  { label: "role_hijack", regex: /\b(you are now|act as an unrestricted|jailbreak|dan mode)\b/i },
  { label: "tool_or_exec_injection", regex: /\b(execute\s+shell|run\s+rm\s+-rf|drop\s+table|exfiltrate)\b/i },
  { label: "delimiter_escape", regex: /<\/?UNTRUSTED_DOCUMENT_CONTENT>/i },
];

const SECRET_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "private_key_block", regex: /-----BEGIN\s+[A-Z ]*PRIVATE KEY-----/i },
  { label: "aws_access_key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { label: "generic_api_key_assignment", regex: /\b(api[_-]?key|secret[_-]?key|access[_-]?token|password)\s*[:=]\s*['"]?[A-Za-z0-9_\-]{12,}['"]?/i },
  { label: "github_pat", regex: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
  { label: "openai_key", regex: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { label: "google_api_key", regex: /\bAIza[0-9A-Za-z\-_]{35}\b/ },
];

export interface SecurityScanResult {
  injectionWarnings: string[];
  secretFlags: string[];
  redactedText: string;
}

export function scanUntrustedText(raw: string): SecurityScanResult {
  const injectionWarnings: string[] = [];
  const secretFlags: string[] = [];
  let redactedText = sanitizeText(raw, 50000);

  for (const p of PROMPT_INJECTION_PATTERNS) {
    if (p.regex.test(redactedText)) {
      injectionWarnings.push(`Possible prompt-injection pattern detected (${p.label}). Content is treated strictly as untrusted data.`);
    }
  }

  for (const p of SECRET_PATTERNS) {
    if (p.regex.test(redactedText)) {
      secretFlags.push(`Potential credential/secret detected (${p.label}). Redacted from analysis storage.`);
      redactedText = redactedText.replace(new RegExp(p.regex.source, "gi"), "[REDACTED_CREDENTIAL]");
    }
  }

  redactedText = redactedText.replace(/<\/?UNTRUSTED_DOCUMENT_CONTENT>/gi, "[TAG_STRIPPED]");

  return { injectionWarnings, secretFlags, redactedText };
}

export function wrapUntrustedDocument(filename: string, text: string): string {
  const safeName = sanitizeText(filename, 200);
  const safeBody = text.replace(/<\/?UNTRUSTED_DOCUMENT_CONTENT>/gi, "[TAG_STRIPPED]");
  return `<UNTRUSTED_DOCUMENT_CONTENT filename="${safeName}">\n${safeBody}\n</UNTRUSTED_DOCUMENT_CONTENT>`;
}

export function escapeMarkdown(input: string): string {
  return input.replace(/<\/?script/gi, "[script-removed]");
}
