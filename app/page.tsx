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

export async function generateMetadata() {
  const copy = await pageCopy();
  return meta("/", copy.homeTitle, copy.homeDescription);
}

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
                {copy.explore} <ArrowRight size={19} />
              </Link>
              <a className="ns-btn ns-secondary" href="#how-it-works">
                <CirclePlay size={20} />
                {copy.how}
              </a>
            </div>
            <div className="ns-perks">
              <span>
                <Check />
                {copy.perk1}
              </span>
              <span>
                <Check />
                {copy.perk2}
              </span>
            </div>
          </div>
          <Stage />
        </div>
      </section>
      <section className="ns-wrap ns-featured" id="featured">
        <div className="ns-row">
          <h2>{copy.featuredTitle}</h2>
          <Link prefetch={false} className="ns-link" href={toolkit}>
            {copy.all} <ArrowRight size={17} />
          </Link>
        </div>
        <Library mode="featured" items={featured} />
      </section>
      <section className="ns-how" id="how-it-works">
        <div className="ns-wrap">
          <div>
            <h2>{copy.how}</h2>
            <ol>
              <li>
                <h3>{copy.step00}</h3>
                <p>{copy.step01}</p>
              </li>
              <li>
                <h3>{copy.step10}</h3>
                <p>{copy.step11}</p>
              </li>
              <li>
                <h3>{copy.step20}</h3>
                <p>{copy.step21}</p>
              </li>
            </ol>
          </div>
          {meeting && (
            <article>
              <span className="ns-role">{meeting.name} · Example</span>
              <h3>Your notes</h3>
              <p>{meeting.example}</p>
              <h3>{meeting.name}</h3>
              <p>{copy.demoQ}</p>
              <h3>You</h3>
              <p>{copy.demoA}</p>
              <h3>{meeting.name}</h3>
              <p>{copy.demoFollow}</p>
              <Link
                prefetch={false}
                className="ns-link"
                href={toolkit + "/meeting-assistant"}
              >
                {copy.tryAgent} <ArrowUpRight size={17} />
              </Link>
            </article>
          )}
        </div>
      </section>
      <section className="ns-wrap ns-faq">
        <div>
          <h2>{copy.faqTitle}</h2>
          <Link prefetch={false} className="ns-link" href={toolkit}>
            {copy.find} <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          {[0, 1, 2, 3]
            .map((i) => [
              copy[("question" + i) as keyof typeof copy],
              copy[("answer" + i) as keyof typeof copy],
            ])
            .map(([q, a]) => (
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
