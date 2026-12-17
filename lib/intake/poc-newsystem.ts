import { AnswerMap } from "./questions";

/**
 * Part 19 — First Proof of Concept:
 * "NEWSYSTEM BUILT WITH NEWSYSTEM"
 * Complete 70-answer flagship sample dataset for testing the entire workflow.
 */
export const NEWSYSTEM_POC_META = {
  name: "NewSystem Platform (Flagship POC)",
  industry: "Other",
  customIndustry: "Technology / Software Platform",
  description:
    "AI-powered Business System Generator that transforms business requirements, guided intake answers, and documents into complete system blueprints and AI-ready build prompts.",
};

export const NEWSYSTEM_POC_ANSWERS: AnswerMap = {
  1: "NewSystem",
  2: "Stefen Laksana — Founder & Chief Product Officer",
  3: "Other",
  4: "NewSystem is an AI-powered Business System Generator that enables non-technical business owners to create their own business software without knowing how to code. Users describe their business, complete a guided 70-question intake, upload supporting documents, review a structured system blueprint, and export personalized AI-ready build prompts and specification packages for external AI coding platforms like Google AI Studio.",
  5: "Guided 70-question business intake wizard, secure document upload & analysis center, AI business analyzer, 15-part editable system blueprint generator, two-mode AI build prompt generator (Quick Prototype & Complete System), AI platform onboarding guides, downloadable 20-file ZIP build package, multi-tenant customer workspace, and internal admin dashboard.",
  6: "Fully remote / online only",
  7: "2–10 employees",
  8: "Jakarta, Indonesia — IDR / USD — Asia/Jakarta (WIB, UTC+7)",
  9: "https://newsystem.space/",

  10: "Traditional off-the-shelf software is either too rigid, too expensive, or forces businesses into someone else's workflow. Meanwhile, external AI coding tools (like Google AI Studio) can now build real applications — if given a complete, structured, unambiguous business specification. NewSystem bridges the gap between non-technical founders and AI coding agents.",
  11: "Business owners struggle to translate their operations into structured software requirements; generic AI prompts produce shallow mockups that miss permissions, workflows, database rules, and edge cases; consultants are expensive and slow.",
  12: [
    "Speed of daily operations",
    "Data accuracy & fewer manual errors",
    "Customer communication & satisfaction",
    "Team accountability & task tracking",
  ],
  13: "Launch the working platform on newsystem.space, validate the end-to-end journey with pilot business owners across Retail, F&B, Laundry, and Manufacturing, and enable founders to go from blank page to interactive Google AI Studio prototype in under 30 minutes.",
  14: "Intake completion rate >= 70%, 100% of generated prompts personalized with real customer answers, ZIP export validated cleanly across platforms, zero cross-tenant data leaks, and successful prototype generation inside Google AI Studio Build.",
  15: "A seamless end-to-end flow: intake questionnaire -> AI analysis -> editable blueprint -> Quick Prototype prompt -> copy-to-clipboard -> Google AI Studio Build guide.",

  16: "1. Visitor lands on newsystem.space and clicks Build My Business System -> 2. Creates an isolated workspace account -> 3. Completes the 10-section (70-question) guided intake wizard with autosave -> 4. Optionally uploads SOPs, spreadsheets, or catalogs -> 5. Runs AI Business Analysis and approves confirmed facts/assumptions -> 6. Generates and edits the 15-part System Blueprint and approves it -> 7. Selects target AI platform (e.g., Google AI Studio) and generates Quick Prototype and Complete System prompts -> 8. Copies prompt or downloads full ZIP build package -> 9. Builds prototype in external AI platform -> 10. Returns to revise answers and regenerate updated specs.",
  17: ["Website / online form", "WhatsApp / chat apps"],
  18: "Draft -> Intake In Progress -> Analyzed (Review Pending) -> Analysis Approved -> Blueprint Generated -> Blueprint Approved -> Prompts & Package Generated -> Iterating.",
  19: "Customers drive their own projects self-service inside their isolated workspace. Internal admins monitor generation health, manage prompt/question templates, and assist pilot users.",
  20: "Digital delivery inside the customer workspace: instant prompt preview, copy-to-clipboard, Markdown export, system.json export, and downloadable ZIP build package.",
  21: "Users can contact support via WhatsApp/email or submit feedback forms; failed AI generation runs are logged in admin monitoring for diagnosis and safe retry.",
  22: "Previously, requirements discovery, PRD writing, ERD drafting, and prompt crafting were done manually in documents and spreadsheets.",

  23: "Product, Engineering, AI & Prompt Architecture, Customer Success / Pilot Support, Content & Marketing, Administration.",
  24: "Customer (Workspace Owner), Workspace Member, Superadmin, Content Manager, Editor, Reviewer, Author, Marketing Lead Manager.",
  25: "Customers create projects, answer intake, upload documents, approve analyses/blueprints, and export prompts. Superadmins manage platform settings, templates, AI destinations, and monitor generation runs. Content roles manage the public blog and CMS.",
  26: "Customers can strictly access only their own organization's projects, documents, analyses, blueprints, and artifacts. Admins can view operational metrics and inspect projects only with proper authorization and audit trails.",
  27: "Customers approve their own business analyses and blueprints, and can delete/export their own data. Only Superadmins/Content Managers can modify platform prompt templates, question catalogs, and publish blog posts.",
  28: "Stefen Laksana (Founder / Superadmin)",

  29: [
    "CRM / Customer Database",
    "Workflow & Approvals",
    "Customer Self-Service Portal",
    "Executive Dashboard & BI",
  ],
  30: "Team collaboration comments inside workspaces, version-to-version blueprint diff viewer, direct GitHub repository push, Stripe/Midtrans subscription billing, custom white-label PDF export.",
  31: "Customer workspace dashboard (project list, intake progress, recent history). Admin dashboard (total organizations, projects, intake completion rate, AI generation runs, success/failure rate, provider status, recent audit logs).",
  32: "Registration/login form, new project creation form, 70-question guided intake wizard, document upload form, blueprint editor forms, lead/contact form, admin template editor.",
  33: "In-app autosave confirmation, document security warning banners (prompt injection / accidental credentials), generation completion/failure status alerts, optional email notifications for leads.",
  34: "Customer review & approval of Business Analysis before generating blueprint; customer approval of System Blueprint before finalizing prompts; human-in-the-loop disclaimer before executing generated prompts in external AI tools.",
  35: "Autosaving intake responses, scanning uploaded documents for secrets/prompt injection, mapping document findings to intake questions, compiling the 20-file ZIP build package, logging generation runs and audit events.",

  36: "Yes, for basic reports",
  37: "Existing PostgreSQL / Drizzle CMS database with 14 tables (must be preserved alongside 18 new tenant-aware tables).",
  38: "Yes, documented and up to date",
  39: "Organizations, users, leads, and newsletter subscribers stored in PostgreSQL.",
  40: "14 industry templates, 15 system possibility examples, 10 intake sections / 70 questions, 6 AI platform guides, prompt templates.",
  41: "20-file Markdown + JSON build package inside ZIP archive, plus downloadable system.json and standalone prompt Markdown files.",
  42: "Preserve all existing CMS blog posts, categories, tags, authors, leads, newsletter subscribers, redirects, and audit logs.",

  43: "GitHub, Vercel, Cloudflare, Google AI Studio, Neon PostgreSQL, Google Workspace, WhatsApp Business.",
  44: "Google Workspace / Gmail",
  45: ["WhatsApp Business", "Email", "In-app notifications only"],
  46: "Manual payment recording only (cash/transfer)",
  47: "None",
  48: "Yes, include AI assistant features",
  49: "Analyze uploaded business documents, synthesize 70-question intake into structured business analysis (separating confirmed facts, assumptions, recommendations, missing info, and conflicts), generate 15-part system blueprints, and craft personalized Quick Prototype and Complete System build prompts.",
  50: "Standard internal API only (Recommended default)",

  51: ["Desktop / Laptop browser", "Tablet (counter / shop floor)", "Smartphone (mobile browser)"],
  52: "Responsive Web / PWA on Android & iOS (Recommended)",
  53: "No, reliable internet (online-first)",
  54: "Multi-company / franchise (strict tenant isolation)",
  55: "Customer portal / tracking link",
  56: "Bilingual (English + Indonesian)",
  57: "Standard WCAG AA contrast, keyboard navigation, focus-visible rings, and mobile-friendly tap targets",

  58: "Customer business descriptions, SOP documents, pricing catalogs, financial reports, generated blueprints, user emails, and hashed passwords.",
  59: "Only the owning customer organization (strict organization_id isolation). Internal admins have restricted, audited oversight access only.",
  60: "Yes, full immutable audit logs (Recommended)",
  61: "Yes, threshold-based approvals",
  62: "Indonesian UU PDP privacy principles (consent, tenant isolation, data export & deletion), honest product maturity disclosure.",
  63: "5 years (Recommended)",

  64: "Extend / modernize an existing application",
  65: "Yes, newsystem.space (DNS managed on Cloudflare)",
  66: "Vercel / Netlify + managed PostgreSQL",
  67: "Next.js App Router + Drizzle + PostgreSQL",
  68: "Yes, full source code ownership (Recommended)",
  69: "Managed cloud hosting (Recommended)",
  70: "Prototype right away (days), full rollout in 1–2 months",
};
