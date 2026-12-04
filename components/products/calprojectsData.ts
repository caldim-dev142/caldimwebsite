export interface TechStackLayer {
  id: string;
  layer: string;
  technologies: string[];
  summary: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  badge: string;
  tier: string;
  scope: string;
  seededPermissions: string[];
  governanceRules: string[];
}

export type ModuleCategory =
  | "Security & Platform"
  | "Workforce & Scheduling"
  | "Supply Chain, Budgets & Data"
  | "Meetings & Issue Escalation"
  | "Quality & 8D Complaints"
  | "Analytics & AI Intelligence";

export interface PlatformModule {
  number: string;
  name: string;
  category: ModuleCategory;
  purpose: string;
  domainEntities: string[];
  workspaceComponents: string[];
  functionalities: string[];
}

export interface ArchitectureLinkNode {
  id: string;
  title: string;
  subtitle: string;
  anchorKeys: string;
  modulesIncluded: string;
  upstream: string[];
  downstream: string[];
  mechanism: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  shortLabel: string;
  modules: string;
  sequence: string[];
  outcome: string;
}

export interface StateTransition {
  currentState: string;
  action: string;
  targetState: string;
  trigger: string;
  preconditions: string;
}

export interface StateMachineSpec {
  id: string;
  title: string;
  scope: string;
  statesSummary: string[];
  transitions: StateTransition[];
}

export interface KeyTechnicalFeature {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface FormulaSpec {
  id: string;
  number: string;
  title: string;
  context: string;
  equations: {
    label: string;
    expression: string;
  }[];
  notes: string;
}

export interface BusinessBenefit {
  number: string;
  title: string;
  description: string;
}

export const CALPROJECTS_STAKEHOLDERS = [
  "Engineering",
  "Manufacturing",
  "Quality",
  "Procurement",
  "Finance",
  "Executive Leadership",
] as const;

export const CALPROJECTS_HERO_HIGHLIGHTS = [
  "18 Integrated Functional Modules",
  "Dual-Sided Working-Day CPM Engine",
  "10-Step Excel/CSV Ingestion & SQL Tables",
  "AI MOM, 5-Gate Reviews & 8D Governance",
] as const;

export const TECH_STACK_LAYERS: TechStackLayer[] = [
  {
    id: "frontend",
    layer: "Frontend Workspace & UI",
    summary: "High-density enterprise analytics and spreadsheet UI workspace built for complex industrial workflows.",
    technologies: [
      "React 18.3.1",
      "Vite 5.0",
      "React Router DOM v6",
      "Tailwind CSS v4",
      "Radix UI Primitives",
      "Lucide Icons",
      "Framer Motion",
      "GSAP",
      "@hello-pangea/dnd",
      "Sonner Toasts",
    ],
  },
  {
    id: "client-state",
    layer: "Client State & Data Fetching",
    summary: "Predictable client state slices paired with resilient polling, retry logic, and Web Worker offloading.",
    technologies: [
      "Redux Toolkit (auth, nav, project, mom slices)",
      "TanStack React Query v5 (5m staleTime, 30s/60s polling)",
      "Axios (3x GET retry interceptor)",
      "Web Workers (exportWorker)",
    ],
  },
  {
    id: "dataviz",
    layer: "Data Visualization & Reporting",
    summary: "Multi-engine charting and client-to-server board pack generation across PDF, Excel, and PowerPoint.",
    technologies: [
      "Apache ECharts 6.0 (echarts-for-react, industrial & v5 themes)",
      "Recharts 3.8",
      "jsPDF + jspdf-autotable",
      "@react-pdf/renderer",
      "PptxGenJS 4.0",
      "SheetJS (xlsx 0.18.5)",
      "html2canvas / html2canvas-pro",
    ],
  },
  {
    id: "backend",
    layer: "Backend & Domain Services",
    summary: "Modular FastAPI monolith organizing 34+ domain routers, CRUD services, and synchronous/asynchronous handlers.",
    technologies: [
      "Python / FastAPI 0.135.1 Modular Monolith",
      "34+ API Domain Routers & CRUD Services",
      "Uvicorn 0.41",
      "Pydantic 2.12",
    ],
  },
  {
    id: "database",
    layer: "Database & Persistence",
    summary: "Relational PostgreSQL backbone combining connection pooling, async drivers, JSONB flexibility, and dynamic SQL tables.",
    technologies: [
      "PostgreSQL",
      "Sync SQLAlchemy QueuePool",
      "Async asyncpg engine (cloud PgBouncer/Supavisor statement-cache compatible)",
      "JSONB semi-structured payloads",
      "Dynamic per-dataset SQL tables",
    ],
  },
  {
    id: "ai-forecasting",
    layer: "AI, Speech & Forecasting",
    summary: "Structured meeting intelligence, audio transcription, statistical commodity smoothing, and deterministic risk engines.",
    technologies: [
      "OpenAI API / OpenRouter (gpt-4o-mini for MOM intelligence)",
      "whisper-1 audio transcription",
      "Web Speech API",
      "statsmodels Holt-Winters exponential smoothing",
      "Deterministic trend & rule engines",
    ],
  },
  {
    id: "realtime-email",
    layer: "Real-Time, Email & Schedulers",
    summary: "Live collaborative updates, recurring scheduled digests, and standards-compliant calendar invitations.",
    technologies: [
      "FastAPI WebSockets (ConnectionManager room & global status channels)",
      "APScheduler (BackgroundScheduler + CronTrigger)",
      "SMTP (STARTTLS / SSL) with RFC 5545 .ics calendar invites",
    ],
  },
  {
    id: "security",
    layer: "Security & Rate Limiting",
    summary: "Defense-in-depth authentication, real-time permission sync, request throttling, and immutable audit history.",
    technologies: [
      "Argon2 + Bcrypt (passlib)",
      "HS256 JWT Access & Refresh tokens with real-time DB RBAC sync",
      "slowapi sliding rate limits",
      "HTTP security headers (HSTS, CSP)",
      "Field-level masking",
      "Append-only audit_logs",
    ],
  },
  {
    id: "integrations-ops",
    layer: "External Integrations, MCP & Deployment",
    summary: "OAuth workspace connectors, standardized Model Context Protocol tooling, and containerized production orchestration.",
    technologies: [
      "Google OAuth 2.0 (Calendar + Drive)",
      "Zoom OAuth / Server-to-Server",
      "Zoho Meeting OAuth",
      "FastMCP (Stdio + HTTP tool gateway)",
      "PM2 process management",
      "Nginx reverse proxy",
      "GitHub Actions CI/CD",
      "Docker Compose",
    ],
  },
];

export const ROLE_HIERARCHY: RoleDefinition[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    badge: "is_default = 1",
    tier: "Tier 1 · Full Platform Governance",
    scope: "Unrestricted global governance across RBAC, projects, budgets, trackers, system settings, and database health.",
    seededPermissions: [
      "Dashboard",
      "MOM",
      "Employee Master",
      "Project Master",
      "Department Master",
      "Upload Trackers",
      "Budget Upload",
      "Settings",
      "upload_tracker",
      "view_tracker",
      "delete_tracker",
      "upload_budget",
      "view_budget",
      "delete_budget",
    ],
    governanceRules: [
      "Global bypass across check_permissions, require_permission, check_project_permission, and filter_employee_fields.",
      "Approves or rejects self-service AccessRequest submissions and manages custom role creation/renaming.",
    ],
  },
  {
    id: "admin",
    name: "Admin",
    badge: "is_default = 1",
    tier: "Tier 2 · Organization & Masters",
    scope: "Full administrative and master-data oversight across onboarding approvals, projects, meetings, and repair utilities.",
    seededPermissions: [
      "Dashboard",
      "MOM",
      "Employee Master",
      "Project Master",
      "Department Master",
      "Upload Trackers",
      "Budget Upload",
      "upload_tracker",
      "view_tracker",
      "delete_tracker",
      "upload_budget",
      "view_budget",
      "delete_budget",
    ],
    governanceRules: [
      "Same default seeded permission set as Super Admin except Settings.",
      "Passes check_admin_access to approve AccessRequests, manage ApplicationAccess, cascade project name repairs, and inspect global project/meeting views.",
    ],
  },
  {
    id: "head",
    name: "Head",
    badge: "is_default = 1",
    tier: "Tier 2 · Strategic Department Oversight",
    scope: "Strategic cross-project and department-wide governance including project initiation and budget approval.",
    seededPermissions: [
      "Dashboard",
      "MOM",
      "Employee Master",
      "Project Master",
      "Department Master",
      "Upload Trackers",
      "Budget Upload",
      "Settings",
      "upload_tracker",
      "view_tracker",
      "delete_tracker",
      "upload_budget",
      "view_budget",
      "delete_budget",
    ],
    governanceRules: [
      "Holds full master, tracker, budget, and settings permissions in the default seed.",
      "Privileged bypass across DepartmentBudget department isolation and eligible for project creation and Pending Head budget approvals.",
    ],
  },
  {
    id: "finance",
    name: "Finance",
    badge: "is_default = 1",
    tier: "Tier 2 · Budget & Financial Audit",
    scope: "Cross-department Capex/Revenue budget control, revision approval, and financial compliance oversight.",
    seededPermissions: [
      "Dashboard",
      "MOM",
      "Employee Master",
      "Project Master",
      "Department Master",
      "Upload Trackers",
      "Budget Upload",
      "Settings",
      "upload_tracker",
      "view_tracker",
      "delete_tracker",
      "upload_budget",
      "view_budget",
      "delete_budget",
    ],
    governanceRules: [
      "Holds full master, tracker, budget, and settings permissions in the default seed.",
      "Privileged bypass in DepartmentBudget department isolation, project creation access, and Pending Finance approval workflows.",
    ],
  },
  {
    id: "project-manager",
    name: "Project Manager",
    badge: "is_default = 1",
    tier: "Tier 3 · Scoped Program Control",
    scope: "End-to-end lifecycle, scheduling, CFT coordination, tracker management, and budget visibility across assigned programs.",
    seededPermissions: [
      "Dashboard",
      "MOM",
      "Project Master",
      "Upload Trackers",
      "upload_tracker",
      "view_tracker",
      "view_budget",
    ],
    governanceRules: [
      "Eligible for CFT reporting manager assignments, project creation, join-code inspection, and cross-department tracker access on assigned projects.",
      "Level 1 recipient when high-priority project issues become >= 1 day overdue.",
    ],
  },
  {
    id: "team-lead",
    name: "Team Lead",
    badge: "is_default = 1",
    tier: "Tier 4 · Operations & Tracker Execution",
    scope: "Operations planning, tracker uploads, and meeting/action coordination within assigned projects and department boundaries.",
    seededPermissions: [
      "Dashboard",
      "MOM",
      "Upload Trackers",
      "upload_tracker",
      "view_tracker",
    ],
    governanceRules: [
      "Scoped strictly to assigned projects and matching department boundaries for operational execution and tracker uploads.",
    ],
  },
  {
    id: "employee-user",
    name: "Employee / Legacy User Fallback",
    badge: "is_default = 1",
    tier: "Tier 4 · Assigned Task Execution",
    scope: "Standard operational contributor access confined to explicitly allocated programs and masked sensitive fields.",
    seededPermissions: ["Dashboard", "view_tracker"],
    governanceRules: [
      "Restricted by project membership (EmployeeProjectMap, ProjectCFTMember, and Project owner fields) and department isolation on trackers/budgets.",
      "Subject to server-side field-level masking (deny:Employee Master:field:<key>) on Employee custom_fields.",
    ],
  },
];

