import { agents } from "@/lib/data/agents";
import { Library } from "@/components/toolkit/Library";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  toolkit,
  "AI Agents Toolkit | Free Templates for Work",
  "Explore AI agent templates for content planning, meetings, market research, sales follow-ups, writing and development. See examples, then copy or download instructions.",
);
export default function Toolkit() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI Agents Toolkit",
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
      <h1>AI Agents Toolkit</h1>
      <p>
        Choose a task, add your brief and copy the instructions into your AI
        app.
      </p>
      <Library mode="agents" items={agents} />
    </section>
  );
}
