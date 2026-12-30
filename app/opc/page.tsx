import { Memory } from "@/components/toolkit/Memory";
import { Divisions } from "@/components/toolkit/Divisions";
import { readCatalog, pageCopy } from "@/lib/cms/store";
export const dynamic = "force-dynamic";
import { meta } from "@/lib/data/toolkit-seo";
export const metadata = meta(
  "/opc",
  "30 AI Skills for a One-Person Company",
  "Build a solo founder’s AI team with 30 interactive skills in strategy, market research, product, marketing, content, sales, operations and finance.",
);
export default async function OPC() {
  const agents = (await readCatalog()).filter((a) => a.opc);
  const copy = await pageCopy();
  return (
    <section className="ns ns-wrap ns-page">
      <h1>{copy.opc}</h1>
      <p>
        Choose from {agents.length} AI skills for your one-person company (OPC).
        You set the goal and approve the work. Both tracks share{" "}
        {agents.filter((a) => !a.opc?.track).length} skills. Specialist skills
        are marked (A) or (B).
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
