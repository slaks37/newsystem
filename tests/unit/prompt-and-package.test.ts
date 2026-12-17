import { describe, it, expect } from "vitest";
import { NEWSYSTEM_POC_ANSWERS, NEWSYSTEM_POC_META } from "@/lib/intake/poc-newsystem";
import { generateSystemBlueprint } from "@/lib/ai/blueprint-generator";
import { generateBuildPrompt } from "@/lib/ai/prompt-generator";
import { buildSpecificationPackage, createPackageZip } from "@/lib/ai/package-builder";

describe("Prompt Generator & 20-File ZIP Build Package", () => {
  it("generates personalized Quick Prototype and Complete System prompts with Sections A–K", () => {
    const bp = generateSystemBlueprint({
      projectName: NEWSYSTEM_POC_META.name,
      industry: NEWSYSTEM_POC_META.industry,
      customIndustry: NEWSYSTEM_POC_META.customIndustry,
      answers: NEWSYSTEM_POC_ANSWERS,
    });

    const quick = generateBuildPrompt({
      mode: "QUICK_PROTOTYPE",
      destinationKey: "google-ai-studio",
      projectName: NEWSYSTEM_POC_META.name,
      industry: NEWSYSTEM_POC_META.industry,
      customIndustry: NEWSYSTEM_POC_META.customIndustry,
      answers: NEWSYSTEM_POC_ANSWERS,
      blueprint: bp,
    });

    const complete = generateBuildPrompt({
      mode: "COMPLETE_SYSTEM",
      destinationKey: "google-antigravity",
      projectName: NEWSYSTEM_POC_META.name,
      industry: NEWSYSTEM_POC_META.industry,
      customIndustry: NEWSYSTEM_POC_META.customIndustry,
      answers: NEWSYSTEM_POC_ANSWERS,
      blueprint: bp,
    });

    for (const heading of ["## A. Project Identity", "## B. Business Context", "## C. Technical Architecture", "## D. Application Design", "## E. Functional Requirements", "## F. Database Architecture", "## G. Business Workflows", "## H. Security", "## I. AI and Automation", "## J. Testing", "## K. Execution Instructions"]) {
      expect(quick).toContain(heading);
      expect(complete).toContain(heading);
    }

    expect(quick).toContain("Stefen Laksana");
    expect(quick).toContain("Google AI Studio Build");
    expect(quick).toContain("SAMPLE DATA");
    expect(complete).toContain("COMPLETE SYSTEM BUILD PROMPT");
    expect(complete).toContain("Google Antigravity");
    expect(complete).not.toEqual(quick);
  });

  it("packages all 20 non-empty personalized files into a valid PKZIP buffer", () => {
    const bp = generateSystemBlueprint({
      projectName: NEWSYSTEM_POC_META.name,
      industry: NEWSYSTEM_POC_META.industry,
      customIndustry: NEWSYSTEM_POC_META.customIndustry,
      answers: NEWSYSTEM_POC_ANSWERS,
    });

    const pkg = buildSpecificationPackage({
      projectName: NEWSYSTEM_POC_META.name,
      industry: NEWSYSTEM_POC_META.industry,
      customIndustry: NEWSYSTEM_POC_META.customIndustry,
      answers: NEWSYSTEM_POC_ANSWERS,
      blueprint: bp,
    });

    expect(pkg.files).toHaveLength(20);
    const paths = new Set(pkg.files.map((f) => f.relativePath));
    expect(paths.has("START-HERE.md")).toBe(true);
    expect(paths.has("AGENTS.md")).toBe(true);
    expect(paths.has("system.json")).toBe(true);
    expect(paths.has("PROMPTS/QUICK-PROTOTYPE.md")).toBe(true);
    expect(paths.has("PROMPTS/COMPLETE-SYSTEM.md")).toBe(true);
    expect(paths.has("DATABASE/SCHEMA.md")).toBe(true);

    for (const file of pkg.files) {
      expect(file.content.trim().length).toBeGreaterThan(50);
    }

    const zipBuf = createPackageZip(pkg.folderName, pkg.files);
    // PKZIP local header magic "PK\x03\x04"
    expect(zipBuf.readUInt32LE(0)).toBe(0x04034b50);
    expect(zipBuf.length).toBeGreaterThan(2000);
  });
});
