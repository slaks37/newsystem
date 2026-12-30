# NewSystem — AI Agents Toolkit

[NewSystem](https://newsystem.space/) helps people adapt reusable AI instructions to real tasks. The public toolkit works without an account, a database or model credentials. Visitors review the template and choose where to run it. NewSystem does not run autonomous jobs on their behalf.

## Public experience

- The home page serves static HTML. A dynamically imported Three.js scene animates the NewSystem N mark. A locally rendered WebP covers reduced motion, data saving, JavaScript failure and WebGL context loss.
- `/ai-agents-toolkit` lists templates by task and category. Each stable slug has pre-rendered instructions, a sample brief, an illustrative result, editable context and a text download.
- `/prompt-library` permanently redirects to the Agent Library. Only bookmark slugs persist in the browser. The editor does not send its contents to a server.
- `/guides/ai-agent-brief` is an Indonesian walkthrough linked from the blog. Blog publication remains in the existing CMS.

## Editing and releasing

Edit `lib/data/agents.ts` on a branch. Keep unique slugs stable and add a redirect in Next configuration before changing one. The first four agents are featured. Keep the meeting example on the home page consistent with that record. Update the typed fields for task, summary, opening question, two focus paths, workflow and example. Branching questions in `lib/data/interview.ts` run locally, using user choices and keyword rules. Exported instructions continue the adaptive interview inside the AI app selected by the visitor. The catalog, detail pages, sitemap, metadata and JSON-LD are generated on build. New public templates are maintained in Git separately from CMS-managed blog posts. Never put private briefs or secrets in the repository.

Use `pnpm install --frozen-lockfile` and `pnpm dev` for local preview. Leave `NEXT_PUBLIC_SITE_URL` unset for canonical URLs on newsystem.space. Run the checks below, then start the production build with `pnpm start` and run `PLAYWRIGHT_TEST_BASE_URL=http://localhost:3000 pnpm test:e2e`. Verify the homepage, catalog, sample agent and sitemap on the deployed domain. Revert the release commit on main and redeploy to roll back. No database migration is needed for the toolkit.

The provider marks in `public/team` come from @lobehub/icons-static-svg 1.107.0 under the [MIT license](public/team/icons-license.txt). They identify example apps. The brand geometry, shaders and studio lighting live in `components/toolkit/Emblem.ts`. The 12 static category illustrations use the same studio in `scripts/agent-art.ts`.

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
