import { it, expect } from "vitest";
import { agents } from "@/lib/data/agents";
import { jobs, profession, searchJobs, families } from "@/lib/data/jobs";
import { instructions, nextTurn } from "@/lib/data/interview";

it("covers all profession codes and both interview paths with attributed instructions", () => {
  expect(jobs).toHaveLength(1016);
  expect(new Set(jobs.map((j) => j.code)).size).toBe(1016);
  expect(Object.keys(families)).toHaveLength(23);
  expect(jobs.filter((j) => j.skills.length)).toHaveLength(910);
  for (const j of jobs) {
    const a = profession(j);
    const output = instructions(a);
    expect(output).toContain("CC BY 4.0");
    expect(output).toContain(j.title);
    for (const branch of a.paths) {
      const turn = nextTurn(a, [
        { question: a.opening, answer: "My work" },
        { question: "Focus?", answer: branch.focus },
      ]);
      expect(turn?.question).toBe(branch.question);
      if (branch.focus === "Practice a skill" && j.skills.length)
        expect(turn?.choices).toEqual(j.skills);
    }
  }
});
it("finds Indonesian terms and related English aliases", () => {
  for (const [term, code] of [
    ["personalia", "13-1071.00"],
    ["HR", "11-3121.00"],
    ["admin gudang", "43-5071.00"],
    ["kasir", "41-2011.00"],
    ["barista", "35-3023.01"],
    ["recruiter", "13-1071.00"],
  ])
    expect(searchJobs(term, "").map((j) => j.code)).toContain(code);
  expect(searchJobs("kasir", "11")).toHaveLength(0);
});
it("matches the 8 OPC divisions and passes context only to their 30 skills", () => {
  const skills = agents.filter((a) => a.opc);
  expect(skills).toHaveLength(30);
  const groups = [...new Set(skills.map((s) => s.opc?.division))];
  expect(
    groups.map((g) => skills.filter((s) => s.opc?.division === g).length),
  ).toEqual([4, 4, 5, 3, 2, 5, 4, 3]);
  expect(skills.filter((a) => a.opc?.track === "A").map((a) => a.name)).toEqual(
    [
      "Product Selection",
      "Supplier Comparison",
      "Order & Inventory Intelligence",
    ],
  );
  expect(skills.filter((a) => a.opc?.track === "B").map((a) => a.name)).toEqual(
    [
      "Business Process Analysis",
      "Solution Blueprint",
      "AI-Assisted Prototype Builder",
    ],
  );
  for (const a of agents)
    expect(
      instructions(a, [], "English", "private founder note").includes(
        "private founder note",
      ),
    ).toBe(!!a.opc);
  expect(agents.filter((a) => a.category === "HR")).toHaveLength(12);
  expect(agents.filter((a) => a.category === "Operations")).toHaveLength(16);
});
