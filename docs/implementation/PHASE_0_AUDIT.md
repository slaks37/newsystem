# Phase 0 — Repository Audit & Transformation Plan

**Date:** 2026-12-17  
**Source Repository:** `https://github.com/slaks37/antigravitynewsyst` (HEAD `85744a9`)  
**Target Repository:** `https://github.com/slaks37/newsystem` (local: `/Users/academy/.gemini/antigravity/scratch/newsystem`)  
**Domain:** `https://newsystem.space/` (Cloudflare DNS zone `d06d87402d0a8212a57538a96c8090d7`)

---

## 1. Baseline Audit Summary

| Area | Existing State (`antigravitynewsyst`) | Status |
| :--- | :--- | :--- |
| Framework | Next.js `15.1.7` (App Router), React `19.0.0`, TypeScript `5.7.3`, Tailwind CSS `3.4.17` | Preserved |
| Database | Drizzle ORM `0.38.3`, dual-mode `pg.Pool` (PostgreSQL/Neon) + embedded `@electric-sql/pglite` fallback | Preserved & extended |
| Existing Tables | 14 tables (`users`, `authors`, `categories`, `tags`, `posts`, `post_tags`, `post_revisions`, `media`, `leads`, `newsletter_subscribers`, `audit_logs`, `redirects`, `site_settings`, `content_ingest_records`) | Preserved untouched |
| Auth & RBAC | `jose` HS256 JWT in HTTP-only cookie (`newsystem_cms_session`), `bcryptjs`, 6 CMS roles | Extended with `CUSTOMER` role + org tenancy |
| CMS & Blog | `/admin/*` (12 pages), `/blog/*`, `/api/v1/*`, `/api/cron/publish`, `cms.newsystem.space` middleware rewrite | Preserved |
| Brand Assets | Official SVGs & PNGs in `public/brand/` + palette (`#0B1730`, `#005BFF`, `#12C9F5`, `#6366F1`) | Preserved |
| Baseline Checks | `pnpm typecheck` (0 errors), `pnpm test` (9 files, 36/36 tests passing) | Verified |

---

## 2. Gap Analysis (vs. NewSystem Master Prompt)

| Capability | Gap | Target Phase |
| :--- | :--- | :--- |
| Public positioning | Manufacturing-only OS homepage | Phase 1: Full redesign to AI Business System Generator (7 sections + interactive 3D hero) |
| Multi-tenant schema | No organizations, projects, intake, documents, analyses, blueprints, or artifacts | Phase 2–6: Add 18 tenant-aware Drizzle tables + DDL init |
| Client Intake Wizard | Missing | Phase 2: 10 sections, 70 guided questions, autosave, conditionals, review |
| Document Upload Center | Only public CMS media upload (`/public/uploads`) | Phase 2–3: Private tenant-scoped uploads, validation, prompt-injection & secret checks, analyzer |
| AI Business Analyzer | Only editorial blog assistant | Phase 3: Provider-agnostic analyzer distinguishing confirmed/assumptions/recommendations/missing/conflicts |
| System Blueprint Generator | Missing | Phase 4: 15-section editable blueprint + structured modules |
| AI Build Prompt Generator | Missing | Phase 4: Personalized Quick Prototype & Complete System prompts (Sections A–K) |
| AI Handoff & ZIP Package | Missing | Phase 5: 6 AI destinations, Google AI Studio 10-step guide, 20-file ZIP export |
| Customer Workspace | Missing (only admin CMS) | Phase 6: Auth, multi-project dashboard, duplicate/delete, history, tenant isolation |
| Admin Builder Panel | Missing | Phase 7: Platform analytics, org/project monitoring, templates, generation logs |
| Flagship POC | Missing | Phase 6/8: Pre-built 70-answer "NewSystem Built With NewSystem" sample project |

---

## 3. Technical Risks & Mitigations

1. **Public exposure of customer documents:** Never store customer uploads in `public/`. Store under `.data/uploads/<orgId>/<projectId>/` (with `/tmp/newsystem-uploads/` fallback on read-only serverless filesystems) and enforce authenticated tenant checks on download.
2. **Prompt injection in uploaded files:** Sanitize and scan uploaded text, record warnings, and wrap document excerpts inside explicit untrusted delimiters before sending to any LLM.
3. **Cross-tenant data leaks:** Every project-scoped API route resolves `organizationId` from the verified session and filters every query by both `projectId` and `organizationId`.
4. **Missing AI API keys in local/staging:** Implement a provider-agnostic AI layer (`Gemini`, `OpenAI-compatible`, `Anthropic`) with a rich deterministic personalized synthesizer fallback so the entire workflow works out of the box while honestly labeling which provider generated each artifact.
5. **Preserving legacy CMS & tests:** Keep all 14 existing tables, 6 existing roles, and existing 11 module keys in `CAPABILITY_STATUSES` intact.
