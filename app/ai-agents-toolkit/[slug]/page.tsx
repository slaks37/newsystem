import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { agents } from "@/lib/data/agents";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
import { Editor, Save, Portrait } from "@/components/toolkit/Library";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => agents.map(({ slug }) => ({ slug }));
async function getAgent({ params }: Props) {
  const { slug } = await params;
  return agents.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await getAgent(props);
  return meta(
    toolkit + "/" + a.slug,
    a.name + " AI Agent Template",
    a.summary +
      " Customize the free template, preview a sample and copy instructions for your AI assistant.",
  );
}
export default async function AgentPage(props: Props) {
  const a = await getAgent(props);
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["NewSystem", "/"],
      ["AI Agents Toolkit", toolkit],
      [a.name, toolkit + "/" + a.slug],
    ].map(([name, url], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: site + url,
    })),
  };
  return (
    <div className="ns ns-wrap ns-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <Link prefetch={false} className="ns-link" href={toolkit}>
        <ArrowLeft size={18} /> All AI agents
      </Link>
      <div className="ns-detail">
        <div>
          <div className="ns-profile">
            <Portrait agent={a} />
            <Save {...a} />
          </div>
          <span className="ns-role">{a.category}</span>
          <h1>{a.name}</h1>
          <p>{a.summary}</p>
          <h2>Example brief</h2>
          <p>{a.example}</p>
          <h2>Sample result</h2>
          <p>{a.result}</p>
          <h2>More in {a.category}</h2>
          {agents
            .filter((b) => b !== a && b.category === a.category)
            .map((b) => (
              <Link
                prefetch={false}
                key={b.slug}
                className="ns-link"
                href={toolkit + "/" + b.slug}
              >
                {b.name} <ArrowRight size={16} />
              </Link>
            ))}
        </div>
        <Editor agent={a} />
      </div>
    </div>
  );
}
