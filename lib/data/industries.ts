export interface IndustryOption {
  id: string;
  label: string;
  shortDesc: string;
  exampleSystems: string[];
  iconName: string;
}

export const INDUSTRIES: IndustryOption[] = [
  {
    id: "Retail",
    label: "Retail",
    shortDesc: "Stores, boutiques, multi-branch shops, and omnichannel sellers.",
    exampleSystems: ["POS", "Inventory", "Loyalty CRM", "Multi-branch Stock"],
    iconName: "Store",
  },
  {
    id: "Food & Beverage",
    label: "Food & Beverage",
    shortDesc: "Cafes, restaurants, cloud kitchens, catering, and bakeries.",
    exampleSystems: ["Order & Table POS", "Recipe Costing", "Kitchen Display", "Supplier PO"],
    iconName: "UtensilsCrossed",
  },
  {
    id: "Laundry",
    label: "Laundry",
    shortDesc: "Kilo/piece laundry, dry cleaning, pickup-delivery, and outlets.",
    exampleSystems: ["Drop-off Counter", "Wash Tracking", "Courier Pickup", "WhatsApp Updates"],
    iconName: "Sparkles",
  },
  {
    id: "Manufacturing",
    label: "Manufacturing",
    shortDesc: "Factories, workshops, batch/discrete assembly, and job shops.",
    exampleSystems: ["BOM & MRP", "Work Orders (MES)", "QC Inspection", "Actual Costing"],
    iconName: "Factory",
  },
  {
    id: "Healthcare",
    label: "Healthcare",
    shortDesc: "Clinics, dental practices, labs, pharmacies, and wellness centers.",
    exampleSystems: ["Appointments", "Patient Queue", "Billing & Pharmacy", "Clinic Reports"],
    iconName: "HeartPulse",
  },
  {
    id: "Education",
    label: "Education",
    shortDesc: "Schools, academies, tutoring centers, and training institutes.",
    exampleSystems: ["Student Enrollment", "Attendance", "Tuition Billing", "Parent Portal"],
    iconName: "GraduationCap",
  },
  {
    id: "Logistics",
    label: "Logistics",
    shortDesc: "Freight, warehousing, fleet operations, and last-mile couriers.",
    exampleSystems: ["Shipment Tracking", "Dispatch", "Fleet Maintenance", "POD Portal"],
    iconName: "Truck",
  },
  {
    id: "Financial Services",
    label: "Financial Services",
    shortDesc: "Accounting firms, cooperatives, lending ops, and advisory teams.",
    exampleSystems: ["Client Onboarding", "Loan/Fee Ledger", "Approval Workflows", "Audit Trails"],
    iconName: "Landmark",
  },
  {
    id: "Construction",
    label: "Construction",
    shortDesc: "Contractors, interior design-build, site engineering, and trades.",
    exampleSystems: ["RAB & Budgeting", "Site Progress", "Material Requests", "Subcon Claims"],
    iconName: "HardHat",
  },
  {
    id: "Hospitality",
    label: "Hospitality",
    shortDesc: "Hotels, villas, resorts, coworking spaces, and event venues.",
    exampleSystems: ["Room Booking", "Housekeeping", "Guest Folio", "Channel Notes"],
    iconName: "BedDouble",
  },
  {
    id: "Professional Services",
    label: "Professional Services",
    shortDesc: "Agencies, legal, consulting, architecture, and IT studios.",
    exampleSystems: ["CRM & Proposals", "Project Tracker", "Timesheets", "Milestone Invoicing"],
    iconName: "Briefcase",
  },
  {
    id: "Human Resources",
    label: "Human Resources",
    shortDesc: "Outsourcing, staffing, recruiting agencies, and internal HR teams.",
    exampleSystems: ["Applicant Tracking", "Shift & Attendance", "Leave Approvals", "Onboarding"],
    iconName: "Users",
  },
  {
    id: "Distribution",
    label: "Distribution",
    shortDesc: "Wholesalers, FMCG distributors, importers, and B2B suppliers.",
    exampleSystems: ["Salesman Orders", "Warehouse Stock", "Credit Limits", "Delivery Routes"],
    iconName: "Boxes",
  },
  {
    id: "Other",
    label: "Any Other Business",
    shortDesc: "Describe your own unique industry or hybrid business model.",
    exampleSystems: ["Custom Workflows", "Operations Hub", "Client Portal", "Automation"],
    iconName: "Layers",
  },
];

export const SYSTEM_POSSIBILITIES: Array<{ name: string; desc: string }> = [
  { name: "POS", desc: "Fast counter checkout, receipts, shifts, and daily cash reconciliation." },
  { name: "ERP", desc: "Connected purchasing, inventory, sales, and operational planning." },
  { name: "CRM", desc: "Leads, follow-ups, quotations, pipelines, and customer history." },
  { name: "HRIS", desc: "Employee records, shifts, attendance, leave requests, and payroll prep." },
  { name: "Inventory Management", desc: "Real-time stock levels, transfers, low-stock alerts, and opname." },
  { name: "Accounting", desc: "Invoices, receivables, payables, expenses, and financial summaries." },
  { name: "Booking Management", desc: "Time slots, calendars, deposits, reminders, and rescheduling." },
  { name: "School Management", desc: "Students, classes, schedules, attendance, grades, and tuition." },
  { name: "Hospital Management", desc: "Registrations, queues, clinical workflows, pharmacy, and billing." },
  { name: "Project Management", desc: "Milestones, tasks, budgets, team assignments, and client updates." },
  { name: "Customer Portal", desc: "Self-service order tracking, invoices, requests, and documents." },
  { name: "E-commerce", desc: "Product catalogs, online orders, promos, and fulfillment tracking." },
  { name: "Workflow Automation", desc: "Rule-based triggers, approvals, handoffs, and alerts." },
  { name: "Business Intelligence", desc: "Executive dashboards, KPI tracking, and drill-down reports." },
  { name: "Custom Applications", desc: "Bespoke internal tools shaped around your exact SOPs." },
];
