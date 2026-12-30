import Link from "next/link";
import { meta } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  "/about",
  "About NewSystem",
  "Learn how NewSystem designs conversational AI agents and workflow tools to help people use AI for everyday work.",
);
export default function About() {
  return (
    <article className="ns ns-wrap ns-page ns-about">
      <h1>About NewSystem</h1>
      <p>
        We make practical tools for people who have work to finish and want a
        clearer way to ask AI for help.
      </p>
      <h2>From a task to a usable brief</h2>
      <p>
        Every template in the{" "}
        <Link prefetch={false} href="/ai-agents-toolkit">
          AI Agents Toolkit
        </Link>{" "}
        starts with a job, from preparing a sales call to reviewing interview
        notes. Answer a few questions, review your answers and take the agent into your AI chat for feedback and revisions.
      </p>
      <h2>Choose the right starting point</h2>
      <p>
        For a quick rewrite, try the{" "}
        <Link prefetch={false} href="/ai-agents-toolkit/tone-coach">
          Tone Coach
        </Link>
        . For a larger software project, our{" "}
        <Link prefetch={false} href="/workspace">
          System Builder
        </Link>{" "}
        helps prepare specifications for external coding tools.
      </p>
      <h2>You review the work</h2>
      <p>
        The toolkit prepares text locally in your browser. You decide what goes
        into your AI app. Check facts, permissions and sensitive details before
        acting on a response.
      </p>
    </article>
  );
}
