import { Library } from "@/components/toolkit/Library";
import { agents } from "@/lib/data/agents";
export const metadata = {
  title: "Saved AI agents",
  robots: { index: false, follow: true },
};
export default function Saved() {
  return (
    <section className="ns ns-wrap ns-page">
      <h1>Saved agents</h1>
      <p>Your bookmarks stay in this browser.</p>
      <Library mode="saved" items={agents} />
    </section>
  );
}