export const MODULE_CATEGORIES: ModuleCategory[] = [
  "Security & Platform",
  "Workforce & Scheduling",
  "Supply Chain, Budgets & Data",
  "Meetings & Issue Escalation",
  "Quality & 8D Complaints",
  "Analytics & AI Intelligence",
];

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    number: "01",
    name: "Authentication, RBAC, Access Requests & Session Security",
    category: "Security & Platform",
    purpose:
      "Provides multi-store credential verification, brute-force lockouts, real-time DB-synced JWT sessions, 3-step OTP password recovery, self-service onboarding approvals, and field-level custom permission control.",
    domainEntities: [
      "users",
      "application_access",
      "access_requests",
      "password_reset_tokens",
      "roles",
      "user_sessions",
      "project_permissions",
    ],
    workspaceComponents: ["LoginPage", "PrivateRoute", "PermissionGuard", "authSlice", "useInactivityTimeout"],
    functionalities: [
      "Authenticates users across ApplicationAccess (primary), Employee, and legacy User fallback using Argon2 and Bcrypt hashing.",
      "Enforces dual brute-force protection combining slowapi rate limiting with an in-memory attempt tracker that locks out an identifier for 15 minutes after 3 consecutive failed attempts.",
      "Issues HS256 JWT access tokens and refresh tokens while performing real-time database synchronization against Employee and Role.permissions on every authenticated request.",
      "Implements a 3-step OTP password reset workflow with 60-second resend cooldowns, SHA-256 hashed 6-digit OTPs, max 3 wrong-attempt 15-minute lockouts with background security alerts, one-time reset tokens, and complexity enforcement synced across auth stores.",
      "Governs self-service onboarding via AccessRequest (Pending to Approved/Rejected) with admin alerts and automatic Employee + ApplicationAccess provisioning upon approval.",
      "Seeds 7 immutable default roles preserving customized permissions across restarts, supports custom role creation and cascading role renames, and applies server-side field-level masking (filter_employee_fields).",
      "Enforces a 30-minute client-side DOM inactivity auto-logout timer.",
    ],
  },
  {
    number: "02",
    name: "System Administration, Audit Logging, Branding, Currency & Enterprise Leads",
    category: "Security & Platform",
    purpose:
      "Centralizes global tenant configuration, theme branding, 17-point database integrity diagnostics, hierarchical diffed audit logs, multi-currency conversion, and public enterprise lead capture.",
    domainEntities: ["system_settings", "audit_logs", "enterprise_leads", "export_jobs"],
    workspaceComponents: [
      "SystemSettings",
      "BrandingTheme",
      "AuditHistory",
      "Maintenance",
      "InboundLeads",
      "ThemeContext",
      "useCurrency",
    ],
    functionalities: [
      "Manages 30+ global configuration keys across Organization, Branding, System, Connections (SMTP settings), and Budget Analysis (inflation, utilization thresholds, contingency, and volatility rates) with a 300-second in-memory cache.",
      "Supports live corporate logo Base64 encoding and per-user or global theme injection with View Transitions API circular reveal effects.",
      "Provides an admin Database Maintenance suite running 17 live SQL and filesystem integrity checks plus ping and 50KB read/write latency benchmarks with alert ticket logging.",
      "Maintains an append-only audit_logs trail supporting hierarchical parent_audit_id bulk grouping, diff summaries with automatic password redaction, and retention purging (default 90 days).",
      "Caches live USD-base exchange rates (USD, INR, EUR, GBP, JPY) for 3,600 seconds to convert stored USD values dynamically across UI tables and charts.",
      "Captures and manages public sales/demo inquiries (EnterpriseLead) with automated support notification emails.",
    ],
  },
  {
    number: "03",
    name: "Workforce & Organization Master Engine (Employees, Departments & Field Linking)",
    category: "Workforce & Scheduling",
    purpose:
      "Operates a spreadsheet-grade workforce and department registry with custom JSONB schemas, optimistic concurrency, automated auth sync, multi-tier hybrid exports, and UI field propagation rules.",
    domainEntities: ["employees", "employee_columns", "departments", "export_jobs"],
    workspaceComponents: [
      "EmployeeMaster",
      "EmployeeModal",
      "EmployeeTable",
      "ColumnManagerModal",
      "FreezePanesModal",
      "ExportDialogModal",
      "MasterFieldLinkerModal",
    ],
    functionalities: [
      "Manages workforce records with dual keys (integer PK and business employee_id), department bindings, role assignments, version_id optimistic concurrency, soft-delete/restore, and automatic password/email sync to ApplicationAccess.",
      "Dynamically resolves each employee's active project_name across EmployeeProjectMap and Project owner/manager fields (defaulting to 'not assigned').",
      "Supports user-defined dynamic columns (text, number, email, select, date) stored in JSONB custom_fields with server-side validation and column suggestion helpers.",
      "Delivers an enterprise spreadsheet-grade UI with multi-column and row freeze panes, multi-facet filtering, bulk editing, and a 4-tier Hybrid Export Engine (direct client export <500 rows with CSV formula-injection neutralization, Web Worker 500–2,000 rows, and server streaming/async ExportJob tracking >2,000 rows).",
      "Implements masterFieldLinker rule propagation to auto-fill employee attributes (department, designation, name, email, sub_domain, employee_id) into ProjectMaster leadership fields.",
    ],
  },
  {
    number: "04",
    name: "Project Portfolio, Cross-Functional Teams (CFT), Sub-Categories & Join-Code Access",
    category: "Workforce & Scheduling",
    purpose:
      "Governs core program records, department/project access boundaries, 9-character join codes, CFT reporting hierarchies, hierarchical cost sub-categories, and cascading project metadata synchronization.",
    domainEntities: [
      "projects",
      "project_columns",
      "employee_project_map",
      "project_cft_members",
      "project_sub_categories",
    ],
    workspaceComponents: [
      "ProjectMaster",
      "ProjectDetail",
      "CFTManagement",
      "ProjectSubCategoryMaster",
      "WorkspaceDashboard",
      "projectSlice",
    ],
    functionalities: [
      "Governs core program master records (PRJxxx business keys, status, approved/utilized/balance budgets, timelines, SOP dates, target segments, leadership sponsors, dashboard_config JSONB, custom_fields JSONB, and 9-character join codes).",
      "Enforces project-scoped visibility across owners, assigned leads, EmployeeProjectMap, ProjectCFTMember, and matching department users alongside 404-hardened join-code verification.",
      "Cascades project renames atomically across BudgetSummary, DepartmentBudget, MOMSession, MomSyncHistory, and Dataset records, supporting both soft-delete/restore and hard-delete.",
      "Consolidates project rosters by merging project managers, owner assignments, and percentage allocations in EmployeeProjectMap.",
      "Manages Cross-Functional Teams with unique project-employee constraints, functional category tags, location resolution, and strict reporting-manager validation (disallowing self-reporting and restricting managers to approved leadership roles).",
      "Tracks hierarchical ProjectSubCategory cost/effort breakdowns, automatically synchronizing Project.utilized_budget and balance_budget, while hydrating sidebar submodules from aggregated project structures.",
    ],
  },
  {
    number: "05",
    name: "Critical Path Method (CPM) Milestones, Dependencies, Baselines & Gantt Scheduling",
    category: "Workforce & Scheduling",
    purpose:
      "Delivers identical client and server Critical Path scheduling over hierarchical WBS trees with working-day calendars, dependency cycle detection, baselines, releases, follow-ups, and multi-scale Gantt views.",
    domainEntities: [
      "project_milestones",
      "milestone_assignments",
      "project_milestone_columns",
      "project_dependencies",
      "project_baselines",
      "project_task_followups",
      "project_releases",
    ],
    workspaceComponents: [
      "MilestoneManagement",
      "MilestoneGantt",
      "DelayCalendar",
      "cpmEngine",
      "DependencyLayer",
      "TimelineGrid",
      "AssignResourcesModal",
    ],
    functionalities: [
      "Orchestrates hierarchical Work Breakdown Structures supporting phase, activity, sub_activity, and milestone task types with automatic hierarchical WBS numbering, ordering, indentation, and per-project dynamic columns.",
      "Validates dependency networks (FS, SS, FF, SF with positive/negative lag days) using Kahn's topological cycle detection and automatically strips invalid dependencies involving summary/phase container nodes.",
      "Executes a Dual-Sided Working-Day CPM Engine respecting custom working-day calendars and holidays to compute Early/Late Start and Finish, total and free float, is_critical flags, and bottom-up duration-weighted completion rollups.",
      "Supports multi-resource task allocations with per-resource progress weights and manual completion overrides.",
      "Snapshots schedule baselines (e.g., Baseline_V1) for variance tracking, manages formal ProjectRelease milestones (Planning, Released, Delayed), and records task follow-up alerts with automated email notifications.",
      "Renders split-pane interactive Gantt charts across Day/Week/Month/Quarter scales alongside DelayCalendar views and PNG/PDF/XLSX schedule exports.",
    ],
  },
  {
    number: "06",
    name: "Stage-Gate Quality Reviews & Deliverable Maturity Engine",
    category: "Quality & 8D Complaints",
    purpose:
      "Enforces 5-stage industrial and automotive gateway reviews with deliverable checklists, real-time R/Y/G maturity percentages, deviation documentation, and approval event tracking.",
    domainEntities: ["gateway_stages", "gateway_deliverables"],
    workspaceComponents: ["GatewaySubmoduleContent", "GatewayDashboard"],
    functionalities: [
      "Enforces the 5-stage industrial/automotive review lifecycle (kickoff, design, gen1, gen2, sop plus custom pre-SOP gates), tracking stage status, planned/actual/approval dates, review owners, findings, and deviation documents.",
      "Manages granular GatewayDeliverable checklists per stage across departments and CFT members with submission statuses (not_submitted, submitted_for_review, under_review, conditionally_ok, cleared, rejected) and quality review tracking.",
      "Automatically recalculates stage maturity metrics (total_deliverables, green/yellow/red counts, submitted counts, and maturity_pct) upon deliverable updates.",
      "Supports physical evidence document uploads and logs approval, upload, sharing, and deletion events into the live enterprise activity stream.",
    ],
  },
  {
    number: "07",
    name: "Parts Catalog & Bill of Materials (BOM) Management",
    category: "Supply Chain, Budgets & Data",
    purpose:
      "Maintains a centralized parts catalog with obsolescence states and referential protection, paired with per-project BOM procurement and supplier reliability tracking.",
    domainEntities: ["parts", "project_bom"],
    workspaceComponents: ["PartMaster"],
    functionalities: [
      "Maintains a centralized master catalog of engineering parts and components with unique part numbers, unit costs, lead times, available stock, reorder points, and obsolescence flags (Yes, No, Planned).",
      "Protects referential integrity by returning a 409 Conflict guard if deletion is attempted for any part referenced by an active ProjectBOM.",
      "Links parts to programs via ProjectBOM tracking required vs. procured quantities, procurement status (pending, ordered, received, quality_issue), and supplier on-time rates, aggregating quantities when re-added.",
    ],
  },
  {
    number: "08",
    name: "Capex/Revenue Budget Governance, Department Costing & Procurement Intelligence",
    category: "Supply Chain, Budgets & Data",
    purpose:
      "Combines immutable project budget snapshots and isolated department Capex/Revenue line costing with multi-factor supply chain risk scoring, Holt-Winters commodity forecasting, and approval queues.",
    domainEntities: [
      "budget_summaries",
      "department_budgets",
      "cost_anomaly",
      "should_cost_benchmark",
      "industry_profiles",
      "category_intelligence",
    ],
    workspaceComponents: [
      "BudgetMaster",
      "DepartmentBudgetTab",
      "BudgetSummaryView",
      "BudgetUpload",
      "BudgetGovernanceWorkspace",
      "SupplyChainRiskCenter",
    ],
    functionalities: [
      "Version-controls project budgets through immutable BudgetSummary snapshots with attachment storage, dual-key lookup, and optional Project master balance synchronization.",
      "Emits BUDGET_REVISED and BUDGET_THRESHOLD_CROSSED (at >= 90% utilization) enterprise activity events and writes BudgetMaster audit records.",
      "Supports granular DepartmentBudget line items split by CAPEX and REVENUE, enforcing department isolation for non-privileged roles while rolling totals up automatically.",
      "Parses CSV/Excel department budget uploads with snake_case normalization and automatic detection of schema extensions (new_columns).",
      "Operates a Procurement Intelligence engine normalizing material categories (steel, aluminum, copper, plastic, electrical/fabrication panels, semiconductors, lithium), evaluating 8 risk indices, running Holt-Winters 30/60/90-day forecasts, and calculating contingency proposals.",
      "Provides a BudgetGovernanceWorkspace for Pending Head and Pending Finance approval queues and revision impact visualization.",
    ],
  },
  {
    number: "09",
    name: "Universal Excel/CSV Ingestion, Dynamic PostgreSQL Datasets & Spreadsheet Grid Studio",
    category: "Supply Chain, Budgets & Data",
    purpose:
      "Ingests messy multi-row engineering spreadsheets into normalized JSONB tracker summaries and dynamically provisioned SQL tables paired with an in-browser React spreadsheet studio.",
    domainEntities: [
      "uploads",
      "tracker_ingestions",
      "import_errors",
      "datasets",
      "dataset_columns",
      "dataset_rows",
      "dynamic SQL tables",
    ],
    workspaceComponents: [
      "UploadTrackers",
      "CreateTracker",
      "FileContentViewer",
      "ExcelTableViewer",
      "ExcelViewer",
      "SheetView",
      "ProjectTrackerManagement",
    ],
    functionalities: [
      "Operates a 10-step intelligent IngestionEngine that reads .xlsx/.xls/.csv files in-memory, strips blanks, detects multi-row headers, expands merged Excel headers, deduplicates column names, selectively forward-fills merged categorical body cells, and infers scalar types.",
      "Bridges dual persistence paths: Upload + TrackerIngestion JSONB module rollups and dynamic PostgreSQL dataset tables with server-side JSON filtering, sorting, grouping, pagination, and a 256-entry LRU dataset cache.",
      "Enables zero-upload manual tracker authoring with draft/published lifecycles and strict per-cell schema validation across integer, decimal/currency, email, phone, date, and boolean fields.",
      "Enforces project assignment and department access controls along with safe cascading deletion of provisioned SQL tables.",
      "Provides FileContentViewer, a 5,044-line React spreadsheet studio with inline editing, cell/row/column color palettes, conditional formatting, find-and-replace, freeze panes, schema checks, and XLSX/PDF exports.",
    ],
  },
  {
    number: "10",
    name: "Meeting Scheduling, Calendar & Multi-Provider Video/OAuth Integrations",
    category: "Meetings & Issue Escalation",
    purpose:
      "Coordinates slot availability checks, live Google Meet/Zoom/Zoho conference generation, recurring series management, RFC 5545 calendar invites, and per-tool OAuth integration permissions.",
    domainEntities: ["meetings", "user_integrations"],
    workspaceComponents: [
      "ScheduleMeetingPremiumPage",
      "CalendarPage",
      "CalendarGrid",
      "MeetingDetailsPage",
      "AttendeeAutocomplete",
      "Connectors",
    ],
    functionalities: [
      "Evaluates real-time slot availability across business-hour windows (09:00 AM–04:00 PM) returning per-attendee free/busy statuses.",
      "Generates live conference links via per-user OAuth 2.0 integrations (Google Calendar v3 hangoutsMeet, Zoom OAuth / Server-to-Server, Zoho Meeting regional sessions) or static meeting URLs, with graceful fallback warnings when OAuth is unconfigured.",
      "Supports recurring meeting series linked by recurrence_group_id with single, future, and all-series update/cancellation scopes.",
      "Dispatches HTML + RFC 5545 .ics calendar invitations and manages meeting file attachments.",
      "Allows users to connect/disconnect Google, Zoom, and Zoho accounts and configure per-tool MCP governance permissions (always_allow, needs_approval, blocked).",
    ],
  },
  {
    number: "11",
    name: "Audio Transcription, Multi-Format Transcript Parsing & AI Minutes of Meeting (MOM)",
    category: "Meetings & Issue Escalation",
    purpose:
      "Converts live speech, uploaded audio recordings, and multi-format transcripts into noise-filtered decisions and structured action items synchronized transactionally with project issues.",
    domainEntities: ["meeting_transcripts", "mom_sessions", "mom_sync_history", "issues", "meetings"],
    workspaceComponents: [
      "MeetingCapturePage",
      "MOMViewPage",
      "SavedMOMsPage",
      "TranscriptViewer",
      "SpeechToText",
      "MeetingTable",
      "MOMSyncResultModal",
      "fillerDetector",
      "momSlice",
    ],
    functionalities: [
      "Captures dialogue via server-side Whisper audio transcription (.webm, .ogg, .wav, .mp3, .mp4, .m4a), live browser Web Speech API capture, and multi-format transcript uploads (.txt, .json, .docx) with dry-run validation and full-text global search.",
      "Filters conversational noise using dual backend and frontend filler detectors with substance-token vetoes so technical commitments are preserved.",
      "Extracts structured summaries, action items, decisions, and participation metrics via gpt-4o-mini backed by deterministic action-splitting and relative due-date inference.",
      "Synchronizes MOM rows transactionally into project Issue trackers with MomSyncHistory audit records, differential upserts, stale-item pruning, bidirectional inline editing, project reassignment, and real-time WebSocket broadcasts.",
    ],
  },
  {
    number: "12",
    name: "Action Issue Tracking, Automated Escalation Engine & Activity Audit Stream",
    category: "Meetings & Issue Escalation",
    purpose:
      "Unifies Manual, MOM, and Tracker action items under strict governance checks, dynamic urgency scoring, 3-tier overdue escalation rules, and a real-time enterprise activity feed.",
    domainEntities: [
      "issues",
      "issue_audit_logs",
      "issue_actions",
      "issue_comments",
      "issue_escalations",
      "activity_feed",
    ],
    workspaceComponents: [
      "CriticalIssuesWidget",
      "CriticalIssuesCharts",
      "CreateIssueModal",
      "IssueDetailModal",
      "TopRisksPanel",
      "OperationsCommandCenter",
      "OperationalActivityStream",
    ],
    functionalities: [
      "Tracks issues across Manual, MOM, and Tracker sources with sub-action checklists, threaded comments, and field-level IssueAuditLog change history.",
      "Enforces duplicate prevention across (title, owner, due_date, project_id), mandatory due dates for High-priority items, and owner assignment before issue closure.",
      "Dynamically computes health_status (Overdue, At Risk within 2 days, On Track) and composite urgency scores ranking overdue high-severity items first.",
      "Executes an idempotent 3-Tier Escalation Engine routing overdue High-priority open issues to Project Managers (>=1 day), Department Heads (>=3 days), and VP / Admin Review Queues (>=5 days).",
      "Publishes cross-module operational events to activity_feed and pushes real-time WebSocket notifications.",
    ],
  },
  {
    number: "13",
    name: "Quality Engineering, DV/PV Validation, PPAP Gates & Defect Pareto Analytics",
    category: "Quality & 8D Complaints",
    purpose:
      "Enforces automotive quality validation checklists, 4-level PPAP review workflows, manufacturing line metric heatmaps, and automated 80/20 Pareto defect pattern discovery.",
    domainEntities: [
      "validation_checklist",
      "ppap_stage",
      "dv_result",
      "quality_kpi",
      "defect",
      "failure_pattern",
      "line_quality_metric",
    ],
    workspaceComponents: [
      "ValidationDashboard",
      "ValidationChecklist",
      "PPAPTracker",
      "DVResultsPanel",
      "QualityHealthCenter",
      "DefectPareto",
      "QualityHeatmap",
    ],
    functionalities: [
      "Manages DV (Design Verification), PV (Production Validation), and PPAP checklists with automatic completion percentage calculation and sign-off tracking.",
      "Enforces 4-level Production Part Approval Process workflows (not_started to submitted to approved/rejected) rolling up into overall project PPAP status.",
      "Logs DVResult physical and lab test outcomes alongside corrective action records.",
      "Monitors production line FPY, DPPM, REJECT_RATE, and REWORK_RATE metrics into color-coded QualityHeatmaps and overall QualityKPI health records.",
      "Aggregates dimensional, functional, cosmetic, surface, and assembly defects into 80/20 Pareto distributions flagging vital-few clusters (cumulative <= 80%) and FailurePattern entities.",
    ],
  },
  {
    number: "14",
    name: "Customer Complaints, Sentiment Analysis & 8D Problem-Solving Engine",
    category: "Quality & 8D Complaints",
    purpose:
      "Tracks external customer complaints with automated rule-based sentiment/emotion scoring, Eight Disciplines (8D) investigation workflows, and longitudinal closure KPIs.",
    domainEntities: ["customer_complaint", "sentiment_analysis"],
    workspaceComponents: ["CustomerIssuesDashboard", "EightDReportPanel", "IssueDetailModal", "SentimentBadge"],
    functionalities: [
      "Captures customer complaints across urgency levels and runs automated rule-based sentiment scoring in [-1.0, 1.0] alongside emotion classification and positive/negative keyword extraction.",
      "Manages Eight Disciplines (8D) problem-solving lifecycles (open to in_progress to closed) with structured JSON 8D report payloads and resolution timestamps.",
      "Computes 7–365 day daily sentiment trend series (improving, declining, stable) and 8D performance metrics including closure rate, average resolution days, escalation rate, and critical open counts.",
    ],
  },
  {
    number: "15",
    name: "Executive Analytics Hub, Portfolio Dashboards & Multi-Format Reporting",
    category: "Analytics & AI Intelligence",
    purpose:
      "Delivers portfolio-wide and single-project executive command workspaces powered by live React Query polling, WebSocket invalidation, workforce capacity scoring, and one-click PDF/PPTX exports.",
    domainEntities: ["Cached portfolio aggregates", "Weekly digests", "Dashboard JSONB configs"],
    workspaceComponents: [
      "Dashboard",
      "ProjectDashboard",
      "VPProjectDashboard",
      "AnalyticsHubShell",
      "OverviewTab",
      "ResourceTab",
      "IssuesTab",
      "PortfolioHealthMatrix",
      "WeeklySummaryDialog",
      "ReportDocument",
      "CommandPalette",
    ],
    functionalities: [
      "Powers the cross-portfolio AnalyticsHubShell (Overview, Resource, Issues tabs) with 30s/60s React Query polling, WebSocket event invalidation, and tiered backend TTL caches.",
      "Calculates workforce capacity utilization across project and milestone allocations (hours/day capped at 12.0 vs 8.0 availability: overloaded > 100%, well_utilized 60–100%, unallocated) and Red/Yellow/Green portfolio health.",
      "Renders custom Apache ECharts and Recharts executive dashboards for single-project and VP views with date-relationship inference and Monday–Sunday weekly summary digests.",
      "Exports executive board packs via live React-PDF previews, vector jsPDF reports, and multi-slide PptxGenJS decks combining live chart canvases and DOM snapshots.",
      "Includes Ctrl/Cmd+K CommandPalette navigation and a 16-panel QuickNavPanel overlay.",
    ],
  },
  {
    number: "16",
    name: "AI/ML Risk Scoring, Schedule Delay Prediction, Anomaly Detection & Assistant Workspace",
    category: "Analytics & AI Intelligence",
    purpose:
      "Combines multi-domain composite risk scoring, per-milestone delay intervals, 5x5 risk heatmaps, cross-domain anomaly synthesis, and an interactive persistent assistant workspace.",
    domainEntities: ["risk_score", "delay_prediction", "defect_prediction", "risk_register", "chat_history"],
    workspaceComponents: [
      "RiskManagementDashboard",
      "RiskRegister",
      "RiskHeatmap",
      "MitigationTracker",
      "AIAssistantPanel",
      "AgentView",
    ],
    functionalities: [
      "Evaluates and persists composite project Health and RiskScores from milestone delay rates, critical-path float, piecewise budget curves, and quality failures across low, medium, high, and critical tiers.",
      "Predicts per-milestone schedule slippage (DelayPrediction) with [lower, upper] bounds and 55%–92% confidence levels derived from completion progress, schedule variance, and critical float.",
      "Maintains an interactive 5x5 Risk Register (probability x impact) mapped onto a RiskHeatmap with mitigation status tracking.",
      "Synthesizes unresolved CostAnomalies, at-risk/failed QualityKPIs, delayed critical milestones, critical open complaints, and unstarted PPAP stages into ranked top-10 AI recommendations polling every 60 seconds.",
      "Provides an interactive AgentView workspace with persistent, pinnable, and renameable ChatHistory sessions (Phase 1 rule-based keyword routing scaffold).",
    ],
  },
  {
    number: "17",
    name: "Real-Time WebSockets, Notification Center, SMTP Email & Background Report Schedulers",
    category: "Security & Platform",
    purpose:
      "Orchestrates room-based and global WebSocket synchronization, persistent user notifications, SSL/STARTTLS SMTP delivery, cron-based project report emails, and resilient backend health recovery.",
    domainEntities: ["notifications", "audit_logs"],
    workspaceComponents: ["App healthz & WS client", "NotificationDropdown", "ServerOfflineView", "navSlice"],
    functionalities: [
      "Operates room-scoped WebSockets for live collaborative MOM capture alongside an authenticated global status WebSocket broadcasting NEW_ACTIVITY, MOM_SAVED, and ISSUE_SYNCED events with exponential reconnection backoff.",
      "Manages persistent per-user notifications across project, meeting, issue, and system event types with mark-read, clear-all, and snooze controls.",
      "Dispatches transactional emails and Base64 PDF dashboard attachments via SSL/STARTTLS SMTP with env-over-DB credential precedence and interactive SMTP verification.",
      "Runs an in-process APScheduler BackgroundScheduler supporting daily, weekly, biweekly, and monthly CronTrigger recurring project digest dispatches.",
      "Maintains frontend resilience through visibility-aware health polling that switches to ServerOfflineView after 3 consecutive failures and restores automatically on recovery.",
    ],
  },
  {
    number: "18",
    name: "Model Context Protocol (MCP) Server & External AI Tool Gateway",
    category: "Security & Platform",
    purpose:
      "Exposes CALProjects Google Workspace meeting tools over standardized HTTP REST endpoints and a stdio FastMCP server governed by per-user, per-tool permission policies.",
    domainEntities: ["user_integrations"],
    workspaceComponents: ["Connectors tool permission toggles"],
    functionalities: [
      "Exposes standardized MCP tools (upcoming calendar meetings, meeting transcript retrieval, and calendar event creation) over authenticated HTTP endpoints and a stdio FastMCP server.",
      "Enforces per-user, per-tool governance policies (always_allow, needs_approval, blocked) stored in UserIntegration.tool_permissions, denying execution when blocked.",
      "Refreshes user Google OAuth tokens automatically to inspect upcoming events, search and export Google Docs meeting transcripts, and schedule Google Meet events with attendees.",
    ],
  },
];

