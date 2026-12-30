import { Library } from "@/components/toolkit/Library";
import { readCatalog } from "@/lib/cms/store";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Saved AI agents",
  robots: { index: false, follow: true },
};
export default async function Saved() {
  const agents = await readCatalog();
  return (
    <section className="ns ns-wrap ns-page">
      <h1>Saved agents</h1>
      <p>Your bookmarks stay in this browser.</p>
      <Library mode="saved" items={agents} />
    </section>
  );
}
