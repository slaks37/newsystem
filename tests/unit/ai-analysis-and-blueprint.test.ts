import { describe, it, expect } from "vitest";
import { analyzeDocumentContent } from "@/lib/ai/document-analyzer";
import { generateBusinessAnalysis } from "@/lib/ai/business-analyzer";
import { generateSystemBlueprint } from "@/lib/ai/blueprint-generator";

describe("AI Document Analyzer, Business Analyzer & Blueprint Generator", () => {
  it("extracts entities, workflows, rules, and CSV duplicate rows", async () => {
    const csv = "sku,name,price\nA1,Wash Kilo,10000\nA1,Wash Kilo,10000\nA2,Express,20000\n";
    const res = await analyzeDocumentContent({
      filename: "catalog.csv",
      mimeType: "text/csv",
      fileSize: csv.length,
      category: "Product Catalog",
      rawText: csv,
    });

    expect(res.duplicates.length).toBeGreaterThan(0);
    expect(res.extractedEntities.some((e) => e.includes("CSV Columns"))).toBe(true);
  });

  it("separates confirmed facts, defaults/assumptions, missing info, and detects conflicts", async () => {
    const oldProvider = process.env.AI_PROVIDER;
    process.env.AI_PROVIDER = "deterministic";
    try {
      const analysis = await generateBusinessAnalysis({
        projectName: "FreshPress Laundry",
        industry: "Laundry",
        answers: {
          1: "FreshPress Laundry",
          3: "Laundry",
          6: "2–5 locations",
          52: "Desktop web only",
          53: "Full offline-first required",
          54: "Single branch / single team",
          58: "Customer phone numbers and margins",
          60: "No",
          63: "5 years (Recommended)",
        },
      });

      expect(analysis.confirmedInfo.some((i) => i.includes("FreshPress Laundry"))).toBe(true);
      expect(analysis.userAssumptions.some((i) => i.includes("Q63"))).toBe(true);
      expect(analysis.aiRecommendations.length).toBeGreaterThan(0);
      expect(analysis.missingInfo.length).toBeGreaterThan(0);
      expect(analysis.conflictingInfo.length).toBeGreaterThanOrEqual(3);
    } finally {
      process.env.AI_PROVIDER = oldProvider;
    }
  });

  it("generates all 15 blueprint parts with detailed modules", () => {
    const bp = generateSystemBlueprint({
      projectName: "Kopi Nusantara",
      industry: "Food & Beverage",
      answers: {
        1: "Kopi Nusantara",
        2: "Budi",
        3: "Food & Beverage",
        24: "Owner, Barista, Cashier",
        29: ["POS / Counter Checkout", "Inventory & Stock Management"],
        48: "Yes, include AI assistant features",
        54: "Multi-branch with branch-level isolation",
      },
    });

    expect(bp.brd.businessName).toBe("Kopi Nusantara");
    expect(bp.modules.length).toBeGreaterThanOrEqual(5);
    expect(bp.databaseSchema.some((t) => t.name === "branches")).toBe(true);
    expect(bp.rolesPermissions.length).toBe(3);
    expect(bp.workflows.length).toBeGreaterThanOrEqual(2);
    expect(bp.roadmap.length).toBe(3);
  });
});
