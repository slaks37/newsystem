import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Sparkles,
  Plus,
  Check,
} from "lucide-react";
import { agents } from "@/lib/data/agents";
import { meta, toolkit } from "@/lib/data/toolkit-seo";
import { Stage } from "@/components/toolkit/Stage";
import { Library } from "@/components/toolkit/Library";

export const metadata = meta(
  "/",
  "AI Agents Toolkit & Free Prompt Library | NewSystem",
  "Find ready-to-use AI agent templates and prompts for marketing, sales, research and daily work. Customize a brief and copy it into ChatGPT, Claude or Gemini.",
);

const faq = [
  [
    "What is an AI agent template?",
    "It’s a reusable set of instructions for a specific job. Each template describes the role, the information to ask for, the steps to follow and the format of the result.",
  ],
  [
    "Which AI apps can I use?",
    "Paste the text into a chat in ChatGPT, Claude, Gemini, Perplexity or another assistant that accepts text. Results and available tools depend on your app and plan.",
  ],
  [
    "Is the toolkit free?",
    "You can browse, customize, copy and download these templates without an account. Your AI provider may charge for its own services.",
  ],
  [
    "Can these agents run on a schedule?",
    "NewSystem prepares the instructions. They run when you submit them in your AI app. Scheduling, file access and external actions require separate setup and permissions in that app.",
  ],
];
export default function Home() {
  return (
    <div className="ns">
      <section className="ns-hero">
        <div className="ns-wrap">
          <div className="ns-copy">
            <Link prefetch={false} className="ns-badge" href={toolkit}>
              <Sparkles size={16} fill="currentColor" />
              AI Agents Toolkit
            </Link>
            <h1>
              Your AI team,
              <br />
              <em>ready to work.</em>
            </h1>
            <p>
              AI agent templates and prompts for marketing, sales, research, and
              everyday work. Add your brief and paste the instructions into your
              favorite AI tool.
            </p>
            <div className="ns-buttons">
              <Link prefetch={false} className="ns-btn" href={toolkit}>
                Explore AI agents <ArrowRight size={19} />
              </Link>
              <a className="ns-btn ns-secondary" href="#how-it-works">
                <CirclePlay size={20} />
                How it works
              </a>
            </div>
            <div className="ns-perks">
              <span>
                <Check />
                Free to use
              </span>
              <span>
                <Check />
                No sign-up required
              </span>
            </div>
          </div>
          <Stage />
        </div>
      </section>
      <section className="ns-wrap ns-featured" id="featured">
        <div className="ns-row">
          <h2>Featured AI agents</h2>
          <Link prefetch={false} className="ns-link" href={toolkit}>
            View all agents <ArrowRight size={17} />
          </Link>
        </div>
        <Library mode="featured" items={agents.slice(0, 4)} />
      </section>
      <section className="ns-how" id="how-it-works">
        <div className="ns-wrap">
          <div>
            <h2>How it works</h2>
            <ol>
              <li>
                <h3>Pick a job</h3>
                <p>
                  Choose an agent for the work in front of you, like turning
                  meeting notes into a follow-up.
                </p>
              </li>
              <li>
                <h3>Add your brief</h3>
                <p>
                  Start with the example or add your own goals, constraints and
                  context.
                </p>
              </li>
              <li>
                <h3>Run it in your AI app</h3>
                <p>
                  Copy the instructions into ChatGPT, Claude or Gemini. Review
                  the draft and ask for changes.
                </p>
              </li>
            </ol>
          </div>
          <article>
            <span className="ns-role">Meeting Assistant · Example</span>
            <h3>Your notes</h3>
            <p>{agents[1].example}</p>
            <h3>Sample handoff</h3>
            <p>{agents[1].result}</p>
            <Link
              prefetch={false}
              className="ns-link"
              href={toolkit + "/meeting-assistant"}
            >
              Try this agent <ArrowUpRight size={17} />
            </Link>
          </article>
        </div>
      </section>
      <section className="ns-wrap ns-faq">
        <div>
          <h2>Common questions</h2>
          <Link prefetch={false} className="ns-link" href="/prompt-library">
            Browse quick prompts <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
