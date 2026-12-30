import {
  randomBytes,
  createCipheriv,
  createDecipheriv,
  createHmac,
} from "node:crypto";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { configured, rows } from "./store";
import { getClientIp } from "@/lib/security/rate-limit";
export const endpoints = [
  "https://api.openai.com/v1",
  "https://openrouter.ai/api/v1",
  "https://api.groq.com/openai/v1",
  "https://generativelanguage.googleapis.com/v1beta/openai",
] as const;
export const options = z.object({
  endpoint: z.enum(endpoints),
  model: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9:._/-]{1,120}$/),
  daily: z.number().int().min(1).max(1000),
  overview: z.boolean(),
  search: z.boolean(),
  editorial: z.boolean(),
});
type Settings = z.infer<typeof options>;
type RecordAI = Settings & { secret: string };
function key() {
  const value = process.env.NS_TOKEN_KEY;
  if (!value || !/^[a-f0-9]{64}$/i.test(value))
    throw Error("Missing server key");
  return Buffer.from(value, "hex");
}
export function seal(token: string, endpoint: string) {
  const nonce = randomBytes(12),
    cipher = createCipheriv("aes-256-gcm", key(), nonce);
  cipher.setAAD(Buffer.from(endpoint));
  return Buffer.concat([
    nonce,
    cipher.update(token, "utf8"),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64");
}
function unseal(row: RecordAI) {
  const bytes = Buffer.from(row.secret, "base64");
  const decoder = createDecipheriv("aes-256-gcm", key(), bytes.subarray(0, 12));
  decoder.setAAD(Buffer.from(row.endpoint));
  decoder.setAuthTag(bytes.subarray(-16));
  return Buffer.concat([
    decoder.update(bytes.subarray(12, -16)),
    decoder.final(),
  ]).toString("utf8");
}
async function read() {
  if (!configured()) return undefined;
  return (await rows<RecordAI>(sql`select * from ns_provider where id=1`))[0];
}
export async function status() {
  const record = await read();
  const settings = record
    ? options.parse(record)
    : {
        endpoint: endpoints[0],
        model: "gpt-4o-mini",
        daily: 30,
        overview: false,
        search: false,
        editorial: false,
      };
  const used = record
    ? (
        await rows<{ calls: number }>(
          sql`select calls from ns_ai_usage where day=current_date and bucket='total'`,
        )
      )[0]?.calls || 0
    : 0;
  return { ...settings, used, connected: !!record?.secret };
}
export async function saveProvider(input: unknown) {
  const { token, clear, ...cfg } = options
    .extend({ token: z.string().trim().max(2048), clear: z.boolean() })
    .parse(input);
  const prior = await read();
  if (token && !/^\S{12,2048}$/.test(token)) throw Error("Invalid token");
  const secret = clear
    ? ""
    : token
      ? seal(token, cfg.endpoint)
      : prior?.secret || "";
  if (!clear && !token && secret && prior?.endpoint !== cfg.endpoint)
    throw Error("New token required");
  if (!secret && !clear && (cfg.overview || cfg.search || cfg.editorial))
    throw Error("Missing token");
  await rows(sql`insert into ns_provider(id,endpoint,model,secret,overview,search,daily,editorial)
 values(1,${cfg.endpoint},${cfg.model},${secret},${!clear && cfg.overview},${!clear && cfg.search},${cfg.daily},${!clear && cfg.editorial})
 on conflict(id) do update set endpoint=excluded.endpoint,model=excluded.model,secret=excluded.secret,overview=excluded.overview,search=excluded.search,daily=excluded.daily,editorial=excluded.editorial`);
}
async function count(bucket: string, limit: number) {
  return (
    (
      await rows(sql`insert into ns_ai_usage(bucket,calls) values (${bucket},1)
 on conflict(day,bucket) do update set calls=ns_ai_usage.calls+1 where ns_ai_usage.calls<${limit} returning calls`)
    ).length > 0
  );
}
export const looksSensitive = (value: string) =>
  /\b(?:sk-[a-z0-9_-]{12,}|AIza[\w-]{20,}|Bearer\s+\S{10,}|(?:password|api[_ -]?key|token|kata sandi)\s*[:=]\s*\S+|postgres(?:ql)?:\/\/|-----BEGIN .*PRIVATE KEY)/i.test(
    value,
  );
export async function complete(
  request: Request,
  feature: "overview" | "search" | "editorial",
  system: string,
  input: string,
) {
  const row = await read();
  if (!row?.secret || !row[feature] || !options.safeParse(row).success)
    return null;
  if (input.length > 11000 || looksSensitive(input))
    throw Error("Sensitive or long");
  const ip = createHmac("sha256", key())
    .update(new Date().toISOString().slice(0, 10) + getClientIp(request))
    .digest("hex");
  if (!(await count(ip, 10)) || !(await count("total", row.daily)))
    throw Error("Quota");
  const token = unseal(row);
  const res = await fetch(row.endpoint + "/chat/completions", {
    method: "POST",
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(18000),
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({
      model: row.model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: input },
      ],
      ...(row.endpoint === endpoints[0]
        ? { max_completion_tokens: 600 }
        : { max_tokens: 600 }),
    }),
  });
  if (!res.ok) throw Error("Provider unavailable");
  const text = (await res.json()).choices?.[0]?.message?.content;
  if (
    typeof text !== "string" ||
    !text.trim() ||
    text.includes(token) ||
    looksSensitive(text)
  )
    throw Error("Invalid provider response");
  return text.trim().slice(0, 4000);
}
