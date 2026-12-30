import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { jobs, profession, families } from "@/lib/data/jobs";
import { Editor, Portrait } from "@/components/toolkit/Library";
import { meta } from "@/lib/data/toolkit-seo";
type Props = { params: Promise<{ code: string }> };
async function find({ params }: Props) {
  const { code } = await params;
  return jobs.find((j) => j.code === code) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const job = await find(props);
  return meta(
    "/jobs/" + job.code,
    job.title + " | AI Assistant",
    "Build a two-way AI assistant for " +
      job.title +
      ". " +
      profession(job).summary,
  );
}
export default async function Profile(props: Props) {
  const job = await find(props);
  const agent = profession(job);
  return (
    <div className="ns ns-wrap ns-page">
      <Link className="ns-link" href="/jobs">
        <ArrowLeft size={16} />
        All professions
      </Link>
      <div className="ns-detail">
        <div>
          <div className="ns-profile">
            <Portrait agent={agent} />
          </div>
          <span className="ns-role">
            {families[job.code.slice(0, 2)][0]} · {job.code}
          </span>
          <h1>{job.title}</h1>
          <p>{agent.summary}</p>
        </div>
        <Editor key={job.code} agent={agent} />
        <div className="ns-examples">
          {job.skills.length > 0 && (
            <>
              <h2>Skills to discuss</h2>
              <p>{job.skills.join(" · ")}</p>
            </>
          )}
          {job.activities.length > 0 && (
            <>
              <h2>Work activities</h2>
              <p>{job.activities.join(" · ")}</p>
            </>
          )}
          <h2>Example brief</h2>
          <p>{agent.example}</p>
          <p>
            <Link href="/jobs#sources">
              O*NET® 31.1 Database · USDOL/ETA · CC BY 4.0 · Adapted by
              NewSystem
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
