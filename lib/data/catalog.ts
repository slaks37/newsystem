import type { Agent } from "./agents";
import { localizeAgent } from "./agents-id";
import {
  buildReadyPrompt,
  getCategoryLabel,
  getOpcDivisionLabel,
} from "./prompt-library";
import type { Locale } from "@/lib/i18n/locale";
import type { CardInfo } from "@/components/toolkit/Library";
const keywords: Record<string, string> = {
  "pricing-strategy": "harga jual penetapan tarif",
  "unit-economics-calculator": "bep break even hpp modal",
  "shift-handover": "serah terima pergantian sif shift",
  "employee-onboarding": "karyawan baru orientasi onboarding",
  "meeting-assistant": "risalah meeting minutes notulensi rapat",
  "ai-assisted-prototype-builder": "aplikasi prototipe prototype",
  "sales-negotiation-simulator": "sales negosiasi jual beli",
  "spreadsheet-coach": "excel rumus spreadsheet sheets",
  "operations-sop-writer": "prosedur standar sop",
  "recruitment-planner": "rekrutmen perekrutan lowongan kerja",
  "structured-interview-designer": "wawancara kandidat",
  "warehouse-reconciliation": "stok opname stock opname gudang persediaan",

  "attendance-reconciliation": "absensi kehadiran lembur",
  "payroll-review": "gaji penggajian",
  "training-needs-analyst": "pelatihan",

  "purchase-request-planner": "pengadaan pembelian",
  "dispatch-coordinator": "pengiriman logistik",
  "goods-receiving": "penerimaan barang gudang",
};

export function cardFor(raw: Agent, locale: Locale): CardInfo {
  const a = localizeAgent(raw, locale);
  const { slug, name, summary, category, opc } = a;
  return {
    slug,
    name,
    summary,
    category,
    opc,
    text: buildReadyPrompt(raw, {}, locale),
  };
}
export function matchAgent(a: Agent, q: string) {
  if (!q) return true;
  const local = localizeAgent(a, "id");
  const words = [
    a.name,
    a.summary,
    a.category,
    getCategoryLabel(a.category, "id"),
    getCategoryLabel(a.category, "en"),
    local.name,
    local.summary,
    a.opc
      ? "OPC " +
        a.opc.division +
        " " +
        getOpcDivisionLabel(a.opc.division, "id")
      : "",
    keywords[a.slug],
    a.category === "HR" ? "human resources hrd personalia sdm" : "",
    ...a.paths.map((p) => p.focus),
    ...local.paths.map((p) => p.focus),
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((w) =>
      w.length < 3
        ? words.split(/[^\p{L}\p{N}]+/u).includes(w)
        : words.includes(w),
    );
}
export type DirectoryParams = {
  category?: string;
  q?: string;
  page?: string;
  family?: string;
  track?: string;
  division?: string;
  sort?: string;
};
export function param(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 100) : "";
}
export function pageSlice<T>(items: T[], page: unknown, limit = 12) {
  const total = items.length,
    last = Math.max(1, Math.ceil(total / limit)),
    current = Math.max(
      1,
      Math.min(last, /^\d+$/.test(param(page)) ? Number(page) : 1),
    );
  const start = (current - 1) * limit;
  return {
    items: items.slice(start, start + limit),
    total,
    last,
    current,
    start,
  };
}
export function urlFor(path: string, filters: DirectoryParams) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(filters))
    if (v && !(k === "page" && v === "1")) params.set(k, v);
  return path + (params.size ? "?" + params.toString() : "");
}
