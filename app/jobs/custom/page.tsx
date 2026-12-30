import { status } from "@/lib/cms/provider";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Editor } from "@/components/toolkit/Library";
import { resolvePageMetadata } from "@/lib/data/toolkit-seo";
import { readEntry } from "@/lib/cms/store";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  return resolvePageMetadata("/jobs/custom", {
    title: "Build an AI Agent for Your Role",
    description:
      "Create an interview for a local, new or hybrid job. Define responsibilities, deliverables, skills and review steps before continuing in your AI app.",
  });
}
export default async function Custom() {
  const custom = (await readEntry("custom-role", "custom")) ?? notFound();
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
        <Editor ai={(await status()).overview} agent={custom} />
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
