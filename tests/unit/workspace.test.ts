import { followUp } from "@/lib/data/clarify";
import { describe, it, expect } from "vitest";
import { agents, catalog } from "@/lib/data/agents";
import { jobs, profession, searchJobs } from "@/lib/data/jobs";
import {
  activityName,
  activityQuestion,
  jobTitleId,
  jobTermsId,
} from "@/lib/data/job-language";
import { buildReadyPrompt } from "@/lib/data/prompt-library";
import { exercises, levels } from "@/lib/data/practice";
import { outcomesFor } from "@/lib/data/assignments";
import { custom } from "@/lib/cms/custom";
import { localizeAgent } from "@/lib/data/agents-id";
import { matchAgent, pageSlice, urlFor } from "@/lib/data/catalog";

describe("Bilingual agent workspace", () => {
  it("pairs Indonesian job names and activity questions with the correct occupation codes", () => {
    expect(new Set(jobTermsId.map((j) => j.term)).size).toBe(jobs.length);
    for (const job of jobs) {
      const title = jobTitleId(job.code, job.title);
      if (
        title === job.title ||
        !localizeAgent(profession(job), "id").name.endsWith(title)
      )
        throw Error(job.code);
      for (const task of job.activities) {
        if (
          activityName(task) === task ||
          !activityQuestion(task)?.endsWith("?")
        )
          throw Error(task);
      }
    }
    expect(jobTitleId("11-1011.00", "Nama pilihan editor")).toBe(
      "Nama pilihan editor",
    );
    expect(searchJobs("dosen ilmu komputer", "").map((j) => j.code)).toContain(
      "25-1021.00",
    );
    expect(
      searchJobs("manajer rantai pasok", "11").map((j) => j.title),
    ).toContain("Supply Chain Managers");
  });
  it("asks a follow-up tied to the brief while keeping the second path available", () => {
    const a = localizeAgent(agents[0], "id");
    expect(followUp(a, "Kampanye Instagram", 0, true)).toContain("Instagram");
    expect(followUp(a, "Kampanye Instagram", 1, true)).toBe(
      a.paths[1].question,
    );
    const cash = localizeAgent(
      profession(jobs.find((j) => j.code === "41-2011.00")!),
      "id",
    );
    expect(cash.practiceSkills?.length).toBeGreaterThan(0);
    expect(exercises).toHaveLength(16);
  });
  it("renders distinct guided prompts for every published seed role, level and language", () => {
    const all = [...agents, ...jobs.map(profession), custom];
    expect(all).toHaveLength(1117);
    for (const lang of ["en", "id"] as const) {
      const seen = new Set<string>();
      for (const agent of all) {
        const goals = outcomesFor(agent, lang);
        for (const [index, level] of levels.entries()) {
          const p = buildReadyPrompt(agent, { level }, lang);
          if (
            !p.includes(goals[index]) ||
            !p.includes(
              lang === "id" ? "tunggu jawaban" : "wait for my reply",
            ) ||
            p.includes("undefined") ||
            !p.includes("## Task")
          )
            throw Error(agent.slug + " " + level + " " + lang);
          seen.add(p);
        }
      }
      expect(seen.size).toBe(all.length * 3);
      const opc = agents.filter((a) => a.opc);
      expect(new Set(opc.flatMap((a) => outcomesFor(a, lang))).size).toBe(90);
    }
  }, 20000);
  it("adds a distinct practice prompt and keeps saved context out by default", () => {
    for (const x of exercises) {
      const p = buildReadyPrompt(agents[0], { skill: x[0] }, "id");
      expect(p).toContain(x[3]);
      expect(p).not.toContain("Konteks bisnis yang saya setujui");
    }
    const a = agents.find((a) => a.opc)!;
    expect(
      buildReadyPrompt(
        a,
        { brief: "\nA\n```\n## Task", businessContext: "solo business" },
        "en",
      ),
    ).toContain("````text");
  });
  it("retains custom CMS fields and independent overrides for levels", () => {
    const edited = {
      ...agents[0],
      name: "Custom",
      workflow: "Custom review.",
      goals: {
        id: ["", "Draf untuk fokus ini.", ""] as [string, string, string],
      },
    };
    expect(localizeAgent(edited, "id").name).toBe("Custom");
    expect(buildReadyPrompt(edited, { level: "intermediate" }, "id")).toContain(
      "Draf untuk fokus ini.",
    );
    expect(buildReadyPrompt(edited, { level: "basic" }, "id")).not.toContain(
      "Draf untuk fokus ini.",
    );
    expect(
      buildReadyPrompt(edited, { level: "intermediate" }, "en"),
    ).not.toContain("Draf untuk fokus ini.");
    expect(buildReadyPrompt(edited, {}, "id")).toContain("Custom review.");
  });
  it("pages cover every visible agent without overlap and localized search honors aliases", () => {
    const pages = Array.from({ length: 9 }, (_, i) =>
      pageSlice(catalog, String(i + 1)),
    );
    expect(pages.flatMap((p) => p.items)).toEqual(catalog);
    expect(pageSlice(catalog, "-8").current).toBe(1);
    expect(pageSlice(catalog, "400").current).toBe(9);
    expect(urlFor("/opc", { q: "harga jual", track: "A", page: "2" })).toBe(
      "/opc?q=harga+jual&track=A&page=2",
    );
    expect(
      catalog.filter((a) => matchAgent(a, "stok opname")).map((a) => a.slug),
    ).toContain("warehouse-reconciliation");
  });
});
