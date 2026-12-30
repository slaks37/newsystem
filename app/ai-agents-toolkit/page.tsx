import Link from "next/link";
import { BriefcaseBusiness, Network, ArrowUpRight } from "lucide-react";
import { readCatalog, pageCopy, jobCount } from "@/lib/cms/store";
export const dynamic = "force-dynamic";
import { Library } from "@/components/toolkit/Library";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  toolkit,
  "AI Agent Library | Interactive Agents for Work",
  "Explore AI agent templates for HR, operations, finance, product development, marketing and sales. See examples, then copy or download instructions.",
);
export default async function Toolkit() {
  const [agents, copy, jobs] = await Promise.all([
    readCatalog(),
    pageCopy(),
    jobCount(),
  ]);
  const skills = agents.filter((a) => a.opc);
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(list).replaceAll("<", "\\u003c"),
        }}
      />
      <h1>{copy.library}</h1>
      <p>
        Explore {agents.length} conversational agents. Choose a task, answer a
        few questions and take your personalized agent into your AI chat.
      </p>
      <div className="ns-doors">
        <Link prefetch={false} href="/jobs">
          <BriefcaseBusiness />
          <span>
            Find your profession
            <small>Search {jobs.toLocaleString("en-US")} occupations</small>
          </span>
          <ArrowUpRight />
        </Link>
        <Link prefetch={false} href="/opc">
          <Network />
          <span>
            Run a one-person company
            <small>
              {skills.length} skills across{" "}
              {new Set(skills.map((a) => a.opc?.division)).size} divisions
            </small>
          </span>
          <ArrowUpRight />
        </Link>
      </div>
      <Link href="/search" className="ns-link ns-discover">
        Ask a question across agents, jobs and articles{" "}
        <ArrowUpRight size={16} />
      </Link>
      <Library mode="agents" items={agents} />
    </section>
  );
}
