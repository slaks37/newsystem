import { sql } from "drizzle-orm";
import { getDatabase } from "./index";

export async function initializeDatabase(): Promise<void> {
  const db = getDatabase();

  const ddlStatements = [
    `CREATE TABLE IF NOT EXISTS ns_catalog (
      slug text PRIMARY KEY, kind text NOT NULL, data jsonb NOT NULL,
      keywords text NOT NULL DEFAULT '', position int NOT NULL DEFAULT 5000,
      published boolean NOT NULL DEFAULT false, featured boolean NOT NULL DEFAULT false,
      revision int NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS ns_pages (id int PRIMARY KEY, value jsonb NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS ns_provider (id int PRIMARY KEY, endpoint text NOT NULL,
     model text NOT NULL, secret text NOT NULL, overview boolean NOT NULL, search boolean NOT NULL, daily int NOT NULL)`,
    `ALTER TABLE ns_provider ADD COLUMN IF NOT EXISTS editorial boolean NOT NULL DEFAULT false`,
    `CREATE TABLE IF NOT EXISTS ns_ai_usage (day date NOT NULL DEFAULT current_date, bucket text NOT NULL, calls int NOT NULL, PRIMARY KEY(day,bucket))`,
    `CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(36) PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      name VARCHAR(150) NOT NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'AUTHOR',
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS authors (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      slug VARCHAR(150) NOT NULL UNIQUE,
      email VARCHAR(255),
      role VARCHAR(150),
      bio TEXT,
      avatar_url TEXT,
      social_links JSONB,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS categories (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      slug VARCHAR(150) NOT NULL UNIQUE,
      description TEXT,
      seo_title VARCHAR(255),
      seo_description TEXT,
      featured_image TEXT,
      display_order INTEGER NOT NULL DEFAULT 0,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS tags (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      slug VARCHAR(100) NOT NULL UNIQUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS posts (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(300) NOT NULL,
      slug VARCHAR(300) NOT NULL UNIQUE,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      cover_image TEXT,
      cover_image_alt VARCHAR(300),
      primary_category_id VARCHAR(36) REFERENCES categories(id) ON DELETE SET NULL,
      author_id VARCHAR(36) REFERENCES authors(id) ON DELETE SET NULL,
      sources JSONB,
      seo_title VARCHAR(300),
      seo_description TEXT,
      canonical_url TEXT,
      og_image TEXT,
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      status VARCHAR(50) NOT NULL DEFAULT 'DRAFT',
      scheduled_publish_at TIMESTAMP,
      published_at TIMESTAMP,
      reading_time_minutes INTEGER NOT NULL DEFAULT 5,
      revision_count INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE OR REPLACE VIEW ns_public_search AS
    SELECT data->>'name' AS title, CASE WHEN kind='agent' THEN '/ai-agents-toolkit/'||slug WHEN kind='custom' THEN '/jobs/custom' ELSE '/jobs/'||substr(slug,5) END AS url,
    CASE WHEN kind='custom' THEN 'job' ELSE kind END AS kind, data->>'category' AS category,
    data->'opc'->>'division' AS division,data->'opc'->>'track' AS track,
    lower(concat_ws(' ',slug,data->>'name',data->>'summary',data->>'category',data->'opc'->>'division',data->>'paths',keywords)) AS search_text
    FROM ns_catalog WHERE published
    UNION ALL
    SELECT p.title, '/blog/'||p.slug,'article',c.name,NULL,NULL,lower(concat_ws(' ',p.title,p.excerpt,c.name,p.content))
    FROM posts p LEFT JOIN categories c ON c.id=p.primary_category_id WHERE p.status='PUBLISHED' AND p.published_at<=now()`,
    `CREATE TABLE IF NOT EXISTS post_tags (
      post_id VARCHAR(36) NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      tag_id VARCHAR(36) NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
      PRIMARY KEY (post_id, tag_id)
    );`,

    `CREATE TABLE IF NOT EXISTS post_revisions (
      id VARCHAR(36) PRIMARY KEY,
      post_id VARCHAR(36) NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      editor_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      revision_number INTEGER NOT NULL,
      title VARCHAR(300) NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      change_notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS media (
      id VARCHAR(36) PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      file_url TEXT NOT NULL,
      mime_type VARCHAR(100) NOT NULL,
      file_size INTEGER NOT NULL,
      dimensions VARCHAR(50),
      alt_text VARCHAR(300),
      caption TEXT,
      attribution TEXT,
      uploader_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS leads (
      id VARCHAR(36) PRIMARY KEY,
      form_type VARCHAR(50) NOT NULL,
      full_name VARCHAR(150) NOT NULL,
      business_email VARCHAR(255) NOT NULL,
      phone_number VARCHAR(50),
      company VARCHAR(200) NOT NULL,
      industry VARCHAR(100),
      plant_count INTEGER,
      employee_range VARCHAR(50),
      production_type VARCHAR(100),
      business_problem TEXT,
      source_page VARCHAR(255),
      utm_source VARCHAR(100),
      utm_medium VARCHAR(100),
      utm_campaign VARCHAR(100),
      consent BOOLEAN NOT NULL DEFAULT TRUE,
      status VARCHAR(50) NOT NULL DEFAULT 'NEW',
      notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id VARCHAR(36) PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      consent BOOLEAN NOT NULL DEFAULT TRUE,
      status VARCHAR(50) NOT NULL DEFAULT 'SUBSCRIBED',
      source_page VARCHAR(255),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS audit_logs (
      id VARCHAR(36) PRIMARY KEY,
      user_id VARCHAR(36),
      user_email VARCHAR(255),
      action VARCHAR(100) NOT NULL,
      target_type VARCHAR(100) NOT NULL,
      target_id VARCHAR(100),
      notes TEXT,
      metadata JSONB,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS redirects (
      id VARCHAR(36) PRIMARY KEY,
      source_path VARCHAR(500) NOT NULL UNIQUE,
      target_path VARCHAR(500) NOT NULL,
      status_code INTEGER NOT NULL DEFAULT 301,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS site_settings (
      key VARCHAR(100) PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS content_ingest_records (
      id VARCHAR(36) PRIMARY KEY,
      source_system VARCHAR(100) NOT NULL,
      external_id VARCHAR(200),
      normalized_title VARCHAR(300) NOT NULL,
      raw_payload JSONB NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'QUEUED',
      post_id VARCHAR(36) REFERENCES posts(id) ON DELETE SET NULL,
      error_log TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS ns_analytics_events (
      id VARCHAR(64) PRIMARY KEY,
      ip_address VARCHAR(64) NOT NULL,
      ip_hash VARCHAR(64) NOT NULL,
      country_code VARCHAR(8),
      locale VARCHAR(8),
      event_type VARCHAR(32) NOT NULL,
      path VARCHAR(300) NOT NULL,
      target_slug VARCHAR(200),
      device_type VARCHAR(20) NOT NULL DEFAULT 'desktop',
      referrer VARCHAR(300),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE INDEX IF NOT EXISTS ns_analytics_created_idx ON ns_analytics_events (created_at DESC);`,
    `CREATE INDEX IF NOT EXISTS ns_analytics_ip_idx ON ns_analytics_events (ip_hash, created_at DESC);`,
    `CREATE INDEX IF NOT EXISTS ns_analytics_event_idx ON ns_analytics_events (event_type, created_at DESC);`,

    // ---- NewSystem 2.0 Tenant-Aware Entities ----
    `ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS organization_id VARCHAR(64);`,

    `CREATE TABLE IF NOT EXISTS organizations (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      slug VARCHAR(200) NOT NULL UNIQUE,
      owner_user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      plan VARCHAR(50) NOT NULL DEFAULT 'FREE_PILOT',
      is_demo BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS organization_members (
      id VARCHAR(64) PRIMARY KEY,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      user_id VARCHAR(36) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      role VARCHAR(30) NOT NULL DEFAULT 'OWNER',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (organization_id, user_id)
    );`,

    `CREATE TABLE IF NOT EXISTS projects (
      id VARCHAR(64) PRIMARY KEY,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      owner_user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      name VARCHAR(200) NOT NULL,
      slug VARCHAR(200) NOT NULL,
      industry VARCHAR(120) NOT NULL DEFAULT 'Other',
      custom_industry VARCHAR(200),
      description TEXT,
      status VARCHAR(40) NOT NULL DEFAULT 'DRAFT',
      maturity_label VARCHAR(40) NOT NULL DEFAULT 'PROTOTYPE',
      is_sample BOOLEAN NOT NULL DEFAULT FALSE,
      privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
      answered_count INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (organization_id, slug)
    );`,

    `CREATE INDEX IF NOT EXISTS projects_org_idx ON projects (organization_id);`,

    `CREATE TABLE IF NOT EXISTS business_profiles (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      business_name VARCHAR(200) NOT NULL DEFAULT '',
      owner_contact VARCHAR(200) DEFAULT '',
      industry VARCHAR(120) DEFAULT 'Other',
      description TEXT DEFAULT '',
      main_products TEXT DEFAULT '',
      branch_count VARCHAR(80) DEFAULT '',
      employee_count VARCHAR(80) DEFAULT '',
      location_timezone VARCHAR(200) DEFAULT '',
      website_or_social VARCHAR(300) DEFAULT '',
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS intake_sections (
      id VARCHAR(64) PRIMARY KEY,
      key VARCHAR(80) NOT NULL UNIQUE,
      number INTEGER NOT NULL UNIQUE,
      title VARCHAR(200) NOT NULL,
      description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );`,

    `CREATE TABLE IF NOT EXISTS intake_questions (
      id VARCHAR(64) PRIMARY KEY,
      section_id VARCHAR(64) NOT NULL REFERENCES intake_sections(id) ON DELETE CASCADE,
      number INTEGER NOT NULL UNIQUE,
      code VARCHAR(20) NOT NULL UNIQUE,
      prompt TEXT NOT NULL,
      help_text TEXT NOT NULL,
      example TEXT,
      field_type VARCHAR(30) NOT NULL DEFAULT 'text',
      options_json JSONB,
      default_value JSONB,
      required BOOLEAN NOT NULL DEFAULT FALSE,
      conditional_on_json JSONB,
      industries_json JSONB,
      sort_order INTEGER NOT NULL DEFAULT 0
    );`,

    `CREATE TABLE IF NOT EXISTS intake_responses (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      question_number INTEGER NOT NULL,
      section_number INTEGER NOT NULL,
      answer_value JSONB,
      skipped BOOLEAN NOT NULL DEFAULT FALSE,
      updated_by_user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (project_id, question_number)
    );`,

    `CREATE INDEX IF NOT EXISTS intake_responses_org_idx ON intake_responses (organization_id);`,

    `CREATE TABLE IF NOT EXISTS uploaded_documents (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      uploader_user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      filename VARCHAR(255) NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      mime_type VARCHAR(150) NOT NULL,
      file_size INTEGER NOT NULL,
      storage_path TEXT NOT NULL,
      category VARCHAR(80) NOT NULL DEFAULT 'GENERAL',
      extracted_text TEXT,
      status VARCHAR(30) NOT NULL DEFAULT 'UPLOADED',
      security_flags JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE INDEX IF NOT EXISTS uploaded_docs_proj_org_idx ON uploaded_documents (project_id, organization_id);`,

    `CREATE TABLE IF NOT EXISTS document_analysis (
      id VARCHAR(64) PRIMARY KEY,
      document_id VARCHAR(64) NOT NULL UNIQUE REFERENCES uploaded_documents(id) ON DELETE CASCADE,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      summary TEXT NOT NULL,
      extracted_entities JSONB NOT NULL DEFAULT '[]'::jsonb,
      workflows JSONB NOT NULL DEFAULT '[]'::jsonb,
      business_rules JSONB NOT NULL DEFAULT '[]'::jsonb,
      missing_info JSONB NOT NULL DEFAULT '[]'::jsonb,
      conflicts JSONB NOT NULL DEFAULT '[]'::jsonb,
      duplicates JSONB NOT NULL DEFAULT '[]'::jsonb,
      linked_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
      injection_warnings JSONB NOT NULL DEFAULT '[]'::jsonb,
      provider_used VARCHAR(80) NOT NULL DEFAULT 'deterministic',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS business_analyses (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      version INTEGER NOT NULL DEFAULT 1,
      status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
      summary TEXT NOT NULL,
      business_model TEXT NOT NULL,
      operational_structure TEXT NOT NULL,
      confirmed_info JSONB NOT NULL DEFAULT '[]'::jsonb,
      user_assumptions JSONB NOT NULL DEFAULT '[]'::jsonb,
      ai_recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
      missing_info JSONB NOT NULL DEFAULT '[]'::jsonb,
      conflicting_info JSONB NOT NULL DEFAULT '[]'::jsonb,
      clarifying_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
      pain_points JSONB NOT NULL DEFAULT '[]'::jsonb,
      automation_opportunities JSONB NOT NULL DEFAULT '[]'::jsonb,
      reporting_needs JSONB NOT NULL DEFAULT '[]'::jsonb,
      integration_needs JSONB NOT NULL DEFAULT '[]'::jsonb,
      security_constraints JSONB NOT NULL DEFAULT '[]'::jsonb,
      provider_used VARCHAR(80) NOT NULL DEFAULT 'deterministic',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      approved_at TIMESTAMP
    );`,

    `CREATE INDEX IF NOT EXISTS business_analyses_proj_idx ON business_analyses (project_id);`,

    `CREATE TABLE IF NOT EXISTS system_blueprints (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      version INTEGER NOT NULL DEFAULT 1,
      status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
      brd JSONB NOT NULL,
      architecture JSONB NOT NULL,
      database_schema JSONB NOT NULL,
      er_model JSONB NOT NULL,
      roles_permissions JSONB NOT NULL,
      ui_ux_blueprint JSONB NOT NULL,
      navigation JSONB NOT NULL,
      workflows JSONB NOT NULL,
      api_requirements JSONB NOT NULL,
      integrations JSONB NOT NULL,
      security_architecture JSONB NOT NULL,
      reporting JSONB NOT NULL,
      testing_requirements JSONB NOT NULL,
      roadmap JSONB NOT NULL,
      provider_used VARCHAR(80) NOT NULL DEFAULT 'deterministic',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      approved_at TIMESTAMP
    );`,

    `CREATE INDEX IF NOT EXISTS system_blueprints_proj_idx ON system_blueprints (project_id);`,

    `CREATE TABLE IF NOT EXISTS system_modules (
      id VARCHAR(64) PRIMARY KEY,
      blueprint_id VARCHAR(64) NOT NULL REFERENCES system_blueprints(id) ON DELETE CASCADE,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      name VARCHAR(160) NOT NULL,
      slug VARCHAR(160) NOT NULL,
      purpose TEXT NOT NULL,
      users_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      features_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      inputs_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      outputs_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      business_rules_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      dependencies_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      acceptance_criteria_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      priority VARCHAR(20) NOT NULL DEFAULT 'CORE',
      sort_order INTEGER NOT NULL DEFAULT 0
    );`,

    `CREATE INDEX IF NOT EXISTS system_modules_bp_idx ON system_modules (blueprint_id);`,

    `CREATE TABLE IF NOT EXISTS build_artifacts (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      blueprint_version INTEGER NOT NULL DEFAULT 1,
      mode VARCHAR(30) NOT NULL,
      destination_key VARCHAR(60) NOT NULL DEFAULT 'google-ai-studio',
      version INTEGER NOT NULL DEFAULT 1,
      title VARCHAR(255) NOT NULL,
      content TEXT NOT NULL,
      metadata JSONB,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE INDEX IF NOT EXISTS build_artifacts_proj_idx ON build_artifacts (project_id);`,

    `CREATE TABLE IF NOT EXISTS prompt_templates (
      id VARCHAR(64) PRIMARY KEY,
      key VARCHAR(100) NOT NULL UNIQUE,
      name VARCHAR(200) NOT NULL,
      mode VARCHAR(30) NOT NULL,
      destination_key VARCHAR(60) NOT NULL DEFAULT 'all',
      version INTEGER NOT NULL DEFAULT 1,
      template_body TEXT NOT NULL,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE TABLE IF NOT EXISTS generation_runs (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      run_type VARCHAR(40) NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'RUNNING',
      provider VARCHAR(60) NOT NULL DEFAULT 'deterministic',
      model VARCHAR(120),
      duration_ms INTEGER,
      error_message TEXT,
      metadata JSONB,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      completed_at TIMESTAMP
    );`,

    `CREATE INDEX IF NOT EXISTS generation_runs_org_idx ON generation_runs (organization_id);`,

    `CREATE TABLE IF NOT EXISTS ai_destinations (
      id VARCHAR(64) PRIMARY KEY,
      key VARCHAR(60) NOT NULL UNIQUE,
      name VARCHAR(120) NOT NULL,
      tagline VARCHAR(240) NOT NULL,
      description TEXT NOT NULL,
      official_url TEXT NOT NULL,
      setup_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
      prompt_format VARCHAR(120) NOT NULL,
      package_instructions TEXT NOT NULL,
      limitations JSONB NOT NULL DEFAULT '[]'::jsonb,
      supports_direct_build BOOLEAN NOT NULL DEFAULT FALSE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      active BOOLEAN NOT NULL DEFAULT TRUE
    );`,

    `CREATE TABLE IF NOT EXISTS generation_history (
      id VARCHAR(64) PRIMARY KEY,
      project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      organization_id VARCHAR(64) NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
      user_id VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
      event_type VARCHAR(60) NOT NULL,
      summary TEXT NOT NULL,
      artifact_id VARCHAR(64),
      version INTEGER,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );`,

    `CREATE INDEX IF NOT EXISTS generation_history_proj_idx ON generation_history (project_id);`,
  ];

  for (const statement of ddlStatements) {
    try {
      await db.execute(sql.raw(statement));
    } catch (error) {
      console.error("DDL execution failed for:", statement, error);
      throw error;
    }
  }
}

let initPromise: Promise<void> | null = null;

export function ensureDatabaseInitialized(): Promise<void> {
  if (!initPromise) {
    initPromise = initializeDatabase().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}
