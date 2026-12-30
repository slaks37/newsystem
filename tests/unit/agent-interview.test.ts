import { describe, it, expect } from "vitest";
import { agents, roles } from "@/lib/data/agents";
import { instructions, nextTurn, type Reply } from "@/lib/data/interview";

describe("Agent conversations", () => {
  it("has unique catalog entries and task-specific questions", () => {
    expect(agents).toHaveLength(100);
    for (const values of [
      agents.map((a) => a.slug),
      agents.map((a) => a.opening),
      agents.map((a) => a.name),
    ])
      expect(new Set(values).size).toBe(agents.length);
    for (const role of roles)
      expect(
        agents.filter((a) => a.category === role).length,
      ).toBeGreaterThanOrEqual(3);
  });
  for (const agent of agents) {
    it(agent.name + " listens on both paths and requests approval", () => {
      const start = instructions(agent);
      expect(start).toContain(agent.opening);
      expect(start).toContain("Wait for my reply");
      for (const path of agent.paths) {
        const history: Reply[] = [];
        for (const answer of [
          "My project",
          path.focus,
          "A client meeting",
          "Keep it short",
        ]) {
          const turn = nextTurn(agent, history)!;
          if (history.length === 2) expect(turn.question).toBe(path.question);
          history.push({ question: turn.question, answer });
        }
        expect(nextTurn(agent, history)).toBeNull();
        const exported = instructions(agent, history, "Bahasa Indonesia");
        expect(exported).toContain("Bahasa Indonesia");
        expect(exported).toContain(JSON.stringify(history, null, 2));
        expect(exported).toContain("approval and wait");
        expect(exported).toContain(agent.workflow);
      }
    });
  }
  it("adjusts for a stated goal, uncertainty, and time pressure", () => {
    const replies = (...items: string[]) =>
      items.map((answer) => ({ question: "", answer }));
    expect(
      nextTurn(agents[1], replies("Please make an action list for the team"))
        ?.question,
    ).toBe(agents[1].paths[0].question);
    expect(
      nextTurn(agents[1], replies("not sure", "I’m not sure", "Not sure"))
        ?.choices,
    ).toContain("Suggest two options");
    expect(
      nextTurn(agents[0], replies("Besok", "Grow reach", "Instagram"))
        ?.question,
    ).toContain("dates");
    expect(
      nextTurn(agents[1], replies("Pending approval", "Action list", "Jo"))
        ?.choices,
    ).toContain("List it separately");
  });
  it("recognizes a tentative owner in a meeting and asks about a known channel", () => {
    const meeting = agents[1],
      marketing = agents[0];
    const run = (agent: typeof meeting) =>
      nextTurn(agent, [
        { question: agent.opening, answer: agent.example },
        { question: "Priority?", answer: agent.paths[0].focus },
      ]);
    expect(run(meeting)?.question).toContain("Jo will send");
    expect(run(marketing)?.question).toContain("Instagram");
  });
});
