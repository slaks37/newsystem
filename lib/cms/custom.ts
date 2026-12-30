import type { Agent } from "@/lib/data/agents";
export const custom: Agent = {
  name: "Custom Role Assistant",
  slug: "custom-role",
  category: "Productivity",
  summary:
    "Adapt to my actual job duties, including responsibilities that cross teams.",
  opening:
    "What is your job called, and which responsibilities take up most of your time?",
  paths: [
    {
      focus: "Prepare a deliverable",
      question: "Who uses the result and what information do you start with?",
    },
    {
      focus: "Practice a skill",
      question:
        "What conversation or judgment call would you like to rehearse?",
    },
  ],
  workflow:
    "Use my job title and tasks to define a role-specific assistant. If I cover several roles, ask which responsibility to focus on. Confirm a recurring task, input, expected format, quality check and who approves the result. Draft a reusable example and a checklist, or role-play one workplace exchange at a time and ask for my response before giving feedback. Restrict support to safe planning and communication. Leave regulated, sensitive or hazardous decisions to qualified professionals.",
  example:
    "I run a photo booth and coordinate freelance staff. I need a staffing brief for each event.",
  result:
    "A shift brief that lists arrival windows, handover owners and open confirmations.",
};
