import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Plus,
  Check,
} from "lucide-react";
import { readFeatured, readEntry, pageCopy } from "@/lib/cms/store";
export const dynamic = "force-dynamic";
import { meta, toolkit } from "@/lib/data/toolkit-seo";
import { Stage } from "@/components/toolkit/Stage";
import { Library } from "@/components/toolkit/Library";

export const metadata = meta(
  "/",
  "AI Agents Toolkit for Two-Way Conversations | NewSystem",
  "Explore conversational AI agents for HR, operations, marketing and solo founders. Answer a few questions and continue in ChatGPT, Claude or Gemini.",
);

const faq = [
  [
    "How do these agents ask follow-up questions?",
    "NewSystem guides you through a short interview. Your answers determine which questions come next. Paste the resulting instructions into your AI app to continue the conversation, check assumptions and revise the draft.",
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
export default async function Home() {
  const [featured, meeting, copy] = await Promise.all([
    readFeatured(),
    readEntry("meeting-assistant", "agent"),
    pageCopy(),
  ]);
  return (
    <div className="ns">
      <section className="ns-hero">
        <div className="ns-wrap">
          <div className="ns-copy">
            <h1>
              {copy.headline}
              <br />
              <em>{copy.accent}</em>
            </h1>
            <p>{copy.intro}</p>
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
        <Library mode="featured" items={featured} />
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
                <h3>Answer one question at a time</h3>
                <p>
                  Tell the agent what you need. Your priorities shape the next
                  question. You can always go back and refine an answer.
                </p>
              </li>
              <li>
                <h3>Run it in your AI app</h3>
                <p>
                  Paste the agent into your chat. It checks what’s missing,
                  confirms the plan with you and asks how to improve the result.
                </p>
              </li>
            </ol>
          </div>
          {meeting && (
            <article>
              <span className="ns-role">Meeting Assistant · Example</span>
              <h3>Your notes</h3>
              <p>{meeting.example}</p>
              <h3>Meeting Assistant</h3>
              <p>Would you like an action list or a recap of the decisions?</p>
              <h3>You</h3>
              <p>An action list for the team.</p>
              <h3>Meeting Assistant</h3>
              <p>
                Jo owns the menu update. Who should confirm printing costs, or
                should I leave that open?
              </p>
              <Link
                prefetch={false}
                className="ns-link"
                href={toolkit + "/meeting-assistant"}
              >
                Try this agent <ArrowUpRight size={17} />
              </Link>
            </article>
          )}
        </div>
      </section>
      <section className="ns-wrap ns-faq">
        <div>
          <h2>Common questions</h2>
          <Link prefetch={false} className="ns-link" href={toolkit}>
            Find an agent <ArrowRight size={16} />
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
