# CALDIM Phase 1 — AI Demonstrations Architecture Audit
## Comprehensive Inventory, Dependency Analysis & Architecture Roadmap for `/ai-demos`

**Workspace:** `C:\Users\USER\Caldim-website`  
**Document Status:** Architectural Audit & Planning Deliverable (Read-Only Audit — Zero Application Source Code Modified)  
**Objective:** Provide an exhaustive technical audit of all 10 existing interactive AI simulator components, map their dependencies and rendering behaviors, design a scalable, accessible, and zero-duplication architecture for the dedicated `/ai-demos` route, resolve the transitional single-source-of-truth metadata strategy, and define a safe, risk-gated implementation sequence.

---

## 1. Inventory of All 10 Interactive AI Simulators

Every simulator component currently resides in `components/sections/` as an isolated, client-side React component. The table below details the exact inventory, technical contracts, telemetry characteristics, and business domain mapping for each simulator:

| # | Simulator Component | Component File Path | Matching Product in `data/products.json` | Business Domain & Subtitle | Simulated Workflow & Test Case | Stages / Steps Count | Interactive State & Handlers | External APIs / Props / Dependencies |
| :-: | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **01** | `ProcurementSimulator` | [components/sections/ProcurementSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/ProcurementSimulator.tsx) | `calbuy` (**CALBUY**) | AI-Native Procurement Pipeline (`PROCUREMENT AGENT`) | **Multi-Project Drawing Intake:** Steel Roller Assembly (`SR-402-A.pdf`), Hydraulic Piston Block (`HP-901-B.pdf`), Structural Truss Frame (`ST-110-C.pdf`). | **5 Stages** (0–4): Upload Drawing → BOM Parse → Sourcing Mode → Live Bids → PO Released. | `projects` state (3 projects), `selectedId` tab switcher, `loading` timer, `handleNextStage(forcedMode)` with Automatic vs Manual RFQ toggle, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None (self-contained mock timer).<br>**Icons:** `lucide-react`. |
| **02** | `MiscSimulator` | [components/sections/MiscSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/MiscSimulator.tsx) | `calmisc` (**CALMISC**) | Structural Steel Estimation (`ESTIMATION AGENT`) | **Drawing-to-BOM Estimation:** Apex Monumental Staircase (`Apex_Stair_Details_A4.pdf`). | **8 Log Stages** (0–7): PDF Ingest → Line Parse → BOM (A36 steel, 18.5 tons) → Labor ($85/hr) → HDG/Scrap (4.5%) → Margin (22%) → Freight → Bid Released. | `projects` state, `currentLogIndex`, `loading` simulation, step advancement, complete project reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **03** | `CaltimsSimulator` | [components/sections/CaltimsSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/CaltimsSimulator.tsx) | `caltims` (**CalTIMS**) | HR & Payroll Engine (`PAYROLL & HR AGENT`) | **Biometric Timesheet & Compliance:** David Miller (Senior Machinist, Shift B, 48 punch records). | **7 Stages** (0–6): Biometric Sync → Shift Reconciliation → Overtime/Leave → Statutory Checks → Payroll Calc (₹48,200) → Sign-off → Payout & Payslip. | `projects` state, `currentStage`, `status` ("Approved"/"Rejected"), `loading` simulation, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **04** | `RecruitmentSimulator` | [components/sections/RecruitmentSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/RecruitmentSimulator.tsx) | `calrims` (**CALRIMS**) | Recruitment Intelligence (`RECRUITMENT AGENT`) | **Multi-Candidate Resume Screening:** Rahul Sharma (94%), Priya Nair (91%), Aditya Patel (88%). | **4 Stages** (0–3): Ingest & Parse → Skill Scoring → Automated Voice Interview → Offer & Recruiter Sync. | `candidates` state (3 candidates), `selectedId` tab switcher, `currentStage`, candidate evaluation logs, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **05** | `CaltrackSimulator` | [components/sections/CaltrackSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/CaltrackSimulator.tsx) | `caltrack` (**CALTRACK**) | Field Service Management (`ASSET & LOGISTICS AGENT`) | **GPS Telemetry & Ticket Dispatch:** HVAC Repair - 402 West Ave (Technician: Alex Mercer). | **6 Stages** (0–5): Ticket Intake → En Route (12km, 45km/h, ETA 24m) → On-Site Safety Checklist → Diagnostic Scan → Digital Signature → Invoice & Closure. | `projects` state, `currentStage`, `status` ("Pending"/"Approved"), live telemetry log stream, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **06** | `CalemsSimulator` | [components/sections/CalemsSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/CalemsSimulator.tsx) | `calems` (**CALEMS**) | HR & Employee Management (`EMPLOYEE AGENT`) | **New Hire Onboarding Pipeline:** Marcus Vance (Senior DevOps Engineer). | **6 Stages** (0–5): Offer Acceptance → Statutory Doc Verification → Hardware/Account Provisioning → Policy Sign-off → Team Intro → Onboarding Complete. | `projects` state, `currentStage`, `status` ("Pending"/"Approved"/"Rejected"), verification logs, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **07** | `ProjectManagementSimulator` | [components/sections/ProjectManagementSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/ProjectManagementSimulator.tsx) | `project-management` (**Project Management**) | Engineering Project Management (`ENGINEERING AGENT`) | **Commercial Fabrication Tracking:** Structural Steel Package (Client: Apex Commercial Tower). | **7 Log Stages** (0–6): Convert Bid #402 → PO Phases & Resources → Shop Drawings & RFI → Phase 1 Fabrication (140 hrs) → NDT Inspection → Shipping & Billing → Final Retention Release. | `projects` state, `currentLogIndex`, `loading`, milestone advancement, COR reconciliation logs, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **08** | `AiBeautySimulator` | [components/sections/AiBeautySimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/AiBeautySimulator.tsx) | `ai-beauty` (**AI Beauty Consultant**) | Salon & Spa Management (`SALON AGENT`) | **Biometric Client Intake & Prescription:** Jessica Chen. | **6 Stages** (0–5): Upload Photo → Structural & Tone Analysis → Recipe Recommendation → Schedule Slot (3:00 PM) → Checkout & Prescription → Automated Follow-up. | `projects` state, `currentStage`, `status` ("Pending"/"Approved"), facial parsing telemetry logs, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **09** | `WarehouseManagementSimulator` | [components/sections/WarehouseManagementSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/WarehouseManagementSimulator.tsx) | `warehouse-management` (**Warehouse Management**) *(Note: `warehouse` in `AiAgents.tsx`)* | Warehouse Execution & Logistics (`LOGISTICS AGENT`) | **Cycle Count & Packing to Dispatch:** Carlos Mendez (Warehouse Operator). | **6 Stages** (0–5): Pick List & Barcode → Sector 4 Bin Audit (12 missing units flagged) → Weight/Dim Audit → Export Crating & RFID → Loading Bay Manifest → Carrier Sign-off. | `projects` state, `currentStage`, `status`, inventory discrepancy resolution logs, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |
| **10** | `AssetManagementSimulator` | [components/sections/AssetManagementSimulator.tsx](file:///C:/Users/USER/Caldim-website/components/sections/AssetManagementSimulator.tsx) | `asset-management` (**Asset Management**) *(Note: `asset` in `AiAgents.tsx`)* | Engineering Workflow Automation (`INFRASTRUCTURE AGENT`) | **Asset Request Lifecycle:** Sarah Jenkins (Lead Engineer - MacBook Pro M3 Max). | **6 Stages** (0–5): Draft Request → Manager Review → IT Security Audit → Finance Allocation → Provisioning & Serial Tagging → Handover & Employee Sign-off. | `projects` state, `currentStage`, `status` ("Pending"/"Approved"/"Rejected"), serial tagging audit trail, reset. | **Props:** `None (React.FC)`.<br>**APIs:** None.<br>**Icons:** `lucide-react`. |

---

## 2. Dependency & Coupling Investigation

A repository-wide code audit across all files in `app/`, `components/`, `data/`, and `lib/` revealed the following critical findings regarding coupling, imports, and component reusability:

### 2.1 Import & Usage Audit
- **Exclusivity:** All 10 simulator components are currently imported and rendered in **exactly one file**: [components/sections/AiAgents.tsx](file:///C:/Users/USER/Caldim-website/components/sections/AiAgents.tsx#L13-L22).
- **Zero Usage in Other Routes:** None of the 10 simulators are imported or referenced in `app/page.tsx`, `HeroOrchestrator.tsx`, `app/products/*`, `Navbar.tsx`, `Footer.tsx`, or `WolfNavButton.tsx`.

### 2.2 Coupling Assessment
- **Homepage State & Layout Coupling:** **NONE.** None of the 10 simulator components read from or write to homepage-specific state, URL query parameters, window scroll, or parent DOM context.
- **HeroOrchestrator & AiAgents Coupling:** **NONE.** The simulator components do not import or reference `HeroOrchestrator` or `AiAgents`. The dialogue arrays in `AiAgents.tsx` are defined externally to the simulator components.
- **Shared Animation Utilities Coupling:** **NONE.** None of the 10 simulator components import `framer-motion` or shared motion tokens from `components/animations/Animations.tsx`. They rely purely on React's standard `useState` and Tailwind CSS transition classes (`transition-all duration-300`, `animate-spin`).
- **WolfNavButton Coupling:** **NONE.** The simulator internals contain no fixed-position elements or corner buttons that collide with `WolfNavButton`.
- **Global CSS & Providers:** Each simulator uses standard Tailwind utility classes (`bg-white`, `border-slate-200`, `rounded-2xl`, `shadow-md`, `font-mono`). They render identically within any standard Next.js page container.
- **Network / API Coupling:** **ZERO.** None of the simulators call `fetch()`, connect to backend APIs, read cookies, or access `localStorage` / `sessionStorage`. They are 100% deterministic, client-side interactive state machines.

### 2.3 Component Reusability Verdict
> **Architectural Verdict: 100% Reusable.**  
> The 10 simulator components are completely decoupled, self-contained leaf components. They can be rendered inside a modal dialog, embedded inside a tabbed studio, or hosted on a standalone route (`/ai-demos`) with **zero changes to their internal code**.

---

## 3. Critical Discovery: Slug Normalization Between `AiAgents` and `data/products.json`

During the audit, a critical naming mismatch was uncovered between the agent IDs defined in `AiAgents.tsx` and the canonical product IDs defined in `data/products.json`:

| Feature / Platform | ID in `AiAgents.tsx` | ID in `data/products.json` | Canonical Route Path |
| :--- | :---: | :---: | :--- |
| **Warehouse Management** | `warehouse` | `warehouse-management` | `/products/warehouse-management` |
| **Asset Management** | `asset` | `asset-management` | `/products/asset-management` |
| **Project Management** | `project-management` | `project-management` | `/products/project-management` |
| **CALBUY** | `calbuy` | `calbuy` | `/products/calbuy` |
| **CALMISC** | `calmisc` | `calmisc` | `/products/calmisc` |
| **CalTIMS** | `caltims` | `caltims` | `/products/caltims` |
| **CALRIMS** | `calrims` | `calrims` | `/products/calrims` |
| **CALTRACK** | `caltrack` | `caltrack` | `/products/caltrack` |
| **CALEMS** | `calems` | `calems` | `/products/calems` |
| **AI Beauty** | `ai-beauty` | `ai-beauty` | `/products/ai-beauty` |

> [!IMPORTANT]
> If a shared simulator registry used `warehouse` or `asset` as the route target for product deep links (e.g. `<Link href={`/products/${id}`}>`), those links would throw a Next.js `404 Not Found`.  
> **Resolution:** The shared registry (`components/demos/simulatorRegistry.ts`) must explicitly decouple `agentId` (e.g. `"warehouse"`) from `productSlug` (e.g. `"warehouse-management"`).

---

## 4. Proposed `/ai-demos` Route Architecture

### 4.1 Page Layout & Visual Styling
The dedicated `/ai-demos` route will be implemented at `app/ai-demos/page.tsx` adhering to CALDIM's **Premium Gradient Minimal** design system:
- **Hero / Header Band (`#F8FAFC`):**
  - Eyebrow: `CALDIM Interactive Simulation Suite` (IBM Plex Mono, secondary gradient accent).
  - Heading: `Live Applied AI Process Simulators` (Manrope, deep text `#172554` with primary gradient clip).
  - Subtitle: `Explore and execute real-world enterprise workflow automations across procurement, structural steel estimation, workforce compliance, logistics, and engineering project management.`
  - Filter Bar: Category filter pills allowing visitors to slice by domain (`All (10)`, `Engineering & Estimation (2)`, `Procurement & Logistics (3)`, `HR & Workforce (3)`, `Specialized Operations (2)`).
- **Demonstrations Explorer Grid (`#FFFFFF` to `#F8FAFC`):**
  - Responsive 2-column editorial card matrix on desktop (`lg:grid-cols-2`), tablet (`md:grid-cols-2`), and mobile (`grid-cols-1`).
  - Each card provides:
    1. Code (`01`–`10`) and domain category badge.
    2. Simulator title and agent role subtitle.
    3. Workflow scenario summary and real-world parameters.
    4. Expandable sample dialogue transcript preview.
    5. Action Pair: Primary `"Launch Interactive Simulator"` (gradient button) + Secondary `"View Product Specs →"` (`/products/[productSlug]`).
- **Closing Consultation Band & Footer:**
  - Standard shared `<CTASection />` and `<Footer />`, maintaining cohesive site-wide closing architecture.

### 4.2 Shared Architecture & Transitional Data Lifecycle Strategy
To resolve the scope issue and ensure the homepage (`AiAgents.tsx`) is completely untouched during initial `/ai-demos` creation and testing:

#### The Two-Stage Data & Registry Strategy:
1. **Stage 1 (Initial Route Creation & Testing — Zero Homepage Edits):**
   - Create `components/demos/simulatorRegistry.ts` as the central registry module for the new route.
   - It imports the 10 existing `*Simulator` components directly from `@/components/sections/*Simulator` (reusing code with zero duplication).
   - It holds the authoritative metadata array (`SIMULATOR_REGISTRY` / `SIMULATOR_LIST`) using the **exact verbatim dialogue transcripts** currently in `AiAgents.tsx` and the normalized, 404-safe product slugs.
   - `app/ai-demos/page.tsx` and `components/demos/AiDemosExplorer.tsx` import exclusively from `simulatorRegistry.ts`.
   - **`components/sections/AiAgents.tsx` remains 100% UNTOUCHED.** It continues to run on the homepage with its current local array and local modal. There is zero risk of homepage regression while building and validating `/ai-demos`.
2. **Stage 2 (Subsequent Master Phase — Homepage Curation & Harmonization):**
   - **Trigger:** Only executed AFTER all 10 simulators have passed complete interactive, responsive, and accessibility QA on `/ai-demos` and the owner has explicitly signed off.
   - `AiAgents.tsx` is refactored to import from `simulatorRegistry.ts` using `HOMEPAGE_FLAGSHIP_IDS = ["calbuy", "calmisc", "caltims", "calrims"]`.
   - This retires the local array in `AiAgents.tsx`, establishes `simulatorRegistry.ts` as the sole repository-wide source of truth, and reduces the homepage from 10 simulators to 4 flagships cleanly and safely.

#### Reusable Shared Modal (`components/demos/SimulatorModal.tsx`):
- Encapsulates the accessible WAI-ARIA modal dialog logic:
  - `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
  - WAI-ARIA keyboard focus trap (`Tab` / `Shift+Tab` containment).
  - `Escape` key dismissal.
  - Focus restoration to the invoking trigger button upon close.
  - Body scroll lock preventing background jitter.
  - Responsive viewport containment (`max-h-[85vh]` on desktop, bottom-sheet style on mobile).

### 4.3 Deep-Linking & Direct Access Support
- `app/ai-demos/page.tsx` wrapped in `<Suspense>` to cleanly handle query parameter deep-linking:
  - Visiting `/ai-demos?demo=calbuy` or `/ai-demos?demo=calmisc` automatically focuses the corresponding card and opens its simulator sandbox.
  - Allows direct deep-linking from homepage preview cards (`/ai-demos?demo=calbuy`) without complex cross-page state synchronization.

---

## 5. Navbar Integration Specification (Future Implementation)

The dedicated demonstrations hub requires a permanent, accessible top-level entry point in the main navigation.

### Required Future Navbar Entry:
- **Label:** `AI Demos`
- **Route:** `/ai-demos`
- **Positioning:** Placed logically after `Industries` and before `About`:
  `Home | Products ▾ | Services ▾ | Industries | AI Demos | About | Contact | [ Book Consultation ]`
- **Station Index Adjustment in `Navbar.tsx`:**
  - `Navbar.tsx` currently uses a 6-station scroll-spy array: `["about", "services", "products", "industries"]` and computes `activeIndex` (0–5).
  - During future Navbar implementation (Phase 3 of the master roadmap), the `navItems` array will be expanded to 8 items, updating `getActiveIndex()` to recognize `/ai-demos` as an active top-level station with a primary gradient indicator.
- **Rule:** **Navbar source code is NOT modified in this phase.**

---

## 6. Phased Implementation Sequence & Exact File Scope

To guarantee complete safety, implementation is divided into distinct, isolated phases:

### Phase 1-A: Dedicated `/ai-demos` Route Creation (Zero Homepage Impact)
- **Objective:** Build the new route and components without touching any existing application file.
- **Exact Files to Create (New Files Only):**
  1. `components/demos/simulatorRegistry.ts` — Central simulator registry, metadata, verbatim dialogue transcripts, component dictionary, and product slug mapping. Reuses existing simulator components directly.
  2. `components/demos/SimulatorModal.tsx` — Reusable, accessible WAI-ARIA simulator modal dialog with focus trap and scroll lock.
  3. `components/demos/AiDemosExplorer.tsx` — Client-side demonstrations explorer with category filter pills, card grid, dialogue preview drawers, and modal state.
  4. `app/ai-demos/page.tsx` — App router page component with metadata, `<Navbar />`, `<main>`, `<AiDemosExplorer />`, `<CTASection />`, `<Footer />`, `<WolfNavButton />`.
- **Existing Files to Modify:** **ZERO.**
- **Files That Must Remain Strictly Untouched:**
  - `components/sections/AiAgents.tsx` (remains completely untouched).
  - All 10 existing simulator files (`ProcurementSimulator.tsx`, `MiscSimulator.tsx`, `CaltimsSimulator.tsx`, etc.).
  - `app/page.tsx`, `HeroOrchestrator.tsx`, `TransformationCanvas.tsx`.
  - `Navbar.tsx`, `Footer.tsx`, `WolfNavButton.tsx`.
  - `app/products/*` and `data/products.json`.
- **Preconditions:** Owner approval of this architecture audit.
- **Verification:** `npx tsc --noEmit`, `npm run build`, and `/ai-demos` rendering at `http://localhost:3000/ai-demos`.
- **Approval Gate:** **STOP. Owner review of `/ai-demos` layout.**

### Phase 1-B: Multi-Viewport Functional & Regression QA on `/ai-demos`
- **Objective:** Exhaustively test all 10 simulators on `/ai-demos`.
- **Exact Files to Modify:** **ZERO** (read-only verification; isolated bugfixes to `components/demos/*` allowed only if modal mechanics fail).
- **Verification Battery:** Execute functional test sequences for all 10 simulators across 8 viewports (`1920px` down to `360px`), testing stage progression, resets, dialogue previews, keyboard focus trap, `Escape` key, and reduced-motion states.
- **Approval Gate:** **MANDATORY HARD PRECONDITION GATE.** All 10 simulators must pass 100% on `/ai-demos` before any homepage reduction or refactoring is authorized.

### Phase 2 (Master Phase 4): Homepage AI Agents Curation & Registry Harmonization
- **Objective:** Reduce homepage `AiAgents.tsx` from 10 simulators to 4 flagships and harmonize the registry as the single source of truth.
- **Preconditions:** Phase 1-B passed with 10/10 simulators verified on `/ai-demos` and explicit owner approval received.
- **Exact Files to Modify:** `components/sections/AiAgents.tsx` (only).
- **Implementation:**
  - Replace inline `agents` array and redundant component imports in `AiAgents.tsx` with imports from `simulatorRegistry.ts` (`HOMEPAGE_FLAGSHIP_IDS`).
  - Render the 4 curated flagships (`CALBUY`, `CALMISC`, `CalTIMS`, `CALRIMS`) with concise preview cards and direct link to `/ai-demos`.
- **Files That Must Remain Untouched:** All 10 simulator components, `app/page.tsx`, `data/products.json`.
- **Verification:** Verify homepage renders exact 4 flagships cleanly; verify `/ai-demos` link works; verify zero broken simulator experiences.
- **Approval Gate:** **STOP. Owner review of curated homepage AI Agents section.**

---

## 7. Comprehensive Regression & Functional Test Plan

Before the homepage AI Agents section is reduced from 10 simulators to 4 flagships, all 10 simulators must pass an exhaustive verification battery on `/ai-demos`:

### 7.1 Per-Simulator Functional Verification Battery

| Simulator ID | Component Under Test | Required Test Sequence & Assertion Criteria |
| :--- | :--- | :--- |
| `calbuy` | `ProcurementSimulator` | 1. Switch between all 3 projects (`Steel Roller Assembly`, `Hydraulic Piston`, `Structural Truss`).<br>2. Toggle between Automatic and Manual RFQ sourcing mode.<br>3. Step through all 5 stages from drawing intake to PO release.<br>4. Verify live telemetry logs append correctly.<br>5. Confirm Reset button returns stage to 0. |
| `calmisc` | `MiscSimulator` | 1. Ingest `Apex_Stair_Details_A4.pdf`.<br>2. Step through all 8 log stages.<br>3. Verify steel calculation (18.5 tons A36), labor rate ($85/hr), margin (22%), and HDG finish.<br>4. Confirm bid release log and Reset functionality. |
| `caltims` | `CaltimsSimulator` | 1. Step through all 7 payroll stages for David Miller.<br>2. Verify biometric sync, shift hours reconciliation, and leave validation.<br>3. Verify statutory EPF/ESI checks and ₹48,200 payout computation.<br>4. Test Approve and Reject buttons.<br>5. Confirm Reset functionality. |
| `calrims` | `RecruitmentSimulator` | 1. Switch between all 3 candidates (Rahul Sharma, Priya Nair, Aditya Patel).<br>2. Verify candidate scores (94%, 91%, 88%) and skill chips.<br>3. Step through all 4 screening and voice interview stages.<br>4. Confirm candidate offer release and Reset functionality. |
| `caltrack` | `CaltrackSimulator` | 1. Step through all 6 field stages for Alex Mercer.<br>2. Verify GPS coordinates, speed (45km/h), distance (12km), and ETA (24m).<br>3. Verify digital signature capture and invoice generation.<br>4. Confirm Reset functionality. |
| `calems` | `CalemsSimulator` | 1. Step through all 6 onboarding stages for Marcus Vance.<br>2. Verify tax document verification and laptop provisioning logs.<br>3. Test Approve and Reject buttons.<br>4. Confirm Reset functionality. |
| `project-management`| `ProjectManagementSimulator` | 1. Convert Bid Enquiry #402 into active commercial project.<br>2. Step through all 7 phases.<br>3. Verify 140 hours logged, vendor COR reconciliation, and milestone invoice generation.<br>4. Confirm Reset functionality. |
| `ai-beauty` | `AiBeautySimulator` | 1. Ingest client biometric scan for Jessica Chen.<br>2. Step through all 6 stages.<br>3. Verify facial structure analysis and customized recipe recommendation.<br>4. Verify appointment booking at 3:00 PM and checkout.<br>5. Confirm Reset functionality. |
| `warehouse` | `WarehouseManagementSimulator`| 1. Step through all 6 warehouse stages for Carlos Mendez.<br>2. Verify Sector 4 bin audit and 12-unit discrepancy resolution.<br>3. Verify export crating, RFID tagging, and manifest print.<br>4. Confirm Reset functionality. |
| `asset` | `AssetManagementSimulator` | 1. Step through all 6 asset lifecycle stages for Sarah Jenkins.<br>2. Verify engineering review, IT audit, and finance allocation.<br>3. Test serial tagging generation and employee sign-off.<br>4. Test Approve and Reject buttons.<br>5. Confirm Reset functionality. |

### 7.2 Cross-Cutting & Responsive Assertions
- **Modal Mechanics:**
  - Launching opens dialog smoothly within `<AnimatePresence>`.
  - Close button, `Escape` key, and backdrop click cleanly dismiss modal.
  - Focus is trapped within modal while open and restored to trigger button upon close.
  - Body scroll is locked while open.
- **Responsive Viewports Tested (8 Breakpoints):**
  - `1920 × 1080` (Desktop): Centered modal dialog `max-w-5xl`.
  - `1440 × 900` (Standard Laptop): Comfortable viewport height containment (`max-h-[85vh]`).
  - `1024 × 768` (Tablet Landscape): Responsive 2-column card layout.
  - `768 × 1024` (Tablet Portrait): Master-detail stacking.
  - `430 × 932` / `390 × 844` / `360 × 780` (Mobile): Bottom-sheet style modal with fluid vertical scroll, tap targets `>= 44px`, zero horizontal overflow (`scrollWidth <= innerWidth`).
- **Motion Accessibility:**
  - Emulation of `prefers-reduced-motion: reduce` confirms instant modal visibility (`duration: 0`) and zero animation lockouts.

---

## 8. Risk Register & Rollback Strategy

| Identified Risk | Impact | Preventative Architecture | Rollback Procedure |
| :--- | :---: | :--- | :--- |
| **Product Slug 404s** | High | Centralized registry maps `agentId` (`warehouse`, `asset`) explicitly to canonical product slugs (`warehouse-management`, `asset-management`). | Automated link assertions in regression test suite catch any 404 before release. |
| **Premature Homepage Reduction** | Critical | Master roadmap enforces **Phase 1-B Gate**: Homepage `AiAgents.tsx` cannot be touched until `/ai-demos` passes 10/10 simulator tests. | If any simulator fails on `/ai-demos`, homepage remains in its existing state with all 10 simulators accessible. |
| **Modal Focus Trap Lockout** | Medium | Standardized WAI-ARIA modal implementation with explicit `Shift+Tab` boundary checks and `Escape` fallback. | Revert `SimulatorModal.tsx` to basic scroll container. |
| **Mobile Viewport Overflow** | Medium | Strict `max-w-full`, `overflow-x-hidden`, and mobile stepper wrapping classes on all simulator host containers. | Adjust modal outer padding in `SimulatorModal.tsx`. |

---

## 9. Verification & Safe Execution Check

- **Read-Only Inspection Completed:** All 10 simulator components were audited without modifying their source files.
- **Application Files Modified:** **Zero.**
- **Repository Integrity:** Clean working tree confirmed.

**STOPPED. Architecture audit complete. Awaiting owner review and authorization before creating any files for `/ai-demos`.**
