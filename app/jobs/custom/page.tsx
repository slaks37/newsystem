import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Editor } from "@/components/toolkit/Library";
import { meta } from "@/lib/data/toolkit-seo";
import type { Agent } from "@/lib/data/agents";
export const metadata = meta(
  "/jobs/custom",
  "Build an AI Agent for Your Role",
  "Create an interview for a local, new or hybrid job. Define responsibilities, deliverables, skills and review steps before continuing in your AI app.",
);
const custom: Agent = {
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
export default function Custom() {
  return (
    <div className="ns ns-wrap ns-page">
      <Link className="ns-link" href="/jobs">
        <ArrowLeft size={16} />
        All professions
      </Link>
      <div className="ns-detail">
        <div>
          <h1>Create a custom role</h1>
          <p>
            Describe your job in your own words. Include local terms or combine
            duties from several roles.
          </p>
        </div>
        <Editor agent={custom} />
        <div className="ns-examples">
          <h2>Example brief</h2>
          <p>{custom.example}</p>
          <h2>Sample result</h2>
          <p>{custom.result}</p>
        </div>
      </div>
    </div>
  );
}
