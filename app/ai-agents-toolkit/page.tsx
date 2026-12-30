import Link from "next/link";
import { BriefcaseBusiness, Network, ArrowUpRight } from "lucide-react";
import { catalog as agents } from "@/lib/data/agents";
import { Library } from "@/components/toolkit/Library";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  toolkit,
  "AI Agent Library | Interactive Agents for Work",
  "Explore AI agent templates for HR, operations, finance, product development, marketing and sales. See examples, then copy or download instructions.",
);
export default function Toolkit() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI Agent Library",
    itemListElement: agents.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: a.name,
      url: site + toolkit + "/" + a.slug,
    })),
  };
  return (
    <section className="ns ns-wrap ns-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }}
      />
      <h1>AI Agent Library</h1>
      <p>
        Explore {agents.length} conversational agents. Choose a task, answer a
        few questions and take your personalized agent into your AI chat.
      </p>
      <div className="ns-doors">
        <Link prefetch={false} href="/jobs">
          <BriefcaseBusiness />
          <span>
            Find your profession<small>Search 1,016 occupations</small>
          </span>
          <ArrowUpRight />
        </Link>
        <Link prefetch={false} href="/opc">
          <Network />
          <span>
            Run a one-person company<small>30 skills across 8 divisions</small>
          </span>
          <ArrowUpRight />
        </Link>
      </div>
      <Library mode="agents" items={agents} />
    </section>
  );
}