export const ARCHITECTURE_LINKAGES: ArchitectureLinkNode[] = [
  {
    id: "auth-rbac",
    title: "Auth & RBAC -> All Protected Modules",
    subtitle: "Module 1 -> Modules 2–18",
    anchorKeys: "Employee.id | Role.permissions | ApplicationAccess",
    modulesIncluded: "Authentication, Role Engine & Field Masking",
    upstream: ["ApplicationAccess", "Employees", "Roles"],
    downstream: ["All Protected Routers", "Project Scopes", "Field-Level Employee Views"],
    mechanism:
      "get_current_user dynamically resolves Employee and Role.permissions on every request, feeding permission guards, project isolation, tracker isolation, and JSONB field masking.",
  },
  {
    id: "workforce-projects",
    title: "Workforce -> Projects, CFT & CPM Milestones",
    subtitle: "Module 3 -> Modules 4 & 5",
    anchorKeys: "Employee.employee_id | EmployeeProjectMap | ProjectCFTMember",
    modulesIncluded: "Workforce Master, CFT Rosters & Milestone Assignments",
    upstream: ["Departments & Roles", "Employees"],
    downstream: ["Project Allocations", "CFT Reporting Tree", "Milestone Workload Hub"],
    mechanism:
      "Employee.employee_id anchors project assignments, strict CFT reporting manager validation, and per-resource milestone workloads (driving ResourceTab utilization scores), while masterFieldLinker propagates leadership fields.",
  },
  {
    id: "projects-gateways-budgets",
    title: "Projects -> Gateways, Parts/BOM & Budgets",
    subtitle: "Module 4 -> Modules 6, 7 & 8",
    anchorKeys: "Project.id | Project.project_id (PRJxxx) | Project.name",
    modulesIncluded: "Stage-Gate Reviews, Parts/BOM, Capex/Revenue & Sub-Categories",
    upstream: ["Projects Core"],
    downstream: ["Gateway Stages", "Project BOM", "Department Budgets & BudgetSummary"],
    mechanism:
      "Dual project keys connect GatewayStages, ProjectBOM/Parts, ProjectSubCategory, DepartmentBudget, and BudgetSummary; budget and sub-category updates automatically sync Project utilized and balance totals.",
  },
  {
    id: "trackers-analytics",
    title: "Excel/CSV Trackers & Dynamic Datasets -> Project Structure & Analytics",
    subtitle: "Module 9 -> Modules 4 & 15",
    anchorKeys: "Upload | TrackerIngestion.summary_data | Dataset",
    modulesIncluded: "Universal Ingestion, Dynamic SQL Tables & Analytics Hub",
    upstream: ["Spreadsheet Uploads", "Manual Tracker Drafts"],
    downstream: ["Project Sidebar Structures", "ProjectDashboard Visualizations"],
    mechanism:
      "Uploads populate both JSONB TrackerIngestion summaries and dynamically created PostgreSQL tables. Aggregated project structure endpoints read uploaded trackers to hydrate sidebar modules and analytics charts while invalidating structure_cache on change.",
  },
  {
    id: "meetings-mom-issues",
    title: "Integrations & Meetings -> Transcription, MOM & Issues",
    subtitle: "Module 10 -> Modules 11 & 12",
    anchorKeys: "UserIntegration | Meetings | MOMSession | Issues",
    modulesIncluded: "OAuth Video Connectors, Whisper/GPT-4o-mini MOM & Issue Tracker",
    upstream: ["Google/Zoom/Zoho OAuth", "Audio/Transcript Capture"],
    downstream: ["MOM Sessions", "MomSyncHistory", "Project Issues"],
    mechanism:
      "Meetings pull OAuth tokens to mint live links; captured audio/transcripts pass through Whisper/parsers and gpt-4o-mini into MOMSessions and execute differential upserts into project issues with bidirectional consistency guards.",
  },
  {
    id: "domain-ai-hub",
    title: "Issues, Milestones, Budgets, Quality & Complaints -> Executive Hub & AI/ML",
    subtitle: "Modules 5, 8, 12, 13, 14 -> Modules 15 & 16",
    anchorKeys: "RiskScore | DelayPrediction | QualityKPI | CustomerComplaint",
    modulesIncluded: "Executive Analytics Hub & Predictive AI/ML Engine",
    upstream: ["Overdue Issues", "CPM Milestones", "Budgets & CostAnomalies", "PPAP & QualityKPIs", "Customer 8D"],
    downstream: ["Portfolio R/Y/G Health", "Composite RiskScore", "Top-10 AI Recommendations"],
    mechanism:
      "Executive services derive Red/Yellow/Green health from overdue issues; RiskScore fuses milestone delays, float, budget curves, and failing QualityKPIs; RecommendationService synthesizes anomalies, critical complaints, and unstarted PPAP stages into prioritized action cards.",
  },
  {
    id: "mutations-realtime",
    title: "Domain Mutations -> Activity Stream, Cache Invalidation & WebSockets",
    subtitle: "All Core Modules -> Modules 12 & 17",
    anchorKeys: "activity_feed | ConnectionManager | TTLCache",
    modulesIncluded: "Audit/Activity Feed, TTL Cache Layer & WebSocket Channels",
    upstream: ["Project/Milestone Mutations", "Gateway/Budget Revisions", "MOM & Issue Syncs"],
    downstream: ["activity_feed", "Live Browser React Query Refetch"],
    mechanism:
      "State mutations across Projects, Milestones, Gateways, Budgets, MOM, and Issues invoke log_activity_event, purge TTL dashboard/milestone/structure caches, and broadcast NEW_ACTIVITY, MOM_SAVED, and ISSUE_SYNCED events to active dashboards.",
  },
];

