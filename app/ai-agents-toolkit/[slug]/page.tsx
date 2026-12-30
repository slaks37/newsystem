import { status } from "@/lib/cms/provider";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { readEntry, readCatalog } from "@/lib/cms/store";
export const dynamic = "force-dynamic";
import { site, meta, toolkit } from "@/lib/data/toolkit-seo";
import { Editor, Save, Portrait } from "@/components/toolkit/Library";
type Props = { params: Promise<{ slug: string }> };

async function getAgent({ params }: Props) {
  const { slug } = await params;
  return (await readEntry(slug, "agent")) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await getAgent(props);
  return meta(
    toolkit + "/" + a.slug,
    a.name + " AI Agent Template",
    a.summary +
      " Answer guided questions and create a personalized AI agent for your chat.",
  );
}
export default async function AgentPage(props: Props) {
  const a = await getAgent(props);
  const agents = await readCatalog();
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["NewSystem", "/"],
      ["AI Agent Library", toolkit],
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(crumbs).replaceAll("<", "\\u003c"),
        }}
      />
      <Link prefetch={false} className="ns-link" href={toolkit}>
        <ArrowLeft size={18} /> All AI agents
      </Link>
      {a.opc && (
        <Link className="ns-link" href="/opc">
          OPC skills · {a.opc.division}
          {a.opc.track && " · Track " + a.opc.track} <ArrowRight size={16} />
        </Link>
      )}
      <div className="ns-detail">
        <div>
          <div className="ns-profile">
            <Portrait agent={a} />
            <Save {...a} />
          </div>
          <span className="ns-role">{a.category}</span>
          <h1>{a.name}</h1>
          <p>{a.summary}</p>
        </div>
        <Editor ai={(await status()).overview} key={a.slug} agent={a} />
        <div className="ns-examples">
          <h2>Example brief</h2>
          <p>{a.example}</p>
          <h2>Sample result</h2>
          <p>{a.result}</p>
          <h2>More in {a.category}</h2>
          {agents
            .filter((b) => b.slug !== a.slug && b.category === a.category)
            .slice(0, 4)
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
      </div>
    </div>
  );
}
