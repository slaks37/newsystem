# NewSystem — Build Your Own Business System with AI

> **Describe Your Business. Generate Your System. Build It With AI.**

NewSystem transforms your business workflows, guided intake answers, and supporting documents into a complete 15-part system blueprint and personalized AI-ready build prompts (Quick Prototype & Complete System) plus a downloadable 20-file ZIP build package for external AI coding platforms.

## Key Capabilities
- **Public Marketing Experience (`/`)**: 7-section AI Business System Generator website with interactive 3D blueprint preview, 14 industries (+ custom "Other"), 15 system possibilities, and 6 AI platforms.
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
cp .env.example .env.local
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
