import { AnswerMap, formatAnswerForDisplay } from "@/lib/intake/questions";
import { slugify } from "@/lib/security/sanitize";
import { BusinessAnalysisOutput } from "./business-analyzer";

export interface BlueprintModuleSpec {
  name: string;
  slug: string;
  purpose: string;
  users: string[];
  features: string[];
  inputs: string[];
  outputs: string[];
  businessRules: string[];
  dependencies: string[];
  acceptanceCriteria: string[];
  priority: "CORE" | "HIGH" | "PHASE_2";
}

export interface BlueprintTableSpec {
  name: string;
  description: string;
  ownership: "TENANT_SCOPED" | "GLOBAL" | "AUDIT";
  columns: Array<{ name: string; type: string; constraints: string; notes: string }>;
  indexes: string[];
}

export interface BlueprintOutput {
  brd: {
    projectName: string;
    businessName: string;
    industry: string;
    owner: string;
    executiveSummary: string;
    objectives: string[];
    successMetrics: string[];
    inScope: string[];
    outOfScopePhase1: string[];
    assumptions: string[];
  };
  architecture: {
    pattern: string;
    frontend: string;
    backend: string;
    database: string;
    authentication: string;
    storage: string;
    hosting: string;
    multiTenancy: string;
    offlineStrategy: string;
    aiLayer: string;
  };
  modules: BlueprintModuleSpec[];
  databaseSchema: BlueprintTableSpec[];
  erModel: Array<{ from: string; to: string; cardinality: string; description: string }>;
  rolesPermissions: Array<{ role: string; scope: string; responsibilities: string; canApprove: string; restrictedFrom: string }>;
  uiUxBlueprint: {
    designDirection: string;
    palette: Record<string, string>;
    typography: string;
    languages: string;
    accessibility: string;
    devices: string[];
    keyLayouts: string[];
  };
  navigation: Array<{ section: string; path: string; label: string; roles: string[] }>;
  workflows: Array<{
    name: string;
    trigger: string;
    conditions: string[];
    steps: string[];
    approvals: string;
    notifications: string;
    errorHandling: string;
  }>;
  apiRequirements: Array<{ method: string; path: string; purpose: string; auth: string; validation: string }>;
  integrations: Array<{ name: string; category: string; modeInPrototype: string; productionRequirement: string; dataFlow: string }>;
  securityArchitecture: {
    authentication: string;
    authorization: string;
    tenantIsolation: string;
    confidentialData: string;
    auditLogging: string;
    dataRetention: string;
    compliance: string;
    aiSafety: string;
  };
  reporting: Array<{ name: string; audience: string; cadence: string; metrics: string[] }>;
  testingRequirements: {
    unit: string[];
    integration: string[];
    e2e: string[];
    workflow: string[];
    permissions: string[];
    acceptanceGate: string[];
  };
  roadmap: Array<{ phase: string; goal: string; deliverables: string[]; exitGate: string }>;
  providerUsed: string;
}

function str(answers: AnswerMap, q: number, fallback = ""): string {
  return formatAnswerForDisplay(answers[q]).trim() || fallback;
}

