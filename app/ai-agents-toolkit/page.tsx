import { agents } from "@/lib/data/agents";
import { Library } from "@/components/toolkit/Library";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  toolkit,
  "AI Agent Library | Interactive Agents for Work",
  "Explore AI agent templates for content planning, meetings, market research, sales follow-ups, writing and development. See examples, then copy or download instructions.",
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
      <Library mode="agents" items={agents} />
    </section>
  );
}
