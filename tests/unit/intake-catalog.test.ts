import { describe, it, expect } from "vitest";
import {
  INTAKE_QUESTIONS,
  INTAKE_SECTIONS,
  isQuestionVisible,
} from "@/lib/intake/questions";
import { NEWSYSTEM_POC_ANSWERS } from "@/lib/intake/poc-newsystem";
import { INDUSTRIES, SYSTEM_POSSIBILITIES } from "@/lib/data/industries";
import { AI_DESTINATIONS } from "@/lib/data/ai-destinations";
import { isAnswered } from "@/lib/security/sanitize";

describe("Intake Catalog & Domain Data", () => {
  it("contains exactly 10 sections and 70 unique numbered questions (1..70)", () => {
    expect(INTAKE_SECTIONS).toHaveLength(10);
    expect(INTAKE_QUESTIONS).toHaveLength(70);

    const nums = new Set(INTAKE_QUESTIONS.map((q) => q.number));
    const codes = new Set(INTAKE_QUESTIONS.map((q) => q.code));
    expect(nums.size).toBe(70);
    expect(codes.size).toBe(70);

    for (let i = 1; i <= 70; i++) {
      expect(nums.has(i)).toBe(true);
    }
  });

  it("evaluates conditional question visibility (Q49 depends on Q48)", () => {
    const q49 = INTAKE_QUESTIONS.find((q) => q.number === 49)!;
    expect(isQuestionVisible(q49, { 48: "Yes, include AI assistant features" })).toBe(true);
    expect(isQuestionVisible(q49, { 48: "No, keep it strictly deterministic" })).toBe(false);
  });

  it("includes all 14 industries (with Other), 15 system possibilities, and 6 AI platforms", () => {
    expect(INDUSTRIES).toHaveLength(14);
    expect(INDUSTRIES.some((i) => i.id === "Other")).toBe(true);
    expect(SYSTEM_POSSIBILITIES).toHaveLength(15);
    expect(AI_DESTINATIONS).toHaveLength(6);
    expect(AI_DESTINATIONS.some((d) => d.key === "google-ai-studio")).toBe(true);
  });

  it("provides a complete 70-answer flagship NewSystem POC dataset", () => {
    for (let i = 1; i <= 70; i++) {
      expect(isAnswered(NEWSYSTEM_POC_ANSWERS[i])).toBe(true);
    }
    expect(NEWSYSTEM_POC_ANSWERS[1]).toBe("NewSystem");
  });
});