export const OPERATIONAL_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Onboarding & Master Setup",
    shortLabel: "Onboarding & Masters",
    modules: "Modules 1, 2, 3, 7",
    sequence: [
      "Self-service AccessRequest approved by Admin / Super Admin",
      "Employee provisioned and synchronized to ApplicationAccess with assigned Role",
      "Departments, global settings, custom columns, and master engineering Parts cataloged",
    ],
    outcome: "Verified workforce, role permissions, and organizational masters ready for program launch.",
  },
  {
    step: "02",
    title: "Project Initiation & Team Allocation",
    shortLabel: "Initiation & CFT",
    modules: "Modules 4, 8",
    sequence: [
      "Project created with PRJxxx business key and 9-character join code",
      "Cross-Functional Team (CFT) and EmployeeProjectMap allocations linked with reporting hierarchy checks",
      "Initial BudgetSummary snapshot and CAPEX/REVENUE DepartmentBudget lines established",
    ],
    outcome: "Authorized program workspace with isolated permissions, leadership accountability, and approved financial baseline.",
  },
  {
    step: "03",
    title: "CPM Scheduling & Tracker Ingestion",
    shortLabel: "CPM & Trackers",
    modules: "Modules 5, 9",
    sequence: [
      "Hierarchical WBS phases, activities, and milestones linked with FS/SS/FF/SF dependencies",
      "Dual-sided working-day CPM schedule run and Baseline_V1 snapshotted",
      "10-step IngestionEngine ingests Excel/CSV trackers into dynamic SQL datasets and spreadsheet studio modules",
    ],
    outcome: "Critical-path visibility paired with live structured spreadsheet datasets inside the workspace.",
  },
  {
    step: "04",
    title: "Stage-Gate & Quality Governance",
    shortLabel: "Gateways & Quality",
    modules: "Modules 6, 13",
    sequence: [
      "Programs progress through 5 automotive gateway reviews (Kickoff through SOP)",
      "Deliverables cleared/reviewed with real-time maturity % recalculation",
      "DV/PV checklists, 4-level PPAP approvals, manufacturing FPY/DPPM heatmaps, and Pareto clustering executed",
    ],
    outcome: "Controlled engineering maturity, traceable test evidence, and quantified shop-floor quality posture.",
  },
  {
    step: "05",
    title: "Meetings, Transcription & MOM",
    shortLabel: "Meetings -> AI MOM",
    modules: "Modules 10, 11",
    sequence: [
      "Review sessions scheduled with live Google Meet, Zoom, or Zoho OAuth links and .ics invites",
      "Meeting dialogue captured via Whisper audio, Web Speech API, or multi-format transcript uploads",
      "gpt-4o-mini extracts noise-filtered decisions and action items synchronized differentially to Issues via WebSockets",
    ],
    outcome: "Zero-friction meeting accountability turning verbal commitments directly into tracked action items.",
  },
  {
    step: "06",
    title: "Governance, AI & Executive Reporting",
    shortLabel: "Escalation, AI & Reports",
    modules: "Modules 12, 14, 15, 16, 17",
    sequence: [
      "Overdue High-priority issues auto-escalated across L1 PM -> L2 Dept Head -> L3 VP/Admin",
      "Customer complaints scored for sentiment polarity and resolved via 8D workflows",
      "Composite RiskScore and milestone DelayPredictions updated; live PDF/PPTX board packs & Cron digests delivered",
    ],
    outcome: "Audit-ready program governance with early schedule/financial risk intervention and instant executive reporting.",
  },
];

