import { rows, configured, readEntry } from "@/lib/cms/store";
import { sql } from "drizzle-orm";
import type { Agent } from "@/lib/data/agents";
import { cardFor } from "@/lib/data/catalog";
// Public records only, same visibility as agent pages. Saved lists stay in browser storage.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const ids = (params.get("ids") || "").split(",");
  if (ids.length > 12 || ids.some((x) => !/^[a-z0-9.-]{1,95}$/.test(x)))
    return new Response(null, { status: 400 });
  const lang = params.get("locale") === "en" ? "en" : "id";
  const found = configured()
    ? (
        await rows<{ data: Agent }>(
          sql`select data from ns_catalog where published and slug in (${sql.join(
            ids.map((id) => sql`${id}`),
            sql`,`,
          )})`,
        )
      ).map((row) => row.data)
    : await Promise.all(
        ids.map((id) =>
          readEntry(
            id,
            id === "custom-role"
              ? "custom"
              : id.startsWith("job-")
                ? "job"
                : "agent",
          ),
        ),
      );
  return Response.json(
    ids.flatMap((id) => {
      const a = found.find((a) => a?.slug === id);
      return a ? [cardFor(a, lang)] : [];
    }),
    { headers: { "Cache-Control": "no-store" } },
  );
}