function list(answers: AnswerMap, q: number): string[] {
  const v = answers[q];
  if (Array.isArray(v)) return v.map(String).filter(Boolean);
  if (typeof v === "string" && v.trim()) {
    return v.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

function buildModules(answers: AnswerMap, industry: string, roles: string[]): BlueprintModuleSpec[] {
  const essentials = list(answers, 29);
  const niceToHave = list(answers, 30);
  const wantsAi = str(answers, 48).startsWith("Yes");
  const portal = str(answers, 55);
  const defaultUsers = roles.length > 0 ? roles.slice(0, 4) : ["Admin", "Manager", "Staff"];

  const modules: BlueprintModuleSpec[] = [
    {
      name: "Authentication, Users & Access Control",
      slug: "auth-rbac",
      purpose: "Manage user accounts, secure sign-in, branch/organization scope, and role-based permissions.",
      users: ["System Administrator", "All Users"],
      features: ["Email/password sign-in", "Role & permission matrix", "User invitation & deactivation", "Session management"],
      inputs: ["Email", "Password (hashed)", "Assigned role", "Branch/tenant ID"],
      outputs: ["Authenticated HTTP-only session", "Audit log of logins & role changes"],
      businessRules: ["Only Administrators can assign or revoke privileged roles.", "Every API query is strictly scoped to the user's organization/branch."],
      dependencies: [],
      acceptanceCriteria: ["Unauthenticated requests return 401.", "Unauthorized role actions return 403.", "Cross-tenant record access returns 404/403."],
      priority: "CORE",
    },
    {
      name: "Executive & Operations Dashboard",
      slug: "dashboard",
      purpose: `Give ${str(answers, 1, "the business")} real-time visibility into daily activity, KPIs, and pending approvals.`,
      users: defaultUsers,
      features: ["KPI summary cards", "Recent activity feed", "Pending approvals queue", "Date & branch filters"],
      inputs: ["Date range", "Branch filter", "Aggregated operational records"],
      outputs: ["Visual metrics", "Actionable alerts", "CSV summary export"],
      businessRules: ["Only show financial margin metrics to roles permitted in Q59.", "Label sample/demo records clearly when in prototype mode."],
      dependencies: ["auth-rbac"],
      acceptanceCriteria: ["Dashboard reflects live database changes immediately.", "Responsive on desktop, tablet, and mobile."],
      priority: "CORE",
    },
  ];

  const catalog: Record<string, Partial<BlueprintModuleSpec>> = {
    "POS / Counter Checkout": {
      name: "POS & Counter Checkout",
      purpose: "Fast front-desk order entry, payment recording, receipts, and shift cash reconciliation.",
      features: ["Item/service quick search", "Cart & discount calculation", "Multiple payment methods", "Printable/digital receipt", "Shift open & close cash count"],
      inputs: ["Customer", "Line items", "Discounts", "Payment tender"],
      outputs: ["Completed receipt", "Payment record", "Shift variance summary"],
      businessRules: ["Discounts or voids above threshold require Manager approval.", "Closed shifts cannot be edited without an audited adjustment."],
    },
    "Order & Job Tracking": {
      name: "Order & Job Tracking",
      purpose: "Track every customer order or service job from intake through completion and handover.",
      features: ["Order creation & auto-numbering", "Kanban / status board", "Stage timestamps & assignee", "Due date & overdue alerts", "Order detail history"],
      inputs: ["Customer info", "Order items/specs", "Due date", "Assigned staff"],
      outputs: ["Order ticket", "Status timeline", "Completion record"],
      businessRules: ["Status transitions follow the approved workflow.", "Overdue items are highlighted automatically."],
    },
    "CRM / Customer Database": {
      name: "Customer & Contact Management (CRM)",
      purpose: "Centralize customer profiles, interaction notes, order history, and follow-ups.",
      features: ["Customer directory & search", "Contact tags & segments", "Interaction/note log", "Full order & invoice history", "CSV import/export"],
      inputs: ["Name", "Phone/WhatsApp", "Email", "Address", "Notes"],
      outputs: ["Unified customer profile", "Follow-up list"],
      businessRules: ["Deduplicate customers by phone/email.", "Restrict bulk export to authorized roles."],
    },
    "Inventory & Stock Management": {
      name: "Inventory & Stock Management",
      purpose: "Track items, stock quantities per location, movements, low-stock alerts, and stock opname.",
      features: ["SKU/catalog master", "Stock-in / stock-out ledger", "Inter-branch transfer", "Low-stock threshold alerts", "Stock opname / adjustment with reason"],
      inputs: ["SKU", "Quantity delta", "Location", "Reason/reference"],
      outputs: ["Current on-hand balance", "Immutable stock movement log", "Reorder alerts"],
      businessRules: ["Stock quantity changes only via logged movement records.", "Negative stock requires explicit override setting."],
    },
    "Invoicing & Billing": {
      name: "Invoicing & Billing",
      purpose: "Generate sequential invoices, track paid/unpaid balances, and record partial or full payments.",
      features: ["Sequential invoice numbering", "Tax/PPN calculation", "Payment status (Unpaid/Partial/Paid)", "Overdue reminders", "Printable invoice view"],
      inputs: ["Order reference", "Billing items", "Tax rate", "Payment receipt"],
      outputs: ["Invoice document", "Receivables aging report"],
      businessRules: ["Posted invoices are immutable; corrections use credit notes or approved reversals."],
    },
    "Workflow & Approvals": {
      name: "Workflow & Approval Center",
      purpose: "Central inbox for pending discounts, voids, refunds, purchase orders, or stage sign-offs.",
      features: ["Pending approval inbox", "Approve/reject with mandatory comment", "Threshold-based routing", "Approval audit history"],
      inputs: ["Request type", "Reference record", "Requester reason", "Approver decision"],
      outputs: ["Updated approval status", "Audit log entry", "Notification to requester"],
      businessRules: ["Requester cannot self-approve their own high-value transaction."],
    },
    "Customer Self-Service Portal": {
      name: "Customer Self-Service Portal",
      purpose: "Allow customers to check order status, download invoices, or submit requests securely.",
      features: ["Scoped customer login or tracking link", "Live status timeline", "Invoice/document view", "Support/complaint form"],
      inputs: ["Tracking code or customer session", "Request message"],
      outputs: ["Read-only order status", "Submitted support ticket"],
      businessRules: ["Customers can never see another customer's records or internal staff notes."],
    },
    "Production / Work Orders": {
      name: "Production & Work Orders",
      purpose: "Plan and execute production jobs, track material consumption, outputs, and scrap.",
      features: ["Work order creation", "BOM/recipe reference", "Operator task updates", "Output & defect logging"],
      inputs: ["Product/SKU", "Planned quantity", "Materials", "Operator"],
      outputs: ["Actual output", "Variance vs. plan", "Job completion log"],
      businessRules: ["Material consumption must reference a valid work order."],
    },
    "Purchasing & Suppliers": {
      name: "Purchasing & Suppliers",
      purpose: "Manage vendor directory, purchase orders, approvals, and goods receiving.",
      features: ["Supplier master", "PO creation & approval", "Goods receipt matching", "Vendor price history"],
      inputs: ["Supplier", "Items & quantities", "Unit cost"],
      outputs: ["Approved PO", "Receiving note", "Payable entry"],
      businessRules: ["POs above threshold require Manager approval before issuing."],
    },
    "Accounting & Expense Tracking": {
      name: "Expenses & Financial Summary",
      purpose: "Record operational expenses, categorize cash-in/cash-out, and summarize profit & loss.",
      features: ["Expense entry with receipt note", "Category ledger", "Cashflow & P&L summary", "Export for accounting software"],
      inputs: ["Amount", "Category", "Date", "Proof/notes"],
      outputs: ["Monthly expense report", "Net cashflow overview"],
      businessRules: ["Financial exports respect user permissions and audit logging."],
    },
    "Booking & Scheduling": {
      name: "Booking & Scheduling",
      purpose: "Manage appointment slots, resource availability, confirmations, and rescheduling.",
      features: ["Calendar view", "Slot conflict prevention", "Booking confirmation", "Reschedule/cancel rules"],
      inputs: ["Customer", "Service", "Date/time", "Assigned staff/room"],
      outputs: ["Confirmed booking", "Daily schedule"],
      businessRules: ["Prevent double-booking the same staff or resource slot."],
    },
    "Delivery & Dispatch": {
      name: "Delivery & Dispatch",
      purpose: "Assign pickup/delivery jobs to couriers and capture proof of delivery.",
      features: ["Dispatch queue", "Courier assignment", "Status updates", "Proof-of-delivery photo/note"],
      inputs: ["Order ID", "Address", "Courier", "POD evidence"],
      outputs: ["Delivery log", "Completed handover notification"],
      businessRules: ["Delivery cannot be marked completed without recipient/POD note."],
    },
    "HRIS / Attendance & Shifts": {
      name: "Team, Shifts & Attendance",
      purpose: "Track employee profiles, shift schedules, clock-in/out, and leave approvals.",
      features: ["Employee directory", "Shift planner", "Attendance log", "Leave request & approval"],
      inputs: ["Employee", "Shift", "Timestamp", "Leave dates"],
      outputs: ["Attendance sheet", "Leave balance"],
      businessRules: ["Leave approvals require supervisor sign-off."],
    },
    "Quality Control (QC)": {
      name: "Quality Control & Issue Tracking",
      purpose: "Run inspection checklists, hold defective items, and log customer complaints/rework.",
      features: ["Pass/fail/hold checklist", "Defect reason codes", "Complaint ticket log", "Rework tracking"],
      inputs: ["Order/batch", "Checklist items", "Inspector notes"],
      outputs: ["QC disposition", "Defect summary"],
      businessRules: ["Held/failed items cannot proceed to delivery without rework sign-off."],
    },
    "Project & Task Management": {
      name: "Projects & Task Management",
      purpose: "Organize client or internal projects into milestones, tasks, owners, and deadlines.",
      features: ["Project list & progress", "Task board (To Do / Doing / Done)", "Assignee & due dates", "Milestone checklist"],
      inputs: ["Project brief", "Tasks", "Assignees", "Deadlines"],
      outputs: ["Completion percentage", "Overdue task list"],
      businessRules: ["Completed milestones record timestamp and actor."],
    },
  };

  const selected = essentials.length > 0 ? essentials : ["Order & Job Tracking", "CRM / Customer Database"];
  for (const label of selected) {
    if (label === "Executive Dashboard & BI") continue;
    const tpl = catalog[label];
    if (tpl && tpl.name) {
      modules.push({
        name: tpl.name,
        slug: slugify(tpl.name, "module"),
        purpose: tpl.purpose || `Core ${label} capabilities tailored for ${industry}.`,
        users: defaultUsers,
        features: tpl.features || [`Create/read/update ${label} records`, "Search & filter", "Status tracking"],
        inputs: tpl.inputs || ["User form input"],
        outputs: tpl.outputs || ["Saved record", "Audit log"],
        businessRules: tpl.businessRules || ["All mutations validated server-side and recorded in audit log."],
        dependencies: ["auth-rbac"],
        acceptanceCriteria: [`Users with permission can create, view, and update ${tpl.name} records.`, "Validation errors display clearly."],
        priority: "CORE",
      });
    }
  }

  if (portal && !portal.includes("No external") && !modules.some((m) => m.slug === "customer-self-service-portal")) {
    const tpl = catalog["Customer Self-Service Portal"]!;
    modules.push({
      name: tpl.name!,
      slug: "customer-self-service-portal",
      purpose: tpl.purpose!,
      users: ["Customer / External Partner"],
      features: tpl.features!,
      inputs: tpl.inputs!,
      outputs: tpl.outputs!,
      businessRules: tpl.businessRules!,
      dependencies: ["auth-rbac"],
      acceptanceCriteria: tpl.acceptanceCriteria || ["Strict tenant/customer isolation verified."],
      priority: "HIGH",
    });
  }

  if (wantsAi) {
    modules.push({
      name: "Embedded AI Assistant",
      slug: "ai-assistant",
      purpose: `Assist staff with: ${str(answers, 49, "answering operational questions and summarizing reports")}.`,
      users: defaultUsers,
      features: ["Natural-language query over scoped data", "Draft summaries & messages", "Provider-agnostic API wrapper", "Human approval before any action"],
      inputs: ["User prompt", "Scoped business context"],
      outputs: ["Grounded explanation or draft", "Action proposal (requires confirmation)"],
      businessRules: ["AI never bypasses RBAC or executes destructive actions without explicit human confirmation.", "Provider credentials remain strictly server-side."],
      dependencies: ["auth-rbac", "dashboard"],
      acceptanceCriteria: ["AI responses cite only authorized tenant data.", "Works with mocked/fallback response when API key is absent."],
      priority: "HIGH",
    });
  }

  modules.push({
    name: "Audit Logs & Settings",
    slug: "audit-settings",
    purpose: "Maintain an immutable trail of important actions and configure business profile, preferences, and data export/deletion.",
    users: ["System Administrator", "Owner"],
    features: ["Searchable audit log viewer", "Business profile settings", "Data export (JSON/CSV)", "Safe account/project deletion"],
    inputs: ["System events", "Admin configuration updates"],
    outputs: ["Audit trail export", "Updated workspace settings"],
    businessRules: ["Audit log entries are append-only and cannot be edited by normal users."],
    dependencies: ["auth-rbac"],
    acceptanceCriteria: ["Every create/update/delete/approval records actor, timestamp, and target ID."],
    priority: "CORE",
  });

  if (niceToHave.length > 0) {
    modules.push({
      name: "Phase 2 Enhancements (Deferred)",
      slug: "phase-2-enhancements",
      purpose: "Requested nice-to-have items intentionally scheduled after the core MVP is verified.",
      users: defaultUsers,
      features: niceToHave.slice(0, 8),
      inputs: ["To be refined after MVP pilot"],
      outputs: ["Incremental roadmap deliverables"],
      businessRules: ["Do not block Phase 1 launch on Phase 2 items."],
      dependencies: ["dashboard"],
      acceptanceCriteria: ["Reviewed and prioritized after initial user feedback."],
      priority: "PHASE_2",
    });
  }

  return modules;
}

export function generateSystemBlueprint(params: {
  projectName: string;
  industry: string;
  customIndustry?: string | null;
  answers: AnswerMap;
  analysis?: Partial<BusinessAnalysisOutput> | null;
}): BlueprintOutput {
  const { answers, projectName, analysis } = params;
  const effectiveIndustry =
    params.industry === "Other" && params.customIndustry
      ? params.customIndustry
      : str(answers, 3, params.industry || "General Business");
  const businessName = str(answers, 1, projectName);
  const owner = str(answers, 2, "Business Owner");
  const stackPref = str(answers, 67, "Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, Drizzle ORM");
  const hostingPref = str(answers, 66, "Vercel + managed PostgreSQL (Neon)");
  const multiBranch = str(answers, 54, "Single branch / single team");
  const offline = str(answers, 53, "No, reliable internet (online-first)");
  const languages = str(answers, 56, "Bilingual (English + Indonesian)");
  const accessibility = str(answers, 57, "WCAG AA contrast, keyboard navigation, responsive tap targets");
  const devices = list(answers, 51);
  const roleNames = list(answers, 24);
  const parsedRoles = roleNames.length > 0 ? roleNames.slice(0, 8) : ["Owner / Admin", "Manager", "Operations Staff"];

  const modules = buildModules(answers, effectiveIndustry, parsedRoles);

  const databaseSchema: BlueprintTableSpec[] = [
    {
      name: "organizations",
      description: "Top-level tenant / company or branch-group boundary.",
      ownership: "GLOBAL",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Unique tenant identifier" },
        { name: "name", type: "varchar(200)", constraints: "NOT NULL", notes: "Organization display name" },
        { name: "slug", type: "varchar(200)", constraints: "UNIQUE NOT NULL", notes: "URL-safe identifier" },
        { name: "created_at", type: "timestamp", constraints: "NOT NULL DEFAULT NOW()", notes: "Creation timestamp" },
      ],
      indexes: ["organizations_slug_uidx (slug)"],
    },
    {
      name: "users",
      description: "Authenticated system users with hashed passwords and assigned roles.",
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "User ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "FK -> organizations.id ON DELETE CASCADE", notes: "Tenant owner" },
        { name: "email", type: "varchar(255)", constraints: "UNIQUE NOT NULL", notes: "Login email" },
        { name: "password_hash", type: "text", constraints: "NOT NULL", notes: "bcrypt/argon2 hash" },
        { name: "name", type: "varchar(150)", constraints: "NOT NULL", notes: "Full name" },
        { name: "role", type: "varchar(50)", constraints: "NOT NULL", notes: "RBAC role key" },
        { name: "active", type: "boolean", constraints: "NOT NULL DEFAULT TRUE", notes: "Soft disable flag" },
      ],
      indexes: ["users_org_idx (organization_id)", "users_email_uidx (email)"],
    },
    {
      name: "customers",
      description: `Customer and contact records for ${businessName}.`,
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Customer ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "FK -> organizations.id", notes: "Tenant isolation" },
        { name: "name", type: "varchar(200)", constraints: "NOT NULL", notes: "Customer name" },
        { name: "phone", type: "varchar(50)", constraints: "NULL", notes: "Phone / WhatsApp" },
        { name: "email", type: "varchar(255)", constraints: "NULL", notes: "Email" },
        { name: "notes", type: "text", constraints: "NULL", notes: "Internal notes" },
      ],
      indexes: ["customers_org_phone_idx (organization_id, phone)"],
    },
    {
      name: "catalog_items",
      description: "Products, SKUs, or services offered by the business.",
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Item ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "FK -> organizations.id", notes: "Tenant isolation" },
        { name: "sku", type: "varchar(80)", constraints: "NOT NULL", notes: "Unique code per org" },
        { name: "name", type: "varchar(200)", constraints: "NOT NULL", notes: "Product/service name" },
        { name: "unit_price", type: "numeric(14,2)", constraints: "NOT NULL DEFAULT 0", notes: "Selling price" },
        { name: "active", type: "boolean", constraints: "NOT NULL DEFAULT TRUE", notes: "Active flag" },
      ],
      indexes: ["catalog_org_sku_uidx (organization_id, sku)"],
    },
    {
      name: "orders",
      description: "Primary operational transactions / jobs / service requests.",
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Order ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "FK -> organizations.id", notes: "Tenant isolation" },
        { name: "order_number", type: "varchar(60)", constraints: "NOT NULL", notes: "Sequential human-readable code" },
        { name: "customer_id", type: "varchar(64)", constraints: "FK -> customers.id", notes: "Linked customer" },
        { name: "status", type: "varchar(40)", constraints: "NOT NULL DEFAULT 'NEW'", notes: "Workflow state" },
        { name: "total_amount", type: "numeric(14,2)", constraints: "NOT NULL DEFAULT 0", notes: "Total value" },
        { name: "assigned_to_user_id", type: "varchar(64)", constraints: "FK -> users.id NULL", notes: "Responsible staff" },
        { name: "due_at", type: "timestamp", constraints: "NULL", notes: "Target completion time" },
        { name: "created_at", type: "timestamp", constraints: "NOT NULL DEFAULT NOW()", notes: "Created timestamp" },
      ],
      indexes: ["orders_org_num_uidx (organization_id, order_number)", "orders_org_status_idx (organization_id, status)"],
    },
    {
      name: "order_items",
      description: "Line items belonging to each order.",
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Line ID" },
        { name: "order_id", type: "varchar(64)", constraints: "FK -> orders.id ON DELETE CASCADE", notes: "Parent order" },
        { name: "catalog_item_id", type: "varchar(64)", constraints: "FK -> catalog_items.id NULL", notes: "Referenced SKU" },
        { name: "description", type: "varchar(255)", constraints: "NOT NULL", notes: "Snapshot item name" },
        { name: "quantity", type: "numeric(12,3)", constraints: "NOT NULL DEFAULT 1", notes: "Qty" },
        { name: "unit_price", type: "numeric(14,2)", constraints: "NOT NULL DEFAULT 0", notes: "Snapshot price" },
      ],
      indexes: ["order_items_order_idx (order_id)"],
    },
    {
      name: "approvals",
      description: "Threshold-based approval requests and decisions.",
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Approval ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "FK -> organizations.id", notes: "Tenant isolation" },
        { name: "entity_type", type: "varchar(60)", constraints: "NOT NULL", notes: "e.g. ORDER_VOID, DISCOUNT, PO" },
        { name: "entity_id", type: "varchar(64)", constraints: "NOT NULL", notes: "Target record" },
        { name: "status", type: "varchar(30)", constraints: "NOT NULL DEFAULT 'PENDING'", notes: "PENDING | APPROVED | REJECTED" },
        { name: "requested_by", type: "varchar(64)", constraints: "FK -> users.id", notes: "Requester" },
        { name: "decided_by", type: "varchar(64)", constraints: "FK -> users.id NULL", notes: "Approver" },
        { name: "notes", type: "text", constraints: "NULL", notes: "Reason/comment" },
      ],
      indexes: ["approvals_org_status_idx (organization_id, status)"],
    },
    {
      name: "audit_logs",
      description: "Append-only immutable trail of security and operational events.",
      ownership: "AUDIT",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Log ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "NOT NULL", notes: "Tenant ID" },
        { name: "actor_user_id", type: "varchar(64)", constraints: "NULL", notes: "Actor" },
        { name: "action", type: "varchar(100)", constraints: "NOT NULL", notes: "Event name" },
        { name: "target_type", type: "varchar(80)", constraints: "NOT NULL", notes: "Entity table/type" },
        { name: "target_id", type: "varchar(64)", constraints: "NULL", notes: "Entity ID" },
        { name: "metadata", type: "jsonb", constraints: "NULL", notes: "Before/after details" },
        { name: "created_at", type: "timestamp", constraints: "NOT NULL DEFAULT NOW()", notes: "Event timestamp" },
      ],
      indexes: ["audit_org_created_idx (organization_id, created_at)"],
    },
  ];

  if (!multiBranch.includes("Single branch")) {
    databaseSchema.splice(1, 0, {
      name: "branches",
      description: "Operating outlets, warehouses, or plants within an organization.",
      ownership: "TENANT_SCOPED",
      columns: [
        { name: "id", type: "varchar(64)", constraints: "PRIMARY KEY", notes: "Branch ID" },
        { name: "organization_id", type: "varchar(64)", constraints: "FK -> organizations.id ON DELETE CASCADE", notes: "Parent org" },
        { name: "code", type: "varchar(40)", constraints: "NOT NULL", notes: "Short branch code" },
        { name: "name", type: "varchar(150)", constraints: "NOT NULL", notes: "Branch name" },
        { name: "address", type: "text", constraints: "NULL", notes: "Location" },
      ],
      indexes: ["branches_org_code_uidx (organization_id, code)"],
    });
  }

  const erModel = [
    { from: "organizations", to: "users", cardinality: "1:N", description: "Each user belongs to an organization (tenant)." },
    { from: "organizations", to: "orders", cardinality: "1:N", description: "All orders are strictly isolated by organization." },
    { from: "customers", to: "orders", cardinality: "1:N", description: "A customer can place many orders." },
    { from: "orders", to: "order_items", cardinality: "1:N", description: "An order contains one or more line items." },
    { from: "catalog_items", to: "order_items", cardinality: "1:N", description: "Line items optionally reference a catalog SKU with snapshotted price." },
    { from: "users", to: "approvals", cardinality: "1:N", description: "Users submit and approve workflow requests (no self-approval)." },
  ];

  const rolesPermissions = parsedRoles.map((role, idx) => {
    const lower = role.toLowerCase();
    const isTop = idx === 0 || lower.includes("owner") || lower.includes("admin");
    const isMgr = lower.includes("manager") || lower.includes("supervisor") || lower.includes("finance");
    return {
      role,
      scope: isTop ? "All branches & settings" : isMgr ? "Assigned branch(es) & reports" : "Own branch / assigned tasks only",
      responsibilities: str(answers, 25)
        ? `Per Q25: ${str(answers, 25).slice(0, 180)}`
        : isTop
        ? "Full system administration, reports, approvals, and user management."
        : isMgr
        ? "Daily supervision, approvals, and operational reporting."
        : "Execute day-to-day operational tasks and update statuses.",
      canApprove: isTop ? "All actions" : isMgr ? "Threshold discounts, voids, and operational exceptions" : "None",
      restrictedFrom: isTop ? "None (all actions audited)" : isMgr ? "Deleting audit logs or changing global ownership" : "Confidential costs/margins, bulk exports, user role edits",
    };
  });

  const navigation = [
    { section: "Core", path: "/dashboard", label: "Dashboard", roles: parsedRoles },
    ...modules
      .filter((m) => !["auth-rbac", "dashboard", "phase-2-enhancements"].includes(m.slug))
      .map((m) => ({
        section: m.priority === "CORE" ? "Operations" : "Tools",
        path: `/${m.slug}`,
        label: m.name,
        roles: m.slug === "audit-settings" ? [parsedRoles[0]] : parsedRoles,
      })),
  ];

  const workflows = [
    {
      name: "Primary End-to-End Customer Order / Request Flow",
      trigger: `Customer submits request via ${list(answers, 17).join(", ") || "staff intake form"}.`,
      conditions: ["Required customer & item fields are valid.", "User has active session and create permission."],
      steps: str(answers, 16)
        ? str(answers, 16).split(/->|→|\n/).map((s) => s.trim()).filter(Boolean).slice(0, 10)
        : ["Create order", "Confirm details", "Assign staff & process", "Quality check", "Deliver / complete", "Record payment"],
      approvals: str(answers, 34, "Discounts, voids, or cancellations above threshold require Manager approval."),
      notifications: str(answers, 33, "Notify assigned staff on creation and customer when ready (mocked in prototype)."),
      errorHandling: "Validate state transitions server-side; return clear inline messages and never leave partial records uncommitted.",
    },
    {
      name: "Approval & Exception Workflow",
      trigger: "Staff requests a void, refund, high discount, or purchase order above threshold.",
      conditions: ["Record is not already finalized/archived.", "Reason text is provided."],
      steps: ["Create PENDING approval record", "Notify approver in inbox", "Approver reviews evidence", "Approve or Reject with comment", "Apply status change & write audit log"],
      approvals: "Manager or Owner must approve; requester cannot self-approve.",
      notifications: "In-app alert to approver and requester on decision.",
      errorHandling: "If approval is rejected, original record remains unchanged with rejection note preserved.",
    },
  ];

  const apiRequirements = [
    { method: "POST", path: "/api/auth/login", purpose: "Authenticate user and issue HTTP-only session cookie", auth: "Public (rate-limited)", validation: "Zod email + password" },
    { method: "GET/POST", path: "/api/orders", purpose: "List tenant-scoped orders and create new order with line items", auth: "Session + RBAC", validation: "Zod schema + positive totals" },
    { method: "GET/PATCH/DELETE", path: "/api/orders/[id]", purpose: "Read, update status, or soft-cancel a single order", auth: "Session + tenant match", validation: "Valid state transition" },
    { method: "GET/POST", path: "/api/customers", purpose: "List and create customer records", auth: "Session + RBAC", validation: "Zod + phone/email format" },
    { method: "GET/POST", path: "/api/approvals", purpose: "List pending approvals and submit approve/reject decision", auth: "Session + approver role", validation: "Prevent self-approval" },
    { method: "GET", path: "/api/dashboard/summary", purpose: "Aggregated KPIs scoped to user's organization/branch", auth: "Session + RBAC", validation: "Date range query params" },
    { method: "GET", path: "/api/audit-logs", purpose: "Read-only paginated audit trail", auth: "Admin / Owner role", validation: "Pagination & filter params" },
  ];

  const channels = list(answers, 45);
  const integrations = [
    {
      name: "Messaging / Notifications",
      category: "Communication",
      modeInPrototype: "Simulated notification log + preview toast (clearly labeled)",
      productionRequirement: channels.length > 0 ? `Connect official ${channels.join(" / ")} API via server-side env vars.` : "Email SMTP / Resend API key.",
      dataFlow: "Outbound order status updates & approval reminders",
    },
    {
      name: "Payments",
      category: "Finance",
      modeInPrototype: "Manual payment status toggle (Unpaid / Paid) — NO real charges",
      productionRequirement: str(answers, 46, "Manual recording or payment gateway webhook verification."),
      dataFlow: "Payment link creation & signed webhook confirmation",
    },
    {
      name: "Email & Calendar",
      category: "Productivity",
      modeInPrototype: "Console/in-app preview only",
      productionRequirement: str(answers, 44, "Google Workspace / SMTP credentials in environment variables."),
      dataFlow: "Transactional notifications & calendar invites",
    },
  ];
  if (str(answers, 47) && str(answers, 47).toLowerCase() !== "none") {
    integrations.push({
      name: str(answers, 47),
      category: "Accounting / ERP",
      modeInPrototype: "CSV export template matching accounting columns",
      productionRequirement: "OAuth2/API integration or scheduled reconciliation export.",
      dataFlow: "Invoices, payments, and categorized expenses",
    });
  }

  return {
    brd: {
      projectName,
      businessName,
      industry: effectiveIndustry,
      owner,
      executiveSummary: analysis?.summary || `Build a tailored business system for ${businessName} (${effectiveIndustry}) to replace manual processes and streamline daily operations.`,
      objectives: [
        str(answers, 10, "Replace fragmented manual tools with a unified system."),
        str(answers, 13, "Improve speed, visibility, and accuracy over the next 3–12 months."),
        str(answers, 15, "Deliver the most urgent operational workflow first."),
      ].filter(Boolean),
      successMetrics: str(answers, 14)
        ? str(answers, 14).split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean)
        : ["100% of core daily transactions recorded in the system", "Reduced manual reconciliation time"],
      inScope: modules.filter((m) => m.priority !== "PHASE_2").map((m) => m.name),
      outOfScopePhase1: list(answers, 30).length > 0 ? list(answers, 30) : ["Native app store release", "Live payment gateway processing before audit"],
      assumptions: analysis?.userAssumptions || ["External integrations are mocked until real credentials are configured."],
    },
    architecture: {
      pattern: "Modular monolith with tenant-scoped REST API and relational PostgreSQL database",
      frontend: stackPref.includes("Vite") ? "React + Vite + TypeScript + Tailwind CSS" : "Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS",
      backend: "Server-side route handlers / REST API with Zod validation and transactional writes",
      database: stackPref.includes("MySQL") ? "MySQL with versioned migrations" : "PostgreSQL (Neon managed in prod, PGlite/Docker locally) via Drizzle ORM",
      authentication: "Email + password (bcrypt/argon2) with signed HTTP-only JWT session cookies",
      storage: "Private object storage (S3/R2/Vercel Blob) with authenticated download checks — never public/ for sensitive files",
      hosting: hostingPref,
      multiTenancy: multiBranch,
      offlineStrategy: offline,
      aiLayer: str(answers, 48).startsWith("Yes")
        ? "Provider-agnostic server-side AI wrapper (Gemini/OpenAI/Anthropic) with deterministic fallback and human-in-the-loop approvals"
        : "Not required in Phase 1 (strictly deterministic workflows)",
    },
    modules,
    databaseSchema,
    erModel,
    rolesPermissions,
    uiUxBlueprint: {
      designDirection: "Clean, modern, high-trust SaaS tailored for non-technical daily operators",
      palette: {
        primary: "#005BFF",
        navy: "#0B1730",
        accentCyan: "#12C9F5",
        accentIndigo: "#6366F1",
        background: "#F8FAFC",
        surface: "#FFFFFF",
      },
      typography: "Inter (clean geometric sans-serif, clear hierarchy, tabular numerals for currency/metrics)",
      languages,
      accessibility,
      devices: devices.length > 0 ? devices : ["Desktop / Laptop browser", "Smartphone (mobile browser)"],
      keyLayouts: ["Collapsible sidebar app shell", "KPI summary dashboard", "Filterable data table + mobile cards", "Slide-over or multi-step form drawer", "Approval & audit detail view"],
    },
    navigation,
    workflows,
    apiRequirements,
    integrations,
    securityArchitecture: {
      authentication: "Hashed passwords (cost >= 10), signed HTTP-only/SameSite=Lax cookies, rate-limited login endpoint.",
      authorization: `Server-side RBAC enforcing ${parsedRoles.join(", ")} on every route and UI action.`,
      tenantIsolation: `Every query filters by authenticated organization_id (${multiBranch}).`,
      confidentialData: str(answers, 58, "Customer contact details, pricing/margins, and financial summaries."),
      auditLogging: str(answers, 60, "Full immutable audit logs for auth, mutations, approvals, and exports."),
      dataRetention: str(answers, 63, "5 years (recommended) with soft-delete and export/delete controls."),
      compliance: str(answers, 62, "Standard data privacy (consent, access control, export/delete)."),
      aiSafety: "Treat uploaded documents and AI outputs as untrusted; scan for prompt injection; never expose API keys in client code; never auto-execute destructive actions.",
    },
    reporting: [
      {
        name: "Daily Operations Summary",
        audience: parsedRoles.slice(0, 2).join(", "),
        cadence: "Real-time / Daily",
        metrics: ["Total orders today", "Completed vs. in-progress", "Overdue count", "Pending approvals"],
      },
      {
        name: "Revenue & Cash Summary",
        audience: "Owner / Finance",
        cadence: "Daily / Monthly",
        metrics: ["Gross revenue", "Paid vs. unpaid invoices", "Discounts & voids", "Payment method breakdown"],
      },
    ],
    testingRequirements: {
      unit: ["Validation schemas (Zod)", "Price/total & discount calculations", "Workflow state transitions", "RBAC permission matrix"],
      integration: ["Auth register/login/logout", "CRUD persistence with real DB constraints", "Approval self-approval rejection", "Audit log creation"],
      e2e: ["Sign in -> create order -> advance status -> complete", "Responsive mobile & desktop layout checks"],
      workflow: ["End-to-end order lifecycle", "Exception/void approval loop"],
      permissions: ["Unauthenticated -> 401", "Restricted role -> 403", "Cross-tenant ID access -> 404/403"],
      acceptanceGate: ["Zero TypeScript errors", "All unit & integration tests pass", "Production build succeeds", "No secrets in repository"],
    },
    roadmap: [
      {
        phase: "Phase 1 — Quick Interactive Prototype",
        goal: "Validate UI, navigation, and core workflow with real users using clearly labeled sample data.",
        deliverables: ["Responsive app shell", "Dashboard", "Primary order/record workflow", "Simulated notifications"],
        exitGate: "Business owner confirms layout and workflow match daily operations.",
      },
      {
        phase: "Phase 2 — Core Backend, Auth & Database",
        goal: "Replace sample data with real PostgreSQL persistence, authentication, RBAC, and tenant isolation.",
        deliverables: ["Database schema & migrations", "Auth & RBAC", "Core module CRUD APIs", "Audit logging"],
        exitGate: "Integration and tenant-isolation tests pass against real DB.",
      },
      {
        phase: "Phase 3 — Integrations, Pilot & Hardening",
        goal: "Connect verified external services, run security checks, and pilot with 1 team/branch.",
        deliverables: ["CSV import/export", "Configured messaging/email/payment adapters", "E2E tests", "Deployment runbook"],
        exitGate: "Pilot user sign-off; security, persistence, auth, and backup verified before production claim.",
      },
    ],
    providerUsed: "deterministic:newsystem-blueprint-engine-v2",
  };
}