export const STATE_MACHINES: StateMachineSpec[] = [
  {
    id: "access-otp",
    title: "Access Request & OTP Password Reset FSM",
    scope: "access_requests.status & password_reset_tokens",
    statesSummary: ["Pending", "Approved", "Rejected", "OTP_Issued", "OTP_Verified", "Locked_15m", "Completed"],
    transitions: [
      {
        currentState: "Pending",
        action: "approve",
        targetState: "Approved",
        trigger: "Admin / Super Admin",
        preconditions:
          "Requester email validated; Employee and ApplicationAccess provisioned/synced; notification dispatched.",
      },
      {
        currentState: "Pending",
        action: "reject",
        targetState: "Rejected",
        trigger: "Admin / Super Admin",
        preconditions: "Admin rejects access request; requester notified.",
      },
      {
        currentState: "OTP_Issued (is_verified=False)",
        action: "verify_otp (valid)",
        targetState: "OTP_Verified (is_verified=True)",
        trigger: "User / Auth API",
        preconditions:
          "Within 10-min expiry, < 3 failed attempts, constant-time SHA-256 OTP match; issues one-time reset_token.",
      },
      {
        currentState: "OTP_Issued (is_verified=False)",
        action: "verify_otp (>= 3 fails)",
        targetState: "Locked_15m",
        trigger: "Security Guard",
        preconditions: "3 wrong OTPs trigger 15-minute lockout and background security alert email.",
      },
      {
        currentState: "OTP_Verified",
        action: "reset_password",
        targetState: "Completed (row deleted)",
        trigger: "User / Auth API",
        preconditions:
          "Valid reset_token + password meets policy (8+ chars, upper, digit, special); synced across all auth tables.",
      },
    ],
  },
  {
    id: "project-lifecycle",
    title: "Project Lifecycle FSM",
    scope: "projects.status & projects.is_deleted",
    statesSummary: ["Planning / Active", "Custom Status", "Archived (is_deleted=True)", "Restored (Planning)", "Hard Deleted"],
    transitions: [
      {
        currentState: "Planning / Active",
        action: "update",
        targetState: "Custom Status",
        trigger: "PM / Admin / Head / Finance",
        preconditions: "Validated custom_fields; project rename cascaded across budgets, MOMs, and datasets.",
      },
      {
        currentState: "Planning / Active",
        action: "soft_delete",
        targetState: "Archived (is_deleted=True)",
        trigger: "Authorized User",
        preconditions: "deleted_at stamped; excluded from active portfolio listings and searches.",
      },
      {
        currentState: "Archived (is_deleted=True)",
        action: "restore",
        targetState: "Planning (is_deleted=False)",
        trigger: "Authorized User",
        preconditions: "Clears deleted_at; restores project to active portfolio.",
      },
      {
        currentState: "Any",
        action: "hard_delete",
        targetState: "Deleted",
        trigger: "Authorized User",
        preconditions: "Cascading removal of project and dependent FK records.",
      },
    ],
  },
  {
    id: "gateway-deliverables",
    title: "Gateway Stage & Deliverable FSM",
    scope: "gateway_stages.status & gateway_deliverables.status",
    statesSummary: [
      "Stage: pending",
      "scheduled / in_progress / on_hold",
      "completed / failed",
      "Deliverable: not_submitted",
      "submitted_for_review / under_review",
      "cleared / conditionally_ok / rejected",
    ],
    transitions: [
      {
        currentState: "pending",
        action: "schedule / start",
        targetState: "scheduled / in_progress",
        trigger: "Project / Quality Lead",
        preconditions: "Stage exists or auto-created for kickoff, design, gen1, gen2, sop, or custom gate.",
      },
      {
        currentState: "in_progress / on_hold",
        action: "complete",
        targetState: "completed",
        trigger: "Approver / API",
        preconditions: "Sets actual_date = utcnow() if unset; emits APPROVAL_GRANTED activity event.",
      },
      {
        currentState: "Deliverable: not_submitted",
        action: "submit",
        targetState: "submitted_for_review / under_review",
        trigger: "CFT Member / Upload",
        preconditions: "Evidence document uploaded or linked; triggers recalculate_stage_metrics().",
      },
      {
        currentState: "Deliverable: under_review",
        action: "review",
        targetState: "cleared / conditionally_ok / rejected",
        trigger: "Quality / Gate Reviewer",
        preconditions: "Updates g_count, y_count, r_count, and maturity_pct on parent GatewayStage.",
      },
    ],
  },
  {
    id: "issue-escalation",
    title: "Issue Lifecycle & Automated Escalation FSM",
    scope: "issues.status & issue_escalations",
    statesSummary: ["Open", "In Progress", "Level 1 (PM >= 1d)", "Level 2 (Dept Head >= 3d)", "Level 3 (VP / Admin >= 5d)", "Closed"],
    transitions: [
      {
        currentState: "(New)",
        action: "create",
        targetState: "Open (or Pending for manual MOM)",
        trigger: "User / MOM Sync",
        preconditions:
          "No duplicate (title, owner, due_date, project_id); High priority requires due_date (unless bypass_governance=True).",
      },
      {
        currentState: "Open",
        action: "progress",
        targetState: "In Progress",
        trigger: "Assignee / PM",
        preconditions: "Logged in issue_audit_logs; invalidates dashboard_cache.",
      },
      {
        currentState: "Open / In Progress",
        action: "escalate (Overdue High)",
        targetState: "Level 1 -> Level 2 -> Level 3",
        trigger: "Escalation Engine",
        preconditions:
          "days_overdue >= 1 (Project Manager), >= 3 (Department Head), >= 5 (VP / Admin Review Queue).",
      },
      {
        currentState: "Open / In Progress",
        action: "close / soft_delete",
        targetState: "Closed",
        trigger: "Owner / PM / Admin",
        preconditions: "Non-empty owner required; stamps resolved_at = utcnow(); logs ISSUE_RESOLVED.",
      },
      {
        currentState: "Closed",
        action: "reopen",
        targetState: "Open / In Progress",
        trigger: "PM / Admin",
        preconditions: "Clears resolved_at = None; re-enters active urgency ranking.",
      },
    ],
  },
  {
    id: "ppap-8d",
    title: "PPAP Stage & Customer 8D Complaint FSM",
    scope: "ppap_stage.status & customer_complaint.eight_d_status",
    statesSummary: [
      "PPAP: not_started",
      "PPAP: submitted",
      "PPAP: approved / rejected",
      "8D: open",
      "8D: in_progress",
      "8D: closed",
    ],
    transitions: [
      {
        currentState: "PPAP: not_started",
        action: "submit",
        targetState: "submitted",
        trigger: "Quality Engineer",
        preconditions: "1 <= level <= 4; records submission_date and submitted_by.",
      },
      {
        currentState: "PPAP: submitted",
        action: "review",
        targetState: "approved / rejected",
        trigger: "Quality Approver",
        preconditions:
          "Records approval_date/approved_by or rejection_reason; updates project overall_status.",
      },
      {
        currentState: "8D: open",
        action: "investigate",
        targetState: "in_progress",
        trigger: "Quality / Customer Lead",
        preconditions: "Complaint scored via rule_based_v1 sentiment engine; 8D JSON report initialized.",
      },
      {
        currentState: "8D: in_progress",
        action: "resolve",
        targetState: "closed",
        trigger: "Quality / Customer Lead",
        preconditions:
          "resolution_date recorded; included in 8D closure_rate and avg_resolution_days metrics.",
      },
    ],
  },
];

