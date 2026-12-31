import { complete, looksSensitive } from "@/lib/cms/provider";
import {
  parseQuery,
  planSchema,
  runSearch,
  searchSystem,
} from "@/lib/cms/search";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { z } from "zod";
export async function POST(req: Request) {
  if (!checkRateLimit("search:" + getClientIp(req), 40).allowed)
    return new Response(null, { status: 429 });
  const body = z
    .object({
      page: z.number().int().min(1).max(10000).default(1),
      previous: planSchema.optional(),
      locale: z.enum(["id", "en"]).default("en"),
      q: z.string().trim().min(1).max(250),
      ai: z.boolean().default(false),
    })
    .safeParse(await req.json().catch(() => null));
  if (!body.success || looksSensitive(body.data.q))
    return new Response(null, { status: 400 });
  const { q, ai, page, previous } = body.data;
  let plan = previous ?? parseQuery(q),
    usedAI = false;
  if (ai && !previous)
    try {
      const output = await complete(req, "search", searchSystem, q);
      if (output) {
        plan = planSchema.parse(JSON.parse(output));
        usedAI = true;
      }
    } catch {
      /* Use the deterministic plan on quota or provider errors. */
    }
  try {
    return Response.json({
      ...(await runSearch(plan, page, body.data.locale)),
      usedAI,
    });
  } catch {
    return Response.json(
      { error: "Search temporarily unavailable." },
      { status: 503 },
    );
  }
}
