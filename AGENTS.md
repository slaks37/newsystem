# AGENTS.md — NewSystem Repository Governance

## Product identity
**NewSystem** is an AI-powered Business System Generator.  
Tagline: **Describe Your Business. Generate Your System. Build It With AI.**  
Website: `https://newsystem.space/`  
Repository: `https://github.com/slaks37/newsystem`

NewSystem transforms business requirements, guided intake answers, and uploaded supporting documents into complete, structured system blueprints and AI-ready build prompts (Quick Prototype & Complete System) plus downloadable build packages for external AI coding platforms (Google AI Studio, Google Antigravity, ChatGPT / Codex, Claude / Claude Code, Cursor, and other compatible agents).

**Truthfulness rule:** NewSystem generates specifications, blueprints, and prompts. External AI platforms perform the actual application development. Never claim an application has been deployed or is production-ready simply because a prompt was generated.

## Preserved legacy infrastructure
- All 14 existing CMS/Blog/Leads/Editorial Drizzle tables in `lib/db/schema.ts` must remain intact.
- `/blog/*`, `/admin/*`, `/api/v1/*`, `/api/cron/publish`, `/api/leads`, `/api/newsletter`, and `cms.newsystem.space` middleware routing remain supported.
- Existing manufacturing-focused `/modules/*` and `/solutions/*` routes remain accessible as reference examples.

## Architectural & security principles
- **Tenant isolation:** Every customer workspace is scoped to an `organizationId`. Every customer API route must verify the signed JWT session and match `organizationId` on every read/write/delete.
- **Private document storage:** Never store customer-uploaded documents inside `public/`. Store privately and enforce tenant-checked access.
- **Untrusted inputs & AI safety:** Treat uploaded documents and AI outputs as untrusted until validated. Scan for prompt injection and accidental secrets. Never request passwords or API keys in ordinary uploads.
- **Provider independence:** Do not hardcode AI provider credentials or lock the platform to a single provider. Support Gemini, OpenAI-compatible, Anthropic, and deterministic synthesis fallback.
- **Honest maturity labels:** Always use `PLANNED`, `IN_DEVELOPMENT`, `PROTOTYPE`, `PILOT_AVAILABLE`, or `GENERALLY_AVAILABLE`.

## Safety & operations
- Never commit secrets. Never assume OAuth credentials.
- Never reset production data, send real emails, or deploy to production without explicit approval.
- Work incrementally and verify with `pnpm typecheck`, `pnpm test`, and `pnpm build`.