export const KEY_TECHNICAL_FEATURES: KeyTechnicalFeature[] = [
  {
    number: "01",
    title: "Dual-Sided Working-Day Critical Path Method (CPM) Engine",
    summary:
      "Executes identical topological sorting, dependency lag propagation, float computation, and parent WBS rollups on both the React client and FastAPI server.",
    highlights: [
      "Instant drag-and-edit schedule feedback in cpmEngine.js paired with authoritative persistence in project_milestone_service.",
      "Supports FS, SS, FF, and SF dependencies with positive/negative lag days over custom working-day calendars and holidays.",
      "Kahn's topological cycle detection strips invalid phase-container links automatically and snapshots Baseline_V1 targets.",
    ],
  },
  {
    number: "02",
    title: "Universal 10-Step Excel/CSV Ingestion & Dynamic SQL Provisioning",
    summary:
      "Transforms multi-row, merged-header spreadsheets into validated JSONB tracker modules and live queryable PostgreSQL tables.",
    highlights: [
      "In-memory IngestionEngine strips empty rows/columns, detects multi-row headers, expands openpyxl merged headers, and selectively forward-fills merged categorical cells.",
      "Infers scalar types (integer, float, date, boolean, string) and creates isolated dynamic dataset tables with 256-entry LRU caching.",
      "Paired with the 5,044-line FileContentViewer spreadsheet studio supporting inline editing, conditional formatting, freeze panes, and XLSX/PDF export.",
    ],
  },
  {
    number: "03",
    title: "End-to-End Audio-to-Action Meeting & MOM Pipeline",
    summary:
      "Connects OAuth calendar conferencing with Whisper transcription, multi-format parsers, GPT-4o-mini extraction, and transactional Issue syncing.",
    highlights: [
      "Integrates per-user Google Meet, Zoom, and Zoho OAuth links plus static URLs with RFC 5545 .ics calendar invitations.",
      "Accepts Whisper audio uploads, live Web Speech API dialogue, and .txt/.json/.docx transcripts guarded by substance-aware filler filtering.",
      "Performs differential upserts, stale-item pruning, bidirectional inline editing, and live MOM_SAVED/ISSUE_SYNCED WebSocket broadcasts.",
    ],
  },
  {
    number: "04",
    title: "5-Layer Security, RBAC & Field-Level Data Protection",
    summary:
      "Protects industrial program data across password hashing, live token-to-DB verification, rate limits, isolation scopes, and redacted auditing.",
    highlights: [
      "Argon2/Bcrypt hashing combined with HS256 JWT tokens validated against current Employee and Role permissions on every request.",
      "slowapi rate throttling plus 15-minute brute-force and 3-attempt OTP lockouts with security alert emails.",
      "Project, department, and row-level isolation enforced alongside server-side JSONB field masking (filter_employee_fields) and password-redacted audit_logs.",
    ],
  },
  {
    number: "05",
    title: "Automotive Stage-Gate & Quality Engineering Discipline",
    summary:
      "Embeds production-part validation rigor directly into daily project governance from Kickoff through SOP.",
    highlights: [
      "5-stage gateway reviews with deliverable checklists and real-time maturity percentage calculation.",
      "DV/PV validation checklists, 4-level PPAP review gates, and lab/physical test tracking.",
      "Manufacturing line FPY, DPPM, REJECT_RATE, and REWORK_RATE heatmaps paired with 80/20 defect Pareto clustering and 8D complaint workflows.",
    ],
  },
  {
    number: "06",
    title: "Procurement Risk Modeling & Budget Governance",
    summary:
      "Connects department Capex/Revenue line costing with commodity volatility forecasting and formal financial approvals.",
    highlights: [
      "Immutable BudgetSummary snapshots with 90%-utilization alerts and department-isolated CAPEX/REVENUE tracking.",
      "Material category normalization across steel, aluminum, copper, plastic, panels, semiconductors, and lithium.",
      "8 multi-factor procurement risk indices, Holt-Winters 30/60/90-day commodity smoothing, and risk-adjusted contingency proposals.",
    ],
  },
  {
    number: "07",
    title: "4-Tier Hybrid Export & Executive Board Pack Generation",
    summary:
      "Scales data exports smoothly from instant browser serialization to Web Workers, backend streaming, and multi-slide board decks.",
    highlights: [
      "Direct client SheetJS/jsPDF (<500 rows) with CSV formula-injection neutralization (^[=+\\-@]), Web Worker serialization (500–2,000 rows), and streaming/async ExportJob tracking (>2,000 rows).",
      "Live React-PDF document previews and vector jsPDF reports paired with PptxGenJS decks capturing live ECharts canvases and DOM snapshots.",
    ],
  },
  {
    number: "08",
    title: "Real-Time WebSocket Mesh & Resilient App Lifecycle",
    summary:
      "Maintains synchronized live program visibility across concurrent users and resilient recovery during server restarts.",
    highlights: [
      "Room-scoped MOM capture sockets and authenticated global status channels pushing NEW_ACTIVITY, MOM_SAVED, and ISSUE_SYNCED events.",
      "Visibility-aware health polling (30s online / 10s offline) transitioning gracefully to ServerOfflineView after 3 failures and recovering automatically.",
    ],
  },
];

