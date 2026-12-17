import {
  pgTable,
  text,
  varchar,
  timestamp,
  boolean,
  integer,
  jsonb,
  primaryKey,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

/**
 * 1. Users & RBAC
 * Roles: SUPERADMIN | CONTENT_MANAGER | EDITOR | REVIEWER | AUTHOR | MARKETING_LEAD_MANAGER
 */
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: varchar("name", { length: 150 }).notNull(),
  role: varchar("role", { length: 50 }).notNull().default("AUTHOR"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 2. Authors
 */
export const authors = pgTable("authors", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  email: varchar("email", { length: 255 }),
  role: varchar("role", { length: 150 }),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  socialLinks: jsonb("social_links").$type<Record<string, string>>(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 3. Categories (11 initial categories)
 */
export const categories = pgTable("categories", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  description: text("description"),
  seoTitle: varchar("seo_title", { length: 255 }),
  seoDescription: text("seo_description"),
  featuredImage: text("featured_image"),
  displayOrder: integer("display_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 4. Tags
 */
export const tags = pgTable("tags", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/**
 * 5. Posts (Articles)
 * Workflow: DRAFT | IN_REVIEW | CHANGES_REQUESTED | APPROVED | SCHEDULED | PUBLISHED | ARCHIVED
 */
export const posts = pgTable("posts", {
  id: varchar("id", { length: 36 }).primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 300 }).notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(), // HTML / Markdown / Rich-Text blocks JSON
  coverImage: text("cover_image"),
  coverImageAlt: varchar("cover_image_alt", { length: 300 }),
  primaryCategoryId: varchar("primary_category_id", { length: 36 }).references(
    () => categories.id
  ),
  authorId: varchar("author_id", { length: 36 }).references(() => authors.id),
  sources: jsonb("sources").$type<Array<{ title: string; url?: string; notes?: string }>>(),
  seoTitle: varchar("seo_title", { length: 300 }),
  seoDescription: text("seo_description"),
  canonicalUrl: text("canonical_url"),
  ogImage: text("og_image"),
  featured: boolean("featured").notNull().default(false),
  status: varchar("status", { length: 50 }).notNull().default("DRAFT"),
  scheduledPublishAt: timestamp("scheduled_publish_at"),
  publishedAt: timestamp("published_at"),
  readingTimeMinutes: integer("reading_time_minutes").notNull().default(5),
  revisionCount: integer("revision_count").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 6. Post Tags Mapping
 */
export const postTags = pgTable(
  "post_tags",
  {
    postId: varchar("post_id", { length: 36 })
      .notNull()
      .references(() => posts.id, { onDelete: "cascade" }),
    tagId: varchar("tag_id", { length: 36 })
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.postId, t.tagId] })]
);

/**
 * 7. Post Revisions (Version History & Rollback)
 */
export const postRevisions = pgTable("post_revisions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  postId: varchar("post_id", { length: 36 })
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  editorId: varchar("editor_id", { length: 36 }).references(() => users.id),
  revisionNumber: integer("revision_number").notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  changeNotes: text("change_notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/**
 * 8. Media Library
 */
export const media = pgTable("media", {
  id: varchar("id", { length: 36 }).primaryKey(),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  fileUrl: text("file_url").notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  fileSize: integer("file_size").notNull(),
  dimensions: varchar("dimensions", { length: 50 }),
  altText: varchar("alt_text", { length: 300 }),
  caption: text("caption"),
  attribution: text("attribution"),
  uploaderId: varchar("uploader_id", { length: 36 }).references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/**
 * 9. Leads (Contact, Demo Requests, Design Partner Registrations)
 */
export const leads = pgTable("leads", {
  id: varchar("id", { length: 36 }).primaryKey(),
  formType: varchar("form_type", { length: 50 }).notNull(), // 'CONTACT' | 'DEMO_REQUEST' | 'DESIGN_PARTNER'
  fullName: varchar("full_name", { length: 150 }).notNull(),
  businessEmail: varchar("business_email", { length: 255 }).notNull(),
  phoneNumber: varchar("phone_number", { length: 50 }),
  company: varchar("company", { length: 200 }).notNull(),
  industry: varchar("industry", { length: 100 }),
  plantCount: integer("plant_count"),
  employeeRange: varchar("employee_range", { length: 50 }),
  productionType: varchar("production_type", { length: 100 }), // MTO, MTS, Batch, Discrete, etc.
  businessProblem: text("business_problem"),
  sourcePage: varchar("source_page", { length: 255 }),
  utmSource: varchar("utm_source", { length: 100 }),
  utmMedium: varchar("utm_medium", { length: 100 }),
  utmCampaign: varchar("utm_campaign", { length: 100 }),
  consent: boolean("consent").notNull().default(true),
  status: varchar("status", { length: 50 }).notNull().default("NEW"), // NEW | CONTACTED | QUALIFIED | IN_DISCUSSION | CLOSED
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 10. Newsletter Subscriptions
 */
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: varchar("id", { length: 36 }).primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  consent: boolean("consent").notNull().default(true),
  status: varchar("status", { length: 50 }).notNull().default("SUBSCRIBED"), // SUBSCRIBED | UNSUBSCRIBED
  sourcePage: varchar("source_page", { length: 255 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 11. Editorial Activity / Audit Logs
 */
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("user_id", { length: 36 }),
  userEmail: varchar("user_email", { length: 255 }),
  action: varchar("action", { length: 100 }).notNull(),
  targetType: varchar("target_type", { length: 100 }).notNull(),
  targetId: varchar("target_id", { length: 100 }),
  notes: text("notes"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/**
 * 12. SEO Redirects
 */
export const redirects = pgTable("redirects", {
  id: varchar("id", { length: 36 }).primaryKey(),
  sourcePath: varchar("source_path", { length: 500 }).notNull().unique(),
  targetPath: varchar("target_path", { length: 500 }).notNull(),
  statusCode: integer("status_code").notNull().default(301),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/**
 * 13. Site Settings (Key-Value)
 */
export const siteSettings = pgTable("site_settings", {
  key: varchar("key", { length: 100 }).primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 14. Ingestion Records (n8n / Make / External APIs)
 */
export const contentIngestRecords = pgTable("content_ingest_records", {
  id: varchar("id", { length: 36 }).primaryKey(),
  sourceSystem: varchar("source_system", { length: 100 }).notNull(),
  externalId: varchar("external_id", { length: 200 }),
  normalizedTitle: varchar("normalized_title", { length: 300 }).notNull(),
  rawPayload: jsonb("raw_payload").notNull(),
  status: varchar("status", { length: 50 }).notNull().default("QUEUED"), // QUEUED | PROCESSED | REJECTED | DUPLICATE
  postId: varchar("post_id", { length: 36 }).references(() => posts.id),
  errorLog: text("error_log"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ============================================================================
// NEWSYSTEM 2.0 — AI BUSINESS SYSTEM GENERATOR (TENANT-AWARE ENTITIES)
// ============================================================================

/**
 * 15. Organizations (Tenant Boundary)
 */
export const organizations = pgTable("organizations", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  ownerUserId: varchar("owner_user_id", { length: 36 }).references(() => users.id, {
    onDelete: "set null",
  }),
  plan: varchar("plan", { length: 50 }).notNull().default("FREE_PILOT"),
  isDemo: boolean("is_demo").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 16. Organization Members
 */
export const organizationMembers = pgTable(
  "organization_members",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: varchar("role", { length: 30 }).notNull().default("OWNER"), // OWNER | ADMIN | MEMBER
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("org_members_org_user_uidx").on(t.organizationId, t.userId)]
);

/**
 * 17. Customer Projects
 */
export const projects = pgTable(
  "projects",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    ownerUserId: varchar("owner_user_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull(),
    industry: varchar("industry", { length: 120 }).notNull().default("Other"),
    customIndustry: varchar("custom_industry", { length: 200 }),
    description: text("description"),
    status: varchar("status", { length: 40 }).notNull().default("DRAFT"),
    // DRAFT | INTAKE_IN_PROGRESS | ANALYZED | BLUEPRINT_APPROVED | GENERATED
    maturityLabel: varchar("maturity_label", { length: 40 }).notNull().default("PROTOTYPE"),
    isSample: boolean("is_sample").notNull().default(false),
    privacyConsent: boolean("privacy_consent").notNull().default(true),
    answeredCount: integer("answered_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [
    index("projects_org_idx").on(t.organizationId),
    uniqueIndex("projects_org_slug_uidx").on(t.organizationId, t.slug),
  ]
);

/**
 * 18. Business Profiles (Normalized Snapshot of Section 1)
 */
export const businessProfiles = pgTable("business_profiles", {
  id: varchar("id", { length: 64 }).primaryKey(),
  projectId: varchar("project_id", { length: 64 })
    .notNull()
    .unique()
    .references(() => projects.id, { onDelete: "cascade" }),
  organizationId: varchar("organization_id", { length: 64 })
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  businessName: varchar("business_name", { length: 200 }).notNull().default(""),
  ownerContact: varchar("owner_contact", { length: 200 }).default(""),
  industry: varchar("industry", { length: 120 }).default("Other"),
  description: text("description").default(""),
  mainProducts: text("main_products").default(""),
  branchCount: varchar("branch_count", { length: 80 }).default(""),
  employeeCount: varchar("employee_count", { length: 80 }).default(""),
  locationTimezone: varchar("location_timezone", { length: 200 }).default(""),
  websiteOrSocial: varchar("website_or_social", { length: 300 }).default(""),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 19. Intake Sections (Template Catalog)
 */
export const intakeSections = pgTable("intake_sections", {
  id: varchar("id", { length: 64 }).primaryKey(),
  key: varchar("key", { length: 80 }).notNull().unique(),
  number: integer("number").notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

/**
 * 20. Intake Questions (Template Catalog)
 */
export const intakeQuestions = pgTable("intake_questions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  sectionId: varchar("section_id", { length: 64 })
    .notNull()
    .references(() => intakeSections.id, { onDelete: "cascade" }),
  number: integer("number").notNull().unique(),
  code: varchar("code", { length: 20 }).notNull().unique(),
  prompt: text("prompt").notNull(),
  helpText: text("help_text").notNull(),
  example: text("example"),
  fieldType: varchar("field_type", { length: 30 }).notNull().default("text"),
  optionsJson: jsonb("options_json").$type<string[]>(),
  defaultValue: jsonb("default_value").$type<unknown>(),
  required: boolean("required").notNull().default(false),
  conditionalOnJson: jsonb("conditional_on_json").$type<Record<string, unknown> | null>(),
  industriesJson: jsonb("industries_json").$type<string[] | null>(),
  sortOrder: integer("sort_order").notNull().default(0),
});

/**
 * 21. Intake Responses (Per-Project Answers, Q1–Q70)
 */
export const intakeResponses = pgTable(
  "intake_responses",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    questionNumber: integer("question_number").notNull(),
    sectionNumber: integer("section_number").notNull(),
    answerValue: jsonb("answer_value").$type<unknown>(),
    skipped: boolean("skipped").notNull().default(false),
    updatedByUserId: varchar("updated_by_user_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("intake_responses_proj_q_uidx").on(t.projectId, t.questionNumber),
    index("intake_responses_org_idx").on(t.organizationId),
  ]
);

/**
 * 22. Uploaded Documents (Private Tenant-Scoped Storage)
 */
export const uploadedDocuments = pgTable(
  "uploaded_documents",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    uploaderUserId: varchar("uploader_user_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    filename: varchar("filename", { length: 255 }).notNull(),
    originalName: varchar("original_name", { length: 255 }).notNull(),
    mimeType: varchar("mime_type", { length: 150 }).notNull(),
    fileSize: integer("file_size").notNull(),
    storagePath: text("storage_path").notNull(),
    category: varchar("category", { length: 80 }).notNull().default("GENERAL"),
    extractedText: text("extracted_text"),
    status: varchar("status", { length: 30 }).notNull().default("UPLOADED"), // UPLOADED | ANALYZED | FAILED
    securityFlags: jsonb("security_flags").$type<string[]>().notNull().default([]),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("uploaded_docs_proj_org_idx").on(t.projectId, t.organizationId)]
);

/**
 * 23. Document Analysis Findings
 */
export const documentAnalysis = pgTable("document_analysis", {
  id: varchar("id", { length: 64 }).primaryKey(),
  documentId: varchar("document_id", { length: 64 })
    .notNull()
    .unique()
    .references(() => uploadedDocuments.id, { onDelete: "cascade" }),
  projectId: varchar("project_id", { length: 64 })
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
  organizationId: varchar("organization_id", { length: 64 })
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  summary: text("summary").notNull(),
  extractedEntities: jsonb("extracted_entities").$type<string[]>().notNull().default([]),
  workflows: jsonb("workflows").$type<string[]>().notNull().default([]),
  businessRules: jsonb("business_rules").$type<string[]>().notNull().default([]),
  missingInfo: jsonb("missing_info").$type<string[]>().notNull().default([]),
  conflicts: jsonb("conflicts").$type<string[]>().notNull().default([]),
  duplicates: jsonb("duplicates").$type<string[]>().notNull().default([]),
  linkedQuestions: jsonb("linked_questions").$type<number[]>().notNull().default([]),
  injectionWarnings: jsonb("injection_warnings").$type<string[]>().notNull().default([]),
  providerUsed: varchar("provider_used", { length: 80 }).notNull().default("deterministic"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/**
 * 24. Business Analyses (Versioned, Approval-Gated)
 */
export const businessAnalyses = pgTable(
  "business_analyses",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    version: integer("version").notNull().default(1),
    status: varchar("status", { length: 30 }).notNull().default("DRAFT"), // DRAFT | APPROVED
    summary: text("summary").notNull(),
    businessModel: text("business_model").notNull(),
    operationalStructure: text("operational_structure").notNull(),
    confirmedInfo: jsonb("confirmed_info").$type<string[]>().notNull().default([]),
    userAssumptions: jsonb("user_assumptions").$type<string[]>().notNull().default([]),
    aiRecommendations: jsonb("ai_recommendations").$type<string[]>().notNull().default([]),
    missingInfo: jsonb("missing_info").$type<string[]>().notNull().default([]),
    conflictingInfo: jsonb("conflicting_info").$type<string[]>().notNull().default([]),
    clarifyingQuestions: jsonb("clarifying_questions").$type<string[]>().notNull().default([]),
    painPoints: jsonb("pain_points").$type<string[]>().notNull().default([]),
    automationOpportunities: jsonb("automation_opportunities").$type<string[]>().notNull().default([]),
    reportingNeeds: jsonb("reporting_needs").$type<string[]>().notNull().default([]),
    integrationNeeds: jsonb("integration_needs").$type<string[]>().notNull().default([]),
    securityConstraints: jsonb("security_constraints").$type<string[]>().notNull().default([]),
    providerUsed: varchar("provider_used", { length: 80 }).notNull().default("deterministic"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    approvedAt: timestamp("approved_at"),
  },
  (t) => [index("business_analyses_proj_idx").on(t.projectId)]
);

/**
 * 25. System Blueprints (15-Part Versioned & Editable Architecture)
 */
export const systemBlueprints = pgTable(
  "system_blueprints",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    version: integer("version").notNull().default(1),
    status: varchar("status", { length: 30 }).notNull().default("DRAFT"), // DRAFT | APPROVED
    brd: jsonb("brd").$type<Record<string, unknown>>().notNull(),
    architecture: jsonb("architecture").$type<Record<string, unknown>>().notNull(),
    databaseSchema: jsonb("database_schema").$type<unknown[]>().notNull(),
    erModel: jsonb("er_model").$type<unknown[]>().notNull(),
    rolesPermissions: jsonb("roles_permissions").$type<unknown[]>().notNull(),
    uiUxBlueprint: jsonb("ui_ux_blueprint").$type<Record<string, unknown>>().notNull(),
    navigation: jsonb("navigation").$type<unknown[]>().notNull(),
    workflows: jsonb("workflows").$type<unknown[]>().notNull(),
    apiRequirements: jsonb("api_requirements").$type<unknown[]>().notNull(),
    integrations: jsonb("integrations").$type<unknown[]>().notNull(),
    securityArchitecture: jsonb("security_architecture").$type<Record<string, unknown>>().notNull(),
    reporting: jsonb("reporting").$type<unknown[]>().notNull(),
    testingRequirements: jsonb("testing_requirements").$type<Record<string, unknown>>().notNull(),
    roadmap: jsonb("roadmap").$type<unknown[]>().notNull(),
    providerUsed: varchar("provider_used", { length: 80 }).notNull().default("deterministic"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    approvedAt: timestamp("approved_at"),
  },
  (t) => [index("system_blueprints_proj_idx").on(t.projectId)]
);

/**
 * 26. System Modules (Per-Blueprint Detailed Module Specs)
 */
export const systemModules = pgTable(
  "system_modules",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    blueprintId: varchar("blueprint_id", { length: 64 })
      .notNull()
      .references(() => systemBlueprints.id, { onDelete: "cascade" }),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 160 }).notNull(),
    slug: varchar("slug", { length: 160 }).notNull(),
    purpose: text("purpose").notNull(),
    usersJson: jsonb("users_json").$type<string[]>().notNull().default([]),
    featuresJson: jsonb("features_json").$type<string[]>().notNull().default([]),
    inputsJson: jsonb("inputs_json").$type<string[]>().notNull().default([]),
    outputsJson: jsonb("outputs_json").$type<string[]>().notNull().default([]),
    businessRulesJson: jsonb("business_rules_json").$type<string[]>().notNull().default([]),
    dependenciesJson: jsonb("dependencies_json").$type<string[]>().notNull().default([]),
    acceptanceCriteriaJson: jsonb("acceptance_criteria_json").$type<string[]>().notNull().default([]),
    priority: varchar("priority", { length: 20 }).notNull().default("CORE"), // CORE | HIGH | PHASE_2
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [index("system_modules_bp_idx").on(t.blueprintId)]
);

/**
 * 27. Build Artifacts (Generated Quick Prototype & Complete System Prompts)
 */
export const buildArtifacts = pgTable(
  "build_artifacts",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    blueprintVersion: integer("blueprint_version").notNull().default(1),
    mode: varchar("mode", { length: 30 }).notNull(), // QUICK_PROTOTYPE | COMPLETE_SYSTEM
    destinationKey: varchar("destination_key", { length: 60 }).notNull().default("google-ai-studio"),
    version: integer("version").notNull().default(1),
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content").notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("build_artifacts_proj_idx").on(t.projectId)]
);

/**
 * 28. Prompt Templates (Admin-Managed Templates)
 */
export const promptTemplates = pgTable("prompt_templates", {
  id: varchar("id", { length: 64 }).primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 200 }).notNull(),
  mode: varchar("mode", { length: 30 }).notNull(),
  destinationKey: varchar("destination_key", { length: 60 }).notNull().default("all"),
  version: integer("version").notNull().default(1),
  templateBody: text("template_body").notNull(),
  active: boolean("active").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * 29. Generation Runs (Observability & Monitoring)
 */
export const generationRuns = pgTable(
  "generation_runs",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    userId: varchar("user_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    runType: varchar("run_type", { length: 40 }).notNull(),
    // DOC_ANALYSIS | BUSINESS_ANALYSIS | BLUEPRINT | PROMPT_QUICK | PROMPT_COMPLETE | PACKAGE_ZIP
    status: varchar("status", { length: 30 }).notNull().default("RUNNING"), // RUNNING | COMPLETED | FAILED
    provider: varchar("provider", { length: 60 }).notNull().default("deterministic"),
    model: varchar("model", { length: 120 }),
    durationMs: integer("duration_ms"),
    errorMessage: text("error_message"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    completedAt: timestamp("completed_at"),
  },
  (t) => [index("generation_runs_org_idx").on(t.organizationId)]
);

/**
 * 30. AI Destinations (Supported External Coding Platforms)
 */
export const aiDestinations = pgTable("ai_destinations", {
  id: varchar("id", { length: 64 }).primaryKey(),
  key: varchar("key", { length: 60 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  tagline: varchar("tagline", { length: 240 }).notNull(),
  description: text("description").notNull(),
  officialUrl: text("official_url").notNull(),
  setupSteps: jsonb("setup_steps").$type<string[]>().notNull().default([]),
  promptFormat: varchar("prompt_format", { length: 120 }).notNull(),
  packageInstructions: text("package_instructions").notNull(),
  limitations: jsonb("limitations").$type<string[]>().notNull().default([]),
  supportsDirectBuild: boolean("supports_direct_build").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

/**
 * 31. Generation History (Customer-Visible Audit & Event Timeline)
 */
export const generationHistory = pgTable(
  "generation_history",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    projectId: varchar("project_id", { length: 64 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    organizationId: varchar("organization_id", { length: 64 })
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    userId: varchar("user_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    eventType: varchar("event_type", { length: 60 }).notNull(),
    summary: text("summary").notNull(),
    artifactId: varchar("artifact_id", { length: 64 }),
    version: integer("version"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("generation_history_proj_idx").on(t.projectId)]
);
