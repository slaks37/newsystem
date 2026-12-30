# NewSystem — AI Agents Toolkit

[NewSystem](https://newsystem.space/) helps people adapt reusable AI instructions to real tasks. Visitors can browse, personalize and export without accounts or provider credentials. PostgreSQL powers published content and catalog search. Visitors review the template and choose where to run it. NewSystem does not run autonomous jobs on their behalf.

## Public experience

- The home page serves HTML rendered from the published CMS. A dynamically imported Three.js scene animates the NewSystem robot. A locally rendered WebP covers reduced motion, data saving, JavaScript failure and WebGL context loss.
- `/ai-agents-toolkit` lists templates by task and category. Each stable slug has pre-rendered instructions, a sample brief, an illustrative result, editable context and Markdown and plain-text downloads.
- `/prompt-library` permanently redirects to the Agent Library. Bookmarks and the founder’s optional business brief persist in local storage. An explicit AI preview request sends replies and selected context to the configured provider.
- `/opc` groups 30 specialist interviews across eight divisions. Both tracks include 24 common skills. A founder explicitly opts into adding saved context to each export.
- `/jobs` searches 1,016 US occupational profiles, alternate titles, and selected Indonesian terms. A server-rendered directory links to each code. Each guide combines a profession or family workflow with skill and activity examples where available. `/jobs/custom` handles local and hybrid roles. Search terms are URL parameters. Local interview answers stay in browser memory until an optional AI preview request.
- `/guides/ai-agent-brief` is an Indonesian walkthrough linked from the blog. Blog publication remains in the existing CMS.

## Editing and releasing

Use `/admin/catalog` as a superadmin for publishing agents, revising interview paths, setting OPC divisions and tracks, editing occupation guides, and managing page copy. `/admin/posts` manages the blog. Existing bookmarks depend on permanent slugs. Changes take effect on the next request. Public routes only query published entries. The `/search` and admin queries compile catalog filters into parameterized PostgreSQL against the public search view. AI interpretation is optional. Raw model SQL is never executed.

For a new installation, provision an empty PostgreSQL database, configure `DATABASE_URL`, `CMS_JWT_SECRET`, a separate random `NS_OWNER_SESSION_KEY`, and `NS_TOKEN_KEY` (32 random bytes encoded in hex). Keep secrets server-side. Supply `NS_OWNER_EMAIL` and `NS_OWNER_PASSWORD` only to the one-time bootstrap. Run `pnpm dlx tsx scripts/bootstrap-catalog.ts` from the repository root with the environment explicitly exported. It initializes schema and adds missing rows. Re-running this command preserves existing edits and may restore deleted seed entries. Archive instead of deleting original entries. For an isolated local instance, unset DATABASE_URL and set `NS_CMS_LOCAL=1` when seeding and running the server. The default unconfigured preview uses the bundled catalog. SQL search requires initialization.

Under Token AI choose a supported Chat Completions endpoint, model and daily call cap. The owner can turn previews, query interpretation and blog assistance on independently. When changing endpoints, enter a new key. Rotating NS_TOKEN_KEY requires re-entering the provider token. Rotate the owner password and NS_OWNER_SESSION_KEY if the private launcher is lost. Do not put launchers, credentials, database exports or private briefs into Git.

Use `pnpm install --frozen-lockfile` and `pnpm dev` for local preview. Leave `NEXT_PUBLIC_SITE_URL` unset for canonical URLs on newsystem.space. Run the checks below, then start the production build with `pnpm start` and run `PLAYWRIGHT_TEST_BASE_URL=http://localhost:3000 pnpm test:e2e`. Verify the homepage, catalog, sample agent and sitemap on the deployed domain. Revert the release commit on main and redeploy to roll back. Keep the database intact during rollback.

The provider marks in `public/team` come from @lobehub/icons-static-svg 1.107.0 under the [MIT license](public/team/icons-license.txt). They identify example apps. Robot geometry and lighting live in `components/toolkit/robot.ts`. The WebP posters use variants 0 through 6.

### Occupation data

The [O*NET® 31.1 Database](https://www.onetcenter.org/database.html) is from the [U.S. Department of Labor, Employment and Training Administration](https://www.dol.gov/agencies/eta) (USDOL/ETA), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). O*NET® is a trademark of USDOL/ETA. NewSystem selects highlights, adds Indonesian keywords and builds interview guides. USDOL/ETA has not approved, endorsed or tested these modifications.

To reproduce `lib/data/occupations.json`, download the 31.1 Excel files Occupation Data, Job Titles, Transferable Skills and Work Activities to one directory. Run `uv run --with openpyxl scripts/import-occupations.py <directory>`. The script uses unsuppressed importance ratings and discounts items that rate highly across many occupations. Keep attribution in the directory and exports. The 23 family guides and role-specific overrides live in `lib/data/jobs.ts`.

## System Builder

NewSystem transforms your business workflows, guided intake answers, and supporting documents into a complete 15-part system blueprint and personalized AI-ready build prompts (Quick Prototype & Complete System) plus a downloadable 20-file ZIP build package for external AI coding platforms.

## Key Capabilities
- **Customer Workspace (`/workspace`, `/login`, `/register`)**: Multi-tenant isolated workspaces, multi-project management, duplicate/delete, and a **1-click isolated Demo Sandbox** pre-loaded with the flagship 70-answer **"NewSystem Built With NewSystem"** POC.
- **Guided Intake Wizard (`/workspace/[id]/intake`)**: 10 sections, 70 non-technical questions with debounced autosave, conditional logic, industry hints, recommended defaults, skip, and review screen.
- **Document Upload Center (`/workspace/[id]/documents`)**: Private tenant-scoped file storage (outside `public/`), extension/MIME/size validation, prompt-injection & accidental secret scanning, and structured document analysis.
- **AI Business Analyzer (`/workspace/[id]/analysis`)**: Provider-agnostic engine (Gemini, OpenAI-compatible, Anthropic, or built-in deterministic personalized synthesizer) distinguishing confirmed info, user assumptions, AI recommendations, missing info, and conflicts.
- **15-Part System Blueprint (`/workspace/[id]/blueprint`)**: Editable BRD, architecture, modules, database schema, ERD, RBAC, UI/UX, navigation, workflows, APIs, integrations, security, reporting, testing, and roadmap with approval gate.
- **Prompts & 20-File ZIP Export (`/workspace/[id]/prompts`)**: Quick Prototype & Complete System prompts (Sections A–K), 6 AI destination guides, copy-to-clipboard, Markdown, `system.json`, file explorer, and PKZIP download.
- **Google AI Studio Guide (`/guides/google-ai-studio`) & AI Platforms (`/platforms`)**: Dedicated 10-step illustrated tutorial and platform limitation comparisons.
- **Admin Dashboard (`/admin`, `/admin/builder`, `/admin/builder/templates`)**: Preserved CMS/Blog/Leads platform plus System Builder operations, provider status, generation run logs, and versioned prompt templates.

## Local Development

```bash
pnpm install
pnpm dev
```

Leave `DATABASE_URL` at its default placeholder to automatically use embedded PostgreSQL (`@electric-sql/pglite` in `.data/pglite`). Leave AI API keys blank to use the built-in deterministic personalized synthesizer.

## Verification Commands

```bash
pnpm typecheck
pnpm test
pnpm build
```
