import fs from "fs/promises";
import path from "path";
import os from "os";

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  ".pdf",
  ".docx",
  ".doc",
  ".xlsx",
  ".xls",
  ".csv",
  ".txt",
  ".md",
  ".json",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
]);

export const ALLOWED_UPLOAD_MIMES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "text/csv",
  "text/plain",
  "text/markdown",
  "application/json",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/octet-stream",
]);

export interface UploadValidationResult {
  valid: boolean;
  error?: string;
  ext?: string;
  safeFilename?: string;
}

export function validateUploadedFile(
  originalName: string,
  mimeType: string,
  size: number
): UploadValidationResult {
  if (!originalName || typeof originalName !== "string") {
    return { valid: false, error: "Filename is required." };
  }
  if (size <= 0) {
    return { valid: false, error: "Uploaded file is empty." };
  }
  if (size > MAX_UPLOAD_BYTES) {
    return { valid: false, error: `File exceeds the ${MAX_UPLOAD_BYTES / (1024 * 1024)} MB maximum size limit.` };
  }

  const ext = path.extname(originalName).toLowerCase();
  if (!ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      error: `Unsupported file type (${ext || "unknown"}). Allowed: PDF, DOCX, XLSX, CSV, TXT, MD, JSON, PNG, JPG, WEBP.`,
    };
  }

  const normalizedMime = (mimeType || "application/octet-stream").toLowerCase().split(";")[0].trim();
  if (normalizedMime && !ALLOWED_UPLOAD_MIMES.has(normalizedMime)) {
    return {
      valid: false,
      error: `Unsupported MIME type (${normalizedMime}).`,
    };
  }

  const base = path
    .basename(originalName, ext)
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 80) || "document";
  const safeFilename = `${base}_${Date.now()}${ext}`;

  return { valid: true, ext, safeFilename };
}

export async function getPrivateUploadDir(
  organizationId: string,
  projectId: string
): Promise<string> {
  const safeOrg = organizationId.replace(/[^a-zA-Z0-9_-]/g, "");
  const safeProj = projectId.replace(/[^a-zA-Z0-9_-]/g, "");
  const primary = path.join(process.cwd(), ".data", "uploads", safeOrg, safeProj);
  try {
    await fs.mkdir(primary, { recursive: true });
    return primary;
  } catch {
    const fallback = path.join(os.tmpdir(), "newsystem-uploads", safeOrg, safeProj);
    await fs.mkdir(fallback, { recursive: true });
    return fallback;
  }
}

export function extractPlainTextFromBuffer(buffer: Buffer, ext: string): string {
  const lower = ext.toLowerCase();
  if (lower === ".txt" || lower === ".md" || lower === ".csv" || lower === ".json") {
    return buffer.toString("utf8").slice(0, 50000);
  }
  // For binary formats (.pdf, .docx, .xlsx, images), extract any printable ASCII/UTF-8 runs
  // honestly without fabricating content; full OCR/multimodal parsing occurs when an AI provider key is configured.
  if (lower === ".pdf") {
    const raw = buffer.toString("latin1");
    const matches = raw.match(/\(([^()\\]{4,200})\)/g);
    if (matches && matches.length > 0) {
      return matches
        .slice(0, 400)
        .map((m) => m.slice(1, -1).replace(/[^\x20-\x7E]/g, " "))
        .join(" ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 20000);
    }
  }
  return "";
}