export const MATHEMATICAL_FORMULAS: FormulaSpec[] = [
  {
    id: "cpm",
    number: "01",
    title: "Critical Path Method (CPM) Forward Pass, Backward Pass & Float",
    context:
      "For each task with working-day duration D (D = 0 for Milestone, else working days between start_date and end_date), forward and backward passes compute Early Start (ES), Early Finish (EF), Late Start (LS), and Late Finish (LF) across FS, SS, FF, and SF dependencies with lag L:",
    equations: [
      {
        label: "Forward Pass ES",
        expression:
          "ES = max_pred { FS: addWork(EF_pred, 1 + L) | SS: addWork(ES_pred, L) | FF: addWork(addWork(EF_pred, L), -(D - 1)) | SF: addWork(addWork(ES_pred, L), -(D - 1)) }",
      },
      {
        label: "Early Finish & Float",
        expression: "EF = addWork(ES, max(0, D - 1))   |   Total Float = max(0, workDays(EF, LF) - 1)",
      },
    ],
    notes: "Tasks with Total Float <= 0 are flagged is_critical = True.",
  },
  {
    id: "wbs-rollup",
    number: "02",
    title: "Duration-Weighted Parent WBS & Leaf Resource Progress Rollup",
    context:
      "Leaf completion blends assigned resource weights w_i and individual progress p_i, while parent summary nodes aggregate child completion weighted by calendar duration d_c = max(1, (end_c - start_c).days + 1):",
    equations: [
      {
        label: "Leaf Resource Completion",
        expression: "P_leaf = ( sum_i(w_i * p_i) ) / ( sum_i(w_i) )",
      },
      {
        label: "Parent WBS Rollup",
        expression: "P_parent = round( ( sum_c(P_c * d_c) ) / ( sum_c(d_c) ), 1 )",
      },
    ],
    notes: "Propagates bottom-up across parent summary phases up to the parent Project completion status.",
  },
  {
    id: "gateway-quality",
    number: "03",
    title: "Stage-Gate Deliverable Maturity & Quality Line Metrics",
    context:
      "Persisted stage maturity weights cleared (G) and conditionally OK (Y) deliverables, while manufacturing line reject rate scales rejects against total units:",
    equations: [
      {
        label: "Persisted Stage Maturity",
        expression: "Maturity_% = round( ((G + 0.5 * Y) / N_deliverables) * 100 )",
      },
      {
        label: "Line Reject Rate",
        expression: "Reject Rate_% = (Reject Count / Total Units) * 100",
      },
    ],
    notes:
      "Note: The Gateway project read serializer dynamically recomputes maturity_pct as round((G / N_deliverables) * 100) when deliverables exist.",
  },
  {
    id: "budget-procurement",
    number: "04",
    title: "Budget Costing, Utilization & Risk-Adjusted Procurement Proposal",
    context:
      "Department line items compute estimated and remaining balances, while the procurement proposal engine sums weighted risk adjustments onto base_budget (B):",
    equations: [
      {
        label: "Line Item Costing",
        expression: "Estimation = Count * Per Unit   |   Balance = Estimation - Utilized",
      },
      {
        label: "Risk-Adjusted Proposal",
        expression:
          "Suggested Budget = B + B * (0.04*(R_esc/100) + 0.03*(R_sup/100) + 0.025*(R_log/100) + 0.02*(R_fx/100) + 0.015*(R_ovr/100) + (R_inf/100)*(r_inf/100) + (V/100)*max(0, f_v - 1) + (c_cont/100) + Delta_spec)",
      },
    ],
    notes:
      "Specialty adjustment Delta_spec adds 0.05 * R_semi / 100 for semiconductors and 0.06 * R_lithium / 100 for lithium; the project budget proposal endpoint applies Delta = round(B_overall * 0.05927, 2).",
  },
  {
    id: "issue-urgency",
    number: "05",
    title: "Issue Urgency Score & Priority Weights",
    context:
      "Open issues are prioritized by base priority weight (W_High = 100, W_Medium = 50, W_Low = 10), overdue days d_overdue = max(0, (today - due_date).days), and severity score S in [0, 100]:",
    equations: [
      {
        label: "Urgency Score",
        expression: "Urgency Score = 0 (if status = Closed), else W_priority + (d_overdue * 10) + S",
      },
    ],
    notes: "Ranks overdue and nearest-due critical items at the top of the operational triage queue.",
  },
  {
    id: "composite-risk",
    number: "06",
    title: "Composite Project Health & Risk Score",
    context:
      "Overall project health combines weighted risk sub-scores for schedule delay (R_delay), budget utilization (R_budget), quality KPI failures (R_quality), and supply chain (R_supply = 30.0):",
    equations: [
      {
        label: "Composite Health Score",
        expression: "Health Score = clamp(100 - (0.30*R_delay + 0.25*R_budget + 0.25*R_quality + 0.20*R_supply), 0, 100)",
      },
    ],
    notes: "Risk tiers: < 40 critical, < 55 high, < 70 medium, >= 70 low.",
  },
  {
    id: "forecast-sentiment",
    number: "07",
    title: "Commodity Trend-Seasonality Forecast & Customer Sentiment Polarity",
    context:
      "When fewer than 15 historical price points exist for Holt-Winters smoothing, commodity forecasts project horizon h in {30, 60, 90} days from current price P_0 clamped to [0.7*P_0, 1.5*P_0]; customer complaint sentiment computes normalized keyword polarity:",
    equations: [
      {
        label: "Trend-Seasonality Projection",
        expression: "P_h = clamp(P_0 * (1 + g*h + s*sin(h / 15.0)), 0.7*P_0, 1.5*P_0)",
      },
      {
        label: "Sentiment Polarity",
        expression: "Sentiment = (N_pos - N_neg) / (N_pos + N_neg)",
      },
    ],
    notes: "Produces 7–365 day daily sentiment trend series (improving, declining, stable) alongside commodity risk ranges.",
  },
];

