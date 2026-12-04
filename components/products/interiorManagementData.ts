export type VoometDomainId =
  | "Work"
  | "Studio"
  | "Projects"
  | "Operations"
  | "Finance"
  | "Admin";

export interface WorkspaceDomainSpec {
  id: VoometDomainId;
  code: string;
  label: string;
  tagline: string;
  summary: string;
  moduleCount: number;
  highlightModules: string[];
}

export interface VoometModuleSpec {
  id: string;
  code: string;
  name: string;
  domain: VoometDomainId;
  purpose: string;
  capabilities: string[];
  accessControl: string;
}

export interface LifecycleStageSpec {
  step: string;
  title: string;
  domain: VoometDomainId;
  moduleRef: string;
  summary: string;
  connectsTo: string;
}

export interface CapabilityHighlightBlock {
  number: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TechLayerSpec {
  id: string;
  layer: string;
  technologies: string;
  purpose: string;
}

export const HERO_AUDIENCE_TAGS = [
  "Interior Design Studios",
  "Turnkey Residential Fit-Out",
  "Commercial Fit-Out Contractors",
  "Interior Execution Teams",
] as const;

export const HERO_HIGHLIGHTS = [
  "Six-Domain Two-Panel SaaS ERP Workspace",
  "Design Studio, Parametric BOQ & Tokenized Contracts",
  "Site DPRs, Change Orders, Quality Snags & Handover",
  "Dash AI Assistant & Row-Level Multi-Tenant Security",
] as const;

export const WORKSPACE_DOMAINS: WorkspaceDomainSpec[] = [
  {
    id: "Work",
    code: "01",
    label: "Work",
    tagline: "Command Center, Dash AI & Unified Approvals",
    summary:
      "Daily operational launchpad combining role-based live PostgreSQL KPIs, the permission-bound Dash conversational AI workspace, and centralized @mention and approval queues.",
    moduleCount: 3,
    highlightModules: ["Dashboard", "AI Workspace — Dash", "Inbox & Approvals"],
  },
  {
    id: "Studio",
    code: "02",
    label: "Studio",
    tagline: "CRM, Design Boards, BOQ Estimation & Contracts",
    summary:
      "Commercial and creative front-office uniting inquiry pipelines, customer directories, room-wise moodboards and FF&E, client/in-house BOQs with parametric assemblies, contracts, and product catalogs.",
    moduleCount: 6,
    highlightModules: [
      "Leads & CRM",
      "Customers",
      "Design Studio",
      "BOQ & Estimation",
      "Proposals & Contracts",
      "Product Library",
    ],
  },
  {
    id: "Projects",
    code: "03",
    label: "Projects",
    tagline: "Planning, Site DPRs, Variations, Snags & Handover",
    summary:
      "End-to-end delivery workspace uniting Project Hub aggregation, Gantt planning, on-site progress logs and attendance, scope change orders, inspection snags, and warranty closeout.",
    moduleCount: 6,
    highlightModules: [
      "Projects & Project Hub",
      "Project Planning",
      "Site Execution",
      "Change Orders",
      "Quality & Snags",
      "Handover & Warranty",
    ],
  },
  {
    id: "Operations",
    code: "04",
    label: "Operations",
    tagline: "Procure-to-Pay, SRM, Multi-Warehouse & Parts",
    summary:
      "Supply chain execution spanning BOQ-driven purchase requests, RFQ comparisons, PO/GRN flows, supplier scorecards, subcontractor work orders, stock transfers, and master hardware catalogs.",
    moduleCount: 4,
    highlightModules: [
      "Procurement",
      "Suppliers & Subcontractors",
      "Inventory & Warehouses",
      "Part Master",
    ],
  },
  {
    id: "Finance",
    code: "05",
    label: "Finance",
    tagline: "Budgets, GST Invoicing, 3-Way Match & BI",
    summary:
      "High-precision financial reconciliation pairing DECIMAL(18,4) cost ledgers, project vs. actual margins, milestone GST billing, PO/GRN three-way matching, and cross-module analytics.",
    moduleCount: 4,
    highlightModules: [
      "Financial Management Hub",
      "Customer Invoices & Collections",
      "Vendor Bills & Payments",
      "Reports & Analytics",
    ],
  },
  {
    id: "Admin",
    code: "06",
    label: "Admin",
    tagline: "RBAC, Automation, White-Label, Razorpay & Audit",
    summary:
      "Enterprise tenant administration governing team invitations, module:action permissions, scheduled automation alerts, branding, Razorpay subscriptions, audit trails, and SaaS platform operations.",
    moduleCount: 6,
    highlightModules: [
      "Team & Permissions",
      "Automation & Alerts",
      "Organization Settings",
      "Subscription & Billing",
      "Audit Logs",
      "Platform Administration",
    ],
  },
];

export const VOOMET_MODULES: VoometModuleSpec[] = [
  // ── 2. Work (3 modules) ──
  {
    id: "dashboard",
    code: "2.1",
    name: "Dashboard",
    domain: "Work",
    purpose:
      "Role-based, multi-tenant executive command center providing live operational and financial KPIs.",
    capabilities: [
      "Live project health, active pipeline, financial summaries, and execution metrics powered by PostgreSQL queries.",
      "Customizable widget layout persisted per user/tenant.",
      "Quick navigation into overdue items, pending approvals, and active projects.",
    ],
    accessControl: "Permission: dashboard",
  },
  {
    id: "ai-workspace-dash",
    code: "2.2",
    name: "AI Workspace — Dash",
    domain: "Work",
    purpose:
      "Dedicated full-screen conversational AI workspace powered by the Dash assistant.",
    capabilities: [
      "Multi-turn chat sessions with persistent conversation history.",
      "Permission-bound tool calling across CRM, projects, BOQs, procurement, and finance.",
      "ACL-aware retrieval and human-in-the-loop dual-control approval for sensitive write actions.",
      "Metered AI usage tracking per tenant.",
    ],
    accessControl: "RBAC & ACL-bound AI session policies",
  },
  {
    id: "inbox-approvals",
    code: "2.3",
    name: "Inbox & Approvals",
    domain: "Work",
    purpose: "Unified notification, mention, activity, and approval center.",
    capabilities: [
      "Centralized feed for @mentions, comments, project status updates, and system alerts.",
      "Actionable approval queue for BOQs, purchase orders, change orders, vendor payments, and expenses.",
      "Read/unread filtering and direct deep-linking to the underlying record.",
    ],
    accessControl: "Permission: dashboard",
  },

  // ── 3. Studio (6 modules) ──
  {
    id: "leads-crm",
    code: "3.1",
    name: "Leads & CRM",
    domain: "Studio",
    purpose:
      "Pre-sales pipeline and lead management for residential and commercial interior inquiries.",
    capabilities: [
      "Kanban and list views across configurable pipeline stages (e.g., New, Qualified, Site Visit, Proposal Sent, Won, Lost).",
      "Lead scoring, source tracking, follow-up reminders, and activity logging.",
      "One-click conversion of qualified leads into Customers and Projects.",
    ],
    accessControl: "Permission: leads_pipeline · Subscription: leads_crm",
  },
  {
    id: "customers",
    code: "3.2",
    name: "Customers",
    domain: "Studio",
    purpose: "Centralized customer directory and account master.",
    capabilities: [
      "Full customer profile management (contacts, billing/site addresses, GSTIN/tax details, custom fields).",
      "Linked projects, estimates, invoices, and payment history overview.",
      "Search, filtering, and configurable customer categories.",
    ],
    accessControl: "Permission: customer_master",
  },
  {
    id: "design-studio",
    code: "3.3",
    name: "Design Studio",
    domain: "Studio",
    purpose:
      "End-to-end interior design management workspace for moodboards, 2D/3D drawings, material finishes, and client design sign-offs.",
    capabilities: [
      "Project-level design directory and dedicated per-project Design Studio workspace.",
      "Room/zone-wise design boards, drawing revisions, and FF&E / material specification selection.",
      "Internal review and client approval workflows with version history.",
    ],
    accessControl: "Permission: project_master",
  },
  {
    id: "boq-estimation",
    code: "3.4",
    name: "BOQ & Estimation",
    domain: "Studio",
    purpose:
      "Unified Bill of Quantities (BOQ), internal costing, and reusable assembly management workspace.",
    capabilities: [
      "Proposals Tab: Client-facing BOQ structuring by room/category with unit rates, quantities, taxes, and margins.",
      "Costing Tab: Internal in-house cost breakdown (material, labor, wastage, overheads) and margin analysis.",
      "Assemblies Tab: Reusable parametric assemblies and composite items for rapid estimation.",
      "Versioned BOQ snapshots and PDF export.",
    ],
    accessControl: "Any of: customer_boq, boq_management, inhouse_boq, boq_cost_view",
  },
  {
    id: "proposals-contracts",
    code: "3.5",
    name: "Proposals & Contracts",
    domain: "Studio",
    purpose:
      "Commercial lifecycle workspace managing Estimates, Proposals, and Contracts.",
    capabilities: [
      "Multi-tab workspace for Estimates (EST-*), Proposals (PROP-*), and Contracts (CCN-*) with live status counts.",
      "Split-screen detail drawer with Overview, Line Items, Commercial Terms, Revisions, and Live PDF / Client View.",
      "Dynamic commercial lifecycle tracker (Lead -> Estimate -> Approval -> Proposal -> Client Review -> Acceptance -> Contract).",
      "Tokenized public approval links for client sign-off.",
    ],
    accessControl: "Permission: customer_boq",
  },
  {
    id: "product-library",
    code: "3.6",
    name: "Product Library",
    domain: "Studio",
    purpose:
      "Enterprise catalog of interior products, finishes, and FF&E (Furniture, Fixtures & Equipment) items.",
    capabilities: [
      "Categorized product catalog with SKUs, dimensions, finishes, vendor references, lead times, and pricing.",
      "Image attachments, specification sheets, and direct insertion into Design Studio and BOQ items.",
      "Search, category filtering, and bulk import/export.",
    ],
    accessControl: "Permission: part_master",
  },

  // ── 4. Projects (6 modules) ──
  {
    id: "projects-hub",
    code: "4.1",
    name: "Projects & Project Hub",
    domain: "Projects",
    purpose:
      "Central project directory and unified Project Hub for managing active interior projects.",
    capabilities: [
      "Master project registry with status, timeline, budget, team assignments, and client linkage.",
      "Project Hub view aggregating milestones, design status, BOQ/contracts, procurement, site logs, and financials in one place.",
      "Project status updates and health indicators.",
    ],
    accessControl: "Permission: project_master",
  },
  {
    id: "project-planning",
    code: "4.2",
    name: "Project Planning",
    domain: "Projects",
    purpose:
      "Multi-project portfolio planning, milestone tracking, and schedule management.",
    capabilities: [
      "Portfolio-wide KPI metrics and Excel-style editable planning grid.",
      "Multiple planning views (list, timeline/Gantt, board, and milestone tracking).",
      "Task dependencies, baseline vs. actual dates, and completion percentage rollups.",
    ],
    accessControl: "Permission: milestone_management",
  },
  {
    id: "site-execution",
    code: "4.3",
    name: "Site Execution",
    domain: "Projects",
    purpose:
      "On-site execution tracking, Daily Progress Reports (DPR), labor attendance, and material consumption.",
    capabilities: [
      "Daily Progress Reports with site photos, work-done logs, weather/delay notes, and supervisor sign-off.",
      "Daily labor/contractor headcount and trade-wise attendance tracking.",
      "Site material receipt and consumption tracking against planned BOQ quantities.",
    ],
    accessControl: "Permission: project_master",
  },
  {
    id: "change-orders",
    code: "4.4",
    name: "Change Orders",
    domain: "Projects",
    purpose:
      "Formal scope, cost, and schedule variation management after contract execution.",
    capabilities: [
      "Creation and tracking of Change Orders / Variations with itemized cost and timeline impact.",
      "Internal and client approval workflows before updating contract value and project budget.",
      "Full audit history of approved, rejected, and pending variations.",
    ],
    accessControl: "Permission: project_master",
  },
  {
    id: "quality-snags",
    code: "4.5",
    name: "Quality & Snags",
    domain: "Projects",
    purpose:
      "Quality assurance checklists, site inspections, and snag/punch-list resolution.",
    capabilities: [
      "Room-by-room and trade-wise quality inspection checklists.",
      "Snag logging with photo evidence, severity, assigned contractor/vendor, and due dates.",
      "Verification and closure workflow ensuring all snags are resolved prior to handover.",
    ],
    accessControl: "Permission: quality_management · Subscription: quality_management",
  },
  {
    id: "handover-warranty",
    code: "4.6",
    name: "Handover & Warranty",
    domain: "Projects",
    purpose:
      "Project closeout, client handover documentation, and post-handover warranty/aftercare management.",
    capabilities: [
      "Portfolio-wide handover readiness overview and sign-off checklists.",
      "Handover dossier generation (as-built drawings, warranty certificates, appliance manuals, key handover).",
      "Post-handover warranty tracking and service ticket/aftercare resolution.",
    ],
    accessControl: "Permission: project_master",
  },

  // ── 5. Operations (4 modules) ──
  {
    id: "procurement",
    code: "5.1",
    name: "Procurement",
    domain: "Operations",
    purpose: "End-to-end procure-to-pay operational workspace.",
    capabilities: [
      "Purchase Requests (PR): Material requisitions raised from project BOQs or site needs.",
      "Request for Quotation (RFQ): Multi-vendor quote comparison and selection.",
      "Purchase Orders (PO): Approved PO issuance, GST calculation, and delivery tracking.",
      "Goods Receipts (GRN) & Returns: Receiving against POs, quality checks, and vendor return notes.",
    ],
    accessControl: "Permission: purchase_order",
  },
  {
    id: "suppliers-subcontractors",
    code: "5.2",
    name: "Suppliers & Subcontractors",
    domain: "Operations",
    purpose:
      "Supplier Relationship Management (SRM) and subcontractor work-order administration.",
    capabilities: [
      "Approved vendor directory with GST/PAN, bank details, payment terms, and category tags.",
      "Vendor performance scorecards (on-time delivery, quality, pricing).",
      "Subcontractor agreements, work orders, and measurement/RA bill tracking.",
    ],
    accessControl: "Permission: vendor_master",
  },
  {
    id: "inventory-warehouses",
    code: "5.3",
    name: "Inventory & Warehouses",
    domain: "Operations",
    purpose:
      "Multi-warehouse stock control, material inward/outward movements, and reorder management.",
    capabilities: [
      "Real-time stock levels across warehouses and project sites.",
      "Goods receipts, site dispatches, inter-warehouse transfers, and cycle/stock counts.",
      "Reorder threshold alerts and stock valuation.",
    ],
    accessControl: "Permission: inventory_management · Subscription: inventory",
  },
  {
    id: "part-master",
    code: "5.4",
    name: "Part Master",
    domain: "Operations",
    purpose:
      "Master catalog of raw materials, hardware, boards, laminates, and consumables.",
    capabilities: [
      "Standardized item codes, UOMs (units of measure), HSN/SAC codes, and standard purchase rates.",
      "Category/sub-category taxonomy and supplier SKU mapping.",
      "Used across BOQ costing, procurement, and inventory tracking.",
    ],
    accessControl: "Permission: part_master",
  },

  // ── 6. Finance (4 modules) ──
  {
    id: "financial-hub",
    code: "6.1",
    name: "Financial Management Hub",
    domain: "Finance",
    purpose:
      "Unified financial command center for project budgets, cost ledgers, expenditures, and profitability.",
    capabilities: [
      "Project budget vs. actual cost tracking across materials, labor, subcontracts, logistics, and overheads.",
      "Unified cost ledger and expenditure logging (project, logistics, miscellaneous).",
      "Real-time gross margin and profit/loss visibility per project and across the organization.",
    ],
    accessControl: "Permission: project_budget or project_expenditure",
  },
  {
    id: "customer-invoices",
    code: "6.2",
    name: "Customer Invoices & Collections",
    domain: "Finance",
    purpose: "Client billing, milestone invoicing, and accounts receivable collections.",
    capabilities: [
      "Milestone-based and proforma/tax invoice generation with GST support.",
      "Payment receipt recording, partial/advance payment tracking, and aging analysis.",
      "Client statement of accounts and collection reminders.",
    ],
    accessControl: "Permission: payment_master",
  },
  {
    id: "vendor-bills",
    code: "6.3",
    name: "Vendor Bills & Payments",
    domain: "Finance",
    purpose:
      "Accounts payable workspace for vendor bills, subcontractor payouts, and payment runs.",
    capabilities: [
      "Three-way matching against Purchase Orders and Goods Receipts.",
      "Vendor bill approval workflow, TDS/retention handling, and payment scheduling.",
      "Payout tracking and vendor ledger reconciliation.",
    ],
    accessControl: "Permission: payment_master",
  },
  {
    id: "reports-analytics",
    code: "6.4",
    name: "Reports & Analytics",
    domain: "Finance",
    purpose:
      "Cross-module business intelligence, financial reporting, and accounting exports.",
    capabilities: [
      "Interactive dashboards and tabular reports covering Sales/CRM, Project Profitability, Procurement, Inventory, and Cash Flow.",
      "Date-range, project, and branch filtering.",
      "CSV/Excel/PDF exports and accounting export formats.",
    ],
    accessControl: "Permission: reports · Subscription: reports_analytics",
  },

  // ── 7. Admin (6 modules) ──
  {
    id: "team-permissions",
    code: "7.1",
    name: "Team & Permissions",
    domain: "Admin",
    purpose:
      "Employee directory, user invitations, role definitions, and granular RBAC management.",
    capabilities: [
      "User onboarding via email invitations and role assignment.",
      "Granular module:action permission matrix (view, create, edit, delete, approve).",
      "Project-level and branch/location-level access scoping.",
    ],
    accessControl: "Permission: employee_access or employee_master",
  },
  {
    id: "automation-alerts",
    code: "7.2",
    name: "Automation & Alerts",
    domain: "Admin",
    purpose:
      "Event-driven and scheduled automation rules, notification triggers, and alert monitoring.",
    capabilities: [
      "Configurable automation rules (e.g., SLA breach alerts, milestone reminders, approval escalations).",
      "Scheduled report delivery and notification channel preferences.",
      "Live execution logs and alert history backed by PostgreSQL.",
    ],
    accessControl: "Permission: dashboard or admin",
  },
  {
    id: "org-settings",
    code: "7.3",
    name: "Organization Settings",
    domain: "Admin",
    purpose:
      "Tenant-wide configuration for company profile, branding, branches, and operational policies.",
    capabilities: [
      "Company details, GST/tax configuration, and white-label branding (logos, colors, document headers).",
      "Multi-branch/location setup and default fiscal/currency preferences.",
      "Organization-wide policies, document numbering sequences, and configurable dropdown lists.",
    ],
    accessControl: "Permission: admin",
  },
  {
    id: "subscription-billing",
    code: "7.4",
    name: "Subscription & Billing",
    domain: "Admin",
    purpose:
      "SaaS plan management, module entitlements, usage metering, and billing history.",
    capabilities: [
      "Current subscription tier status, active seats, and enabled module entitlements.",
      "Plan upgrades/downgrades and Razorpay checkout integration.",
      "Invoice history and payment method management.",
    ],
    accessControl: "Permission: admin",
  },
  {
    id: "audit-logs",
    code: "7.5",
    name: "Audit Logs",
    domain: "Admin",
    purpose:
      "Immutable compliance and security audit trail of user and system actions.",
    capabilities: [
      "Chronological log of create, update, delete, approval, login, and permission changes.",
      "Filterable by actor, module, entity ID, action type, and date range.",
      "Before/after payload inspection for governance and compliance reviews.",
    ],
    accessControl: "Any of: reports, dashboard, audit_view, admin",
  },
  {
    id: "platform-admin",
    code: "7.6",
    name: "Platform Administration",
    domain: "Admin",
    purpose:
      "Multi-tenant SaaS operator console for managing organizations, plans, and audited support access.",
    capabilities: [
      "Tenant provisioning, suspension, plan overrides, and feature flag controls.",
      "Platform-wide health, usage, and subscription analytics.",
      "Time-bounded, audited support impersonation with explicit banner indication.",
    ],
    accessControl: "platformAdminOnly: true",
  },
];

export const INTERIOR_LIFECYCLE_STAGES: LifecycleStageSpec[] = [
  {
    step: "01",
    title: "Lead Capture",
    domain: "Studio",
    moduleRef: "Leads & CRM",
    summary:
      "Captures residential and commercial interior inquiries across Kanban stages (New, Qualified, Site Visit, Proposal Sent, Won, Lost) with scoring and follow-ups.",
    connectsTo: "One-click conversion of qualified leads into Customer and Project records.",
  },
  {
    step: "02",
    title: "Customer Management",
    domain: "Studio",
    moduleRef: "Customers",
    summary:
      "Maintains unified billing and site addresses, contacts, GSTIN/tax profiles, and configurable customer categories.",
    connectsTo: "Links accounts directly to Estimates, Contracts, Projects, and Receivable Ledgers.",
  },
  {
    step: "03",
    title: "Design Studio",
    domain: "Studio",
    moduleRef: "Design Studio + Product Library",
    summary:
      "Coordinates room and zone-wise moodboards, 2D/3D drawing revisions, FF&E selections, and client sign-off version history.",
    connectsTo: "Pulls categorized SKUs and finishes directly from Product Library into BOQ items.",
  },
  {
    step: "04",
    title: "BOQ & Estimation",
    domain: "Studio",
    moduleRef: "BOQ & Estimation + Part Master",
    summary:
      "Authors client-facing room/category BOQ Proposals alongside internal material/labor Costing tabs and reusable parametric Assemblies.",
    connectsTo: "Locks versioned BOQ snapshots and PDFs for commercial proposal generation.",
  },
  {
    step: "05",
    title: "Proposal & Contract",
    domain: "Studio",
    moduleRef: "Proposals & Contracts",
    summary:
      "Progresses Estimates (EST-*) through internal Approval, Proposals (PROP-*), Client Review, and accepted Contracts (CCN-*).",
    connectsTo: "Exposes tokenized public client approval links and feeds approved scope into Project Hub.",
  },
  {
    step: "06",
    title: "Project Planning",
    domain: "Projects",
    moduleRef: "Projects & Project Hub + Project Planning",
    summary:
      "Activates the project in Project Hub with baseline schedules, Gantt/list/board views, task dependencies, and milestone rollups.",
    connectsTo: "Sets baseline dates and milestone billing triggers across execution teams.",
  },
  {
    step: "07",
    title: "Procurement",
    domain: "Operations",
    moduleRef: "Procurement + Suppliers & Subcontractors",
    summary:
      "Raises Purchase Requests directly from project BOQs/site needs, compares multi-vendor RFQs, issues GST Purchase Orders, and coordinates subcontractor work orders.",
    connectsTo: "Routes approved POs to supplier scorecards, Goods Receipts, and 3-way Finance matching.",
  },
  {
    step: "08",
    title: "Inventory",
    domain: "Operations",
    moduleRef: "Inventory & Warehouses + Part Master",
    summary:
      "Logs Goods Receipts (GRN), site dispatches, inter-warehouse transfers, stock counts, and reorder threshold alerts.",
    connectsTo: "Supplies verified material inward/outward counts to site supervisors and stock valuation.",
  },
  {
    step: "09",
    title: "Site Execution",
    domain: "Projects",
    moduleRef: "Site Execution + Change Orders",
    summary:
      "Captures Daily Progress Reports with site photos, trade-wise labor attendance, material consumption vs. BOQ, and approved scope/cost variations.",
    connectsTo: "Approved Change Orders update contract value and project budget automatically.",
  },
  {
    step: "10",
    title: "Quality & Snag Resolution",
    domain: "Projects",
    moduleRef: "Quality & Snags",
    summary:
      "Executes room-by-room and trade-wise inspection checklists and tracks photo-documented snags by severity and contractor due date.",
    connectsTo: "Verifies full snag closure prior to project handover sign-off.",
  },
  {
    step: "11",
    title: "Handover & Warranty",
    domain: "Projects",
    moduleRef: "Handover & Warranty",
    summary:
      "Compiles as-built drawings, warranty certificates, appliance manuals, and key handover checklists, followed by aftercare service tickets.",
    connectsTo: "Completes delivery obligations and supports final retention and milestone billing.",
  },
  {
    step: "12",
    title: "Financial Reconciliation",
    domain: "Finance",
    moduleRef: "Financial Hub, Customer Invoices, Vendor Bills & Reports",
    summary:
      "Reconciles project budget vs. actual costs, milestone GST collections, 3-way PO/GRN vendor payouts, and gross margin analytics.",
    connectsTo: "Delivers accounting exports and organization-wide cash flow and profitability reporting.",
  },
];

export const DESIGN_COMMERCIAL_PILLARS: CapabilityHighlightBlock[] = [
  {
    number: "01",
    title: "Design Studio & FF&E Workflows",
    subtitle: "Creative Alignment with Client Approvals",
    items: [
      "Room and zone-wise design boards and moodboards",
      "Tracked 2D and 3D drawing revisions",
      "FF&E and material finish specifications pulled from Product Library",
      "Structured internal review and client design approval workflows with version history",
    ],
  },
  {
    number: "02",
    title: "BOQ & Estimation Precision",
    subtitle: "Proposals, Costing & Parametric Assemblies",
    items: [
      "Proposals tab for client-facing room/category BOQs with unit rates, taxes, and margins",
      "Costing tab isolating internal material, labor, wastage, and overhead margins",
      "Reusable parametric assemblies and composite items for rapid estimation",
      "Versioned BOQ snapshots and structured PDF export",
    ],
  },
  {
    number: "03",
    title: "Proposals & Contracts Lifecycle",
    subtitle: "Estimate-to-Contract Commercial Control",
    items: [
      "Unified multi-tab workspace for Estimates (EST-*), Proposals (PROP-*), and Contracts (CCN-*)",
      "Split-screen drawer with Overview, Line Items, Commercial Terms, Revisions, and Live PDF View",
      "Dynamic lifecycle progression from Lead to Estimate, Approval, Proposal, Acceptance, and Contract",
      "Tokenized public approval links for frictionless client sign-off",
    ],
  },
];

export const PROJECT_SITE_PILLARS: CapabilityHighlightBlock[] = [
  {
    number: "01",
    title: "Project Hub & Portfolio Planning",
    subtitle: "Unified Program Control & Scheduling",
    items: [
      "Project Hub aggregating milestones, design status, BOQs, procurement, site logs, and financials",
      "Multi-project KPIs paired with an Excel-style editable planning grid",
      "List, Gantt timeline, Kanban board, and milestone tracking views",
      "Task dependencies, baseline vs. actual dates, and completion percentage rollups",
    ],
  },
  {
    number: "02",
    title: "Site Execution & Change Orders",
    subtitle: "Field Accountability & Scope Governance",
    items: [
      "Daily Progress Reports (DPR) with site photos, work-done logs, weather notes, and supervisor sign-off",
      "Daily labor/contractor headcount and trade-wise attendance logs",
      "Site material receipt and consumption tracking directly against planned BOQ quantities",
      "Formal post-contract Change Orders / Variations with approval workflows updating contract value",
    ],
  },
  {
    number: "03",
    title: "Quality, Snags & Handover Dossiers",
    subtitle: "Zero-Defect Closeout & Warranty Care",
    items: [
      "Room-by-room and trade-wise quality inspection checklists",
      "Snag tracking with photo evidence, severity levels, vendor assignment, and closure verification",
      "Handover readiness checklists and dossiers (as-built drawings, warranty certificates, appliance manuals, keys)",
      "Post-handover warranty tracking and aftercare service ticket resolution",
    ],
  },
];

export const PROCUREMENT_INVENTORY_PILLARS: CapabilityHighlightBlock[] = [
  {
    number: "01",
    title: "Procure-to-Pay Orchestration",
    subtitle: "BOQ Demand to Verified Goods Receipt",
    items: [
      "Purchase Requests (PR) raised directly from project BOQs or urgent site requirements",
      "Multi-vendor Request for Quotation (RFQ) comparison and selection",
      "Approved Purchase Orders (PO) with GST calculation and delivery monitoring",
      "Goods Receipts (GRN) and vendor Purchase Returns against quality inspection checks",
    ],
  },
  {
    number: "02",
    title: "Suppliers, Subcontractors & Part Master",
    subtitle: "SRM Scorecards & Standardized Materials",
    items: [
      "Approved vendor directory capturing GST/PAN, bank details, and payment terms",
      "Vendor performance scorecards measuring on-time delivery, quality, and pricing",
      "Subcontractor agreements, work orders, and measurement / RA bill tracking",
      "Master Part Catalog for boards, laminates, hardware, raw materials, UOMs, and HSN/SAC codes",
    ],
  },
  {
    number: "03",
    title: "Multi-Warehouse Stock Control",
    subtitle: "Real-Time Material Visibility",
    items: [
      "Live stock visibility across central warehouses and active project sites",
      "Streamlined inward goods receipts, site dispatches, and inter-warehouse transfers",
      "Scheduled cycle counts and stock audits with valuation tracking",
      "Automated reorder threshold alerts preventing site stockouts",
    ],
  },
];

export const FINANCE_BI_PILLARS: CapabilityHighlightBlock[] = [
  {
    number: "01",
    title: "Financial Management Hub & Profitability",
    subtitle: "DECIMAL(18,4) Ledger Precision",
    items: [
      "Project budgets vs. actual costs across materials, labor, subcontracts, logistics, and overheads",
      "Unified cost ledger covering project, logistics, and miscellaneous expenditures",
      "Real-time gross margin and profit/loss visibility per project and tenant-wide",
    ],
  },
  {
    number: "02",
    title: "Customer Billing & Vendor Payables",
    subtitle: "GST Collections & 3-Way Match Control",
    items: [
      "Milestone-based and proforma/tax invoicing with full GST support",
      "Partial and advance payment tracking, aging analysis, client statements, and reminders",
      "Accounts payable enforcing three-way matching across Purchase Orders and Goods Receipts",
      "Vendor bill approvals, TDS/retention handling, payment scheduling, and ledger reconciliation",
    ],
  },
  {
    number: "03",
    title: "Reports & Accounting Analytics",
    subtitle: "Cross-Module Business Intelligence",
    items: [
      "Interactive reports across Sales/CRM, Project Profitability, Procurement, Inventory, and Cash Flow",
      "Granular filtering by date range, project, and company branch",
      "Structured CSV, Excel, PDF, and accounting export formats",
    ],
  },
];

export const DASH_AI_CAPABILITIES = [
  {
    title: "Persistent Multi-Turn Conversations",
    detail:
      "Dedicated full-screen conversational workspace maintaining persistent AI chat sessions across user visits.",
  },
  {
    title: "Permission-Bound Tool Calling",
    detail:
      "Executes structured assistant actions strictly bounded by user RBAC permissions across CRM, projects, BOQs, procurement, and finance.",
  },
  {
    title: "ACL-Aware Retrieval",
    detail:
      "Respects row-level multi-tenant isolation and project/branch access rules so responses only surface authorized tenant records.",
  },
  {
    title: "Human-in-the-Loop Dual-Control Approval",
    detail:
      "Requires explicit human review and approval before committing sensitive write actions inside business workflows.",
  },
  {
    title: "Multi-Provider AI & Tenant Metering",
    detail:
      "Backed by OpenAI, Anthropic, and Gemini provider adapters with Zod schema validation and metered AI usage tracking per tenant.",
  },
] as const;

export const SECURITY_GOVERNANCE_PILLARS: CapabilityHighlightBlock[] = [
  {
    number: "01",
    title: "Multi-Tenant Isolation & RBAC Enforcement",
    subtitle: "Structural Data Segregation",
    items: [
      "Row-level PostgreSQL tenantId isolation enforced structurally in the Prisma client layer",
      "Every API request passes session auth, subscription/entitlement checks, module enablement, and module:action RBAC",
      "Project-level and branch/location-level access scoping via Team & Permissions",
    ],
  },
  {
    number: "02",
    title: "Sessions, Encryption & Signed Media",
    subtitle: "Cryptographic Data Protection",
    items: [
      "Stateful rotating sessions combining JWT, bcryptjs password hashing, and CSRF double-submit protection",
      "Sensitive PII fields encrypted at rest using AES encryption",
      "Tenant-partitioned file uploads served strictly through time-limited HMAC-SHA256 signed URLs",
    ],
  },
  {
    number: "03",
    title: "Financial Integrity, Audits & SaaS Controls",
    subtitle: "Governance & White-Label Administration",
    items: [
      "DECIMAL(18,4) financial precision paired with idempotency keys preventing duplicate retries",
      "Immutable audit logs tracking before/after payloads across create, update, approval, login, and role edits",
      "Razorpay subscription entitlements, GST/fiscal setup, and white-label organization branding",
    ],
  },
];

export const VOOMET_TECH_STACK: TechLayerSpec[] = [
  {
    id: "frontend",
    layer: "Frontend",
    technologies: "React 18 (SPA), React Router, Axios, Lucide Icons, Heroicons",
    purpose:
      "Two-panel workspace UI, role-based route guards, responsive drawers, and split-screen commercial views.",
  },
  {
    id: "backend",
    layer: "Backend API",
    technologies: "Node.js 20, Express 4",
    purpose:
      "REST API, security middleware pipeline, approval rules, and background schedulers.",
  },
  {
    id: "database",
    layer: "Database & ORM",
    technologies: "PostgreSQL 16, Prisma 5",
    purpose:
      "Relational data model, ACID transactions, advisory locks, row-level tenantId scoping, and DECIMAL(18,4) precision.",
  },
  {
    id: "security",
    layer: "Security & Auth",
    technologies: "JWT, bcryptjs, Node crypto (HMAC-SHA256, AES), CSRF double-submit protection",
    purpose:
      "Stateful rotating sessions, CSRF defense, PII field encryption, and time-limited signed file URLs.",
  },
  {
    id: "ai-automation",
    layer: "AI & Automation",
    technologies: "OpenAI / Anthropic / Gemini provider adapters, Zod, node-cron",
    purpose:
      "Permission-bound Dash AI tool calling, schema validation, scheduled operational rules, and automated reports.",
  },
  {
    id: "billing",
    layer: "Billing",
    technologies: "Razorpay provider adapter",
    purpose:
      "SaaS subscription checkout, plan upgrades/downgrades, and HMAC webhook verification.",
  },
];

export const VOOMET_BUSINESS_BENEFITS = [
  {
    number: "01",
    title: "Connected Interior Project Lifecycle",
    description:
      "Unifies every stage from initial inquiry through design sign-off, BOQ estimation, procurement, site execution, handover, and financial closeout.",
  },
  {
    number: "02",
    title: "Centralized Customer & Project Information",
    description:
      "Maintains one searchable account and project hub connecting drawings, BOQs, purchase orders, daily logs, invoices, and warranty history.",
  },
  {
    number: "03",
    title: "Improved Design Approval Workflows",
    description:
      "Structures room/zone moodboards, 2D/3D drawing revisions, FF&E selections, and versioned client sign-offs inside Design Studio.",
  },
  {
    number: "04",
    title: "Better BOQ & Commercial Control",
    description:
      "Separates client-facing proposals from internal costing and parametric assemblies while locking approved contracts and tokenized sign-offs.",
  },
  {
    number: "05",
    title: "Procurement & Inventory Visibility",
    description:
      "Connects BOQ demand to RFQs, GST Purchase Orders, Goods Receipts, vendor scorecards, multi-warehouse stock, and reorder alerts.",
  },
  {
    number: "06",
    title: "Site Execution Accountability",
    description:
      "Captures photo-verified Daily Progress Reports, trade labor attendance, material consumption vs. BOQ, and formally approved Change Orders.",
  },
  {
    number: "07",
    title: "Structured Quality & Snag Resolution",
    description:
      "Enforces room-by-room inspection checklists, severity-tagged snag resolution workflows, and documented handover/warranty dossiers.",
  },
  {
    number: "08",
    title: "Financial & Profitability Visibility",
    description:
      "Monitors project budgets vs. actuals, milestone GST collections, 3-way matched vendor bills, and live project gross margins.",
  },
  {
    number: "09",
    title: "Enterprise Governance & Auditability",
    description:
      "Delivers row-level tenantId isolation, granular module:action permissions, rotating sessions, PII encryption, and immutable audit logs.",
  },
] as const;
