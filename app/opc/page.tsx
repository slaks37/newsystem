import { Memory } from "@/components/toolkit/Memory";
import { Divisions } from "@/components/toolkit/Divisions";
import { agents } from "@/lib/data/agents";
import { meta } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  "/opc",
  "30 AI Skills for a One-Person Company",
  "Build a solo founder’s AI team with 30 interactive skills in strategy, market research, product, marketing, content, sales, operations and finance.",
);
export default function OPC() {
  return (
    <section className="ns ns-wrap ns-page">
      <h1>One founder, eight divisions</h1>
      <p>
        Choose from 30 AI skills for your one-person company (OPC). You set the
        goal and approve the work. Both tracks share 24 skills. Each adds three
        specialist skills marked (A) or (B).
      </p>
      <Memory />
      <Divisions
        items={agents
          .filter((a) => a.opc)
          .map(({ name, slug, opc }) => ({ name, slug, opc }))}
      />
    </section>
  );
}