export const BUSINESS_BENEFITS: BusinessBenefit[] = [
  {
    number: "01",
    title: "Single Source of Program Truth",
    description:
      "Replaces disconnected Excel trackers, static slide decks, and scattered email threads with one unified command workspace connecting schedules, budgets, quality gates, BOMs, and issues.",
  },
  {
    number: "02",
    title: "Proactive Schedule & Financial Risk Prevention",
    description:
      "Automatic Critical Path propagation, 90%-utilization budget alerts, procurement volatility buffers, and composite AI health scoring surface bottlenecks weeks before assembly lines stall or budgets overrun.",
  },
  {
    number: "03",
    title: "Zero-Friction Meeting Accountability",
    description:
      "Turns spoken or uploaded review meetings directly into verified, owner-assigned Issue action items with 3-tier automated overdue escalations (Project Manager -> Department Head -> VP / Admin).",
  },
  {
    number: "04",
    title: "Preserved Engineering Spreadsheet Workflows",
    description:
      "Teams continue using familiar .xlsx/.csv templates and an embedded spreadsheet studio while the IngestionEngine cleans, validates, and synchronizes updates across enterprise dashboards automatically.",
  },
  {
    number: "05",
    title: "Audit-Ready Governance & Quality Rigor",
    description:
      "Enforces 5-gate stage sign-offs, 4-level PPAP approvals, 8D customer complaint closure tracking, field-level RBAC security, and an append-only audit_logs trail across all program mutations.",
  },
  {
    number: "06",
    title: "Instant Executive & Board Reporting",
    description:
      "Eliminates days of manual status-deck compilation with 30-second real-time analytics polling, weekly project digests, and one-click PDF and PowerPoint (.pptx) exports.",
  },
];
