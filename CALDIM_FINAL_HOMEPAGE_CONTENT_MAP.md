# CALDIM — Premium Gradient Minimal Website Redesign
## Final Homepage Content Map & Architecture Specification

**Authoritative Workspace:** `C:\Users\USER\Caldim-website`  
**Document Status:** Final Master Content Map & Architectural Specification (Planning & Documentation Only — Zero Application Source Code Modified)  
**Core Purpose:** Define a distinctive, premium enterprise engineering website combining modern blue-indigo-violet gradient accents, soft light surfaces, crisp typography, and disciplined minimalism. Replaces generic corporate templates and decorative animation bloat while preserving 100% of authentic business capabilities, brand emblems, services, products, and interactive simulations across their proper destinations.

---

## 1. Design Direction & Distinctive Visual Identity

### 1.1 Philosophy: Premium Gradient Minimalism
- **Not a Plain White-and-Navy Template:** Replaces stark, generic monochrome corporate styling with sophisticated modern enterprise depth.
- **Selective, Restrained Gradient Accents:** Gradients are applied with surgical discipline to primary action triggers, key typography clips, active indicators, and delicate borders. Gradients are **never** applied indiscriminately to every card or surface.
- **Light-First Calm Surfaces:** Airy, open backgrounds (`#F8FAFC` and `#EAF0FF`) that provide maximum text contrast, comfortable optical breathing room, and clear visual hierarchy.
- **Industrial Precision:** Clean typography (`Manrope` for authoritative headings, `Inter` for highly legible body copy, and `IBM Plex Mono` for technical labels and engineering codes).

### 1.2 Color System & Token Specification

| Color Role | Hex / Value | Usage & Application Rules |
| :--- | :--- | :--- |
| **Primary Gradient** | `linear-gradient(135deg, #2563EB 0%, #6366F1 50%, #8B5CF6 100%)` | **Signature Accent:** Primary CTA buttons (`Schedule a Demo`, `Book Consultation`), hero title text clip, active nav indicators, and delicate architectural rules. |
| **Secondary Gradient** | `linear-gradient(135deg, #0F766E 0%, #0891B2 100%)` | **Technical Focus:** Specialized engineering code badges, verification status pips, and technical scope tags. |
| **Main Background** | `#F8FAFC` (Slate-50) | Primary canvas background for odd-numbered editorial sections (`About`, `Industries`). |
| **Soft Blue Surface** | `#EAF0FF` (Soft Azure) | Contrast surface for featured technical bands (`AI Demonstrations`, `CTA consultation card`). |
| **Pure White Surface** | `#FFFFFF` | Card containers, input fields, and alternating sections (`Trusted By`, `Our Services`, `Why CALDIM`). |
| **Dark Text (Headings)** | `#172554` (Blue-950) | High-contrast authoritative headings, card titles, and deep footer background. |
| **Supporting Text (Body)** | `#64748B` (Slate-500) | Secondary descriptions, metadata, subtitles, and inactive nav states (WCAG AA compliant). |
| **Subtle Borders** | `#E2E8F0` / `#CBD5E1` | 1px precision hairlines framing cards and section dividers without heavy visual weight. |
| **Focus Rings** | `rgba(99, 102, 241, 0.4)` | Accessible interactive focus rings for keyboard navigation. |

---

## 2. Background & Animation Policy: Elimination of Decorative Bloat

### 2.1 Complete Animation Removal Inventory
All decorative, distracting, and CPU-intensive ambient animations are permanently eliminated:

| Element / Animation Removed | Previous Implementation | Reason for Removal | Refined Replacement |
| :--- | :--- | :--- | :--- |
| **Hero Animated GIF** | `futuristic-data-network-light-trails.gif` | Looping 3MB background GIF consumes memory and distracts from core messaging. | **Existing Static Poster:** `/images/hero/futuristic-data-network-poster.webp` (552 × 309 px). *Note: A separate high-resolution static visual (e.g. 1920×1080) is identified as a future asset requirement. Do not generate or replace assets now.* |
| **Hero Signal Pulse Line** | Animated SVG line (`hero-signal-trace`) | Decorative moving light beam adding no informational value. | Clean static hairline datum rule (`#CBD5E1` with `#6366F1` gradient segment). |
| **3.6s Autoplay Carousel** | `DevelopmentProcess.tsx` (`setInterval`) | Unsolicited auto-advancing slides violate WCAG 2.2.2 and disrupt reading flow. | **Static Scannable 7-Stage Grid:** All 7 stages visible simultaneously without timers or controls. |
| **Transformation Journey Canvas** | 9-step auto-advancing carousel | Heavy duplicate process descriptions and animated SVG transitions. | Omitted from homepage rendering (component safely preserved on disk). |
| **Decorative Floating Shapes** | Ambient glowing orbs / blur blobs | Generic SaaS aesthetic that obscures text contrast. | Replaced with clean, flat surfaces (`#F8FAFC`, `#EAF0FF`) and crisp 1px borders. |
| **Decorative Signal Waves** | `Industries.tsx` SVG wave graphics | Simulated telemetry adding visual noise. | Replaced with authentic sector icon badges and concise operational descriptions. |

### 2.2 Preserved Functional Animations, Shared Utilities & Interactions
- **Shared Motion Utilities Protected:** Shared animation utilities in `components/animations/Animations.tsx` (`CALDIM_EASE`, `MotionProvider`, `FadeUp`, `SectionReveal`, etc.) are **strictly preserved and not deleted**, as multiple inner pages and shared components depend on them.
- **Functional Simulator Interactions:** Interactive multi-step drawing intake (`CALBUY`), structural BOM calculation (`CALMISC`), biometric shift reconciliation (`CalTIMS`), and applicant screening (`CALRIMS`) in modal sandboxes and on dedicated pages.
- **Responsive Micro-Transitions:** Smooth 150ms hover feedback on buttons, links, and cards (`transform: translateY(-2px)`, border-color shifts).
- **Tab & Accordion State Changes:** Smooth height/opacity transitions (<= 200ms) with full `prefers-reduced-motion: reduce` instant fallbacks.
- **Accessibility Traps:** Escape-key listeners and focus traps for modal dialogs and the mobile navigation drawer.

---

## 3. Navigation Architecture Proposal (Navbar)

### 3.1 Structure & Navigation Hierarchy
The Navbar provides seamless access across all business capabilities, canonical product suites, and interactive demonstrations:

```
[ CALDIM-DAS Logo ]    Home    Products ▾    Services ▾    Industries    AI Demos    About    Contact    [ Book Consultation ]
```

| Navigation Item | Destination / Route | Type & Behavior | Detailed Sub-Menu / Dropdown Scope |
| :--- | :--- | :--- | :--- |
| **Logo** | `/` | Brand Link | SVG/PNG emblem with `CALDIM - DAS` wordmark. |
| **Home** | `/` | Direct Link | Returns to top of homepage. |
| **Products** | `/products` | **Mega Dropdown** | Features all **10 canonical enterprise products** mapped directly from `data/products.json` (`CALTIMS`, `CALRIMS`, `CALBUY`, `CALTRACK`, `AI Beauty`, `Project Management`, `CALEMS`, `Warehouse Management`, `Asset Management`, `CALMISC`), with category tags, icons, and direct links to `/products/[id]`. |
| **Services** | `/services` | **Dropdown Menu** | Lists all **9 software engineering disciplines** (`Enterprise Web`, `Mobile Apps`, `AI & ML`, `ERP Solutions`, `Automation`, `API Development`, `DevOps & CI/CD`, `UI/UX Design`, `Consulting`) linking to `/services#*`. |
| **Industries** | `/industries` | Direct Link | Direct navigation to the 6 industrial sector deep dives. |
| **AI Demos** | **`/ai-demos`** | **Direct Link** | Dedicated interactive hub housing all 10 full process simulators. |
| **About** | `/about` | Direct Link | Corporate heritage, credentials, and company history. |
| **Contact** | `/contact` | Direct Link | Direct contact details, office locations, and general inquiries. |
| **Book Consultation** | `/contact` | **Primary Action Button** | Styled with the signature **Primary Gradient** (`#2563EB → #6366F1 → #8B5CF6`) for high visual prominence. |

### 3.2 Mobile Navigation Drawer
- Full-height accessible slide-over drawer triggered by the hamburger icon.
- Preserves all 8 top-level destinations.
- Expandable accordions for `Products (10)` and `Services (9)`.
- Full-width `Book Consultation` gradient CTA at the bottom.
- Strict WAI-ARIA focus trap, body scroll lock, and `Escape` key dismissal.

---

## 4. Master 8-Section Homepage Content Map

> **Measurement Note:** All section heights and total page heights listed below are **approximate pre-implementation estimates**. Actual post-implementation DOM measurements (`getBoundingClientRect().height`) must be captured and verified across desktop (1440px), tablet (1024px/768px), and mobile (390px/360px) viewports during QA.

### Section 1: Hero
- **Component File:** [components/sections/Hero.tsx](file:///C:/Users/USER/Caldim-website/components/sections/Hero.tsx)
- **Anchor ID:** `#hero`
- **Surface:** Deep Navy (`#172554`) with static visual poster background.
- **Estimated Height:** `~860px` (desktop) / `~780px` (mobile) *(pre-implementation estimate)*.
- **Visual Asset Specification:**
  - **Current Asset:** Existing static poster `/images/hero/futuristic-data-network-poster.webp` (measured at 552 × 309 px). It is functional with the directional dark navy scrim, but is not high-resolution.
  - **Future Asset Requirement:** Provision of a high-resolution static visual (e.g. 1920 × 1080 px or vector SVG) is documented as a future asset requirement. **Do not generate or replace assets now.**
  - Loop GIF (`futuristic-data-network-light-trails.gif`) removed from rendering.
- **Content & Styling:**
  - Heading features gradient text clip: `Engineering-Grade Software & AI for` `<span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-300 bg-clip-text text-transparent">Industrial Enterprises</span>`.
  - **Eyebrow:** `CALDIM Engineering • Software Division` (IBM Plex Mono, secondary gradient accent).
  - **Company Intro:** `CALDIM-DAS (Digitalization & Automation Solutions) builds enterprise software, applied AI workflows, and specialized business systems — connecting engineering operations, procurement, field execution, and workforce management on reliable platforms.`
  - **Action Pair:**
    - Primary CTA: `<Link href="/services" className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600">Explore Services →</Link>`
    - Secondary CTA: `<Link href="/products" className="border border-white/40 bg-white/5 hover:bg-white/10">Explore Products</Link>`
  - **Scope Descriptors (3 tags):** `01 // Custom Enterprise Apps` · `02 // AI & Workflow Automation` · `03 // Proprietary Platforms`.
  - **Bottom Threshold Anchor:**
    - Code: `00 // Overview`
    - Label: `Next: Trusted Industry Brands`
    - Target: `href="#trusted-by"` (smooth scroll to Section 2).

---

### Section 2: Trusted By
- **Component File:** [components/sections/TrustedBy.tsx](file:///C:/Users/USER/Caldim-website/components/sections/TrustedBy.tsx)
- **Anchor ID:** `#trusted-by`
- **Surface:** Pure White (`#FFFFFF`) with delicate 1px `#E2E8F0` borders.
- **Estimated Height:** `~160px` (desktop) / `~240px` (mobile) *(pre-implementation estimate)*.
- **Content & Layout:**
  - **Eyebrow:** `Trusted by industry leaders across sectors` (IBM Plex Mono, uppercase, `text-[#64748B]`).
  - **Single Balanced Composition (Neutral Branding):** Displays all 5 existing brand emblems in one unified horizontal strip without separate spotlight tiers:
    1. **TVS** (`/clients/tvs.jpg` — monochrome emblem).
    2. **Steel Fab Enterprises** (`/clients/steel fab img.png`).
    3. **Servotech** (`/clients/servotech img.png`).
    4. **Shangrila Engineers** (`/clients/shangrillaimg.png`).
    5. **Voomet** (`/clients/voomet.png`).
  - **Eliminated Bloat:** Removed separate TVS spotlight container, dark spine bar, registration `+` marks, and `"Featured Brand"` pill.
  - **Neutrality Rule:** Uses neutral presentation only. Does not invent client tiers, partner relationships, or endorsement claims.

---

### Section 3: About CALDIM
- **Component File:** [components/sections/About.tsx](file:///C:/Users/USER/Caldim-website/components/sections/About.tsx)
- **Anchor ID:** `#about`
- **Surface:** Soft Light Canvas (`#F8FAFC`).
- **Estimated Height:** `~360px` (desktop) / `~480px` (mobile) *(pre-implementation estimate)*.
- **Content & Layout:**
  - **Single Concise Authoritative Company Introduction:**
    - **Eyebrow:** `About CALDIM`
    - **Heading:** `Engineering Excellence Meets Software Innovation`
    - **Narrative:** `CALDIM is an engineering company built on a strong foundation of precision, technical discipline, and industrial domain knowledge. Through our Software Division (CALDIM-DAS), we extend that heritage into custom enterprise software, applied AI workflows, and cloud systems for manufacturing, automotive, and heavy engineering organizations.`
    - **Architectural Framing (integrated from HeroOrchestrator):** Styled in a clean `#EAF0FF` callout with a 2px indigo border:  
      `CALDIM-DAS operates at the intersection of physical industrial operations and modern software architecture — engineering reliable platforms for drawing estimation, procurement automation, and workforce compliance.`
    - **Primary Action:** `<Link href="/about">Learn About CALDIM →</Link>`.
  - **Eliminated Bloat:** Removed conflicting numerical counters (`15+ Products` vs `10+ Enterprise Products`, `1+ Years`, `5+ Clients Served`) and duplicate philosophy pills. Detailed credentials (D-U-N-S® Certificate 86-039-9952, company timeline, values) remain on `/about#credentials`.

---

### Section 4: Our Services
- **Component File:** [components/sections/Services.tsx](file:///C:/Users/USER/Caldim-website/components/sections/Services.tsx)
- **Anchor ID:** `#services`
- **Surface:** Pure White (`#FFFFFF`).
- **Estimated Height:** `~420px` (desktop) / `~620px` (mobile) *(pre-implementation estimate — reduced from ~948px/1,480px)*.
- **Content & Layout:**
  - **Eyebrow:** `Engineering Services`
  - **Heading:** `Full-Stack Digital Services`
  - **Subtitle:** `From concept to deployment, we deliver end-to-end software solutions that solve real business problems with engineering discipline.`
  - **9 Compact Category Summaries (Responsive 3×3 Grid or Compact Tablist):**
    1. **Enterprise Web Applications** (01) — Scalable web applications, client portals, and internal enterprise dashboards.
    2. **Mobile Applications** (02) — Cross-platform iOS/Android solutions with offline-first architecture.
    3. **AI & Machine Learning** (03) — Predictive maintenance models, computer vision quality checks, and custom AI tools.
    4. **ERP Solutions** (04) — Unified procurement, operations, inventory sync, and automated financial reporting.
    5. **Automation & Workflows** (05) — Multi-stage approvals, OCR document ingest, and automated alerting protocols.
    6. **API Development** (06) — RESTful microservices and GraphQL APIs built for high-throughput enterprise scale.
    7. **DevOps & CI/CD** (07) — Container orchestration, automated security scanning, and infrastructure monitoring.
    8. **UI/UX Design** (08) — Human-centered design systems, interactive prototypes, and accessible user flows.
    9. **Consulting** (09) — System architecture reviews, technical roadmapping, and legacy modernization.
  - **Relocation Note:** All 36 detailed capability deliverable bullets (`details[]`) are moved exclusively to the dedicated `/services` page, keeping the homepage scannable and concise.
  - **Actions:** Each card links to `/services#*`; section footer links to `/services`.

---

### Section 5: AI Demonstrations
- **Component File:** [components/sections/AiAgents.tsx](file:///C:/Users/USER/Caldim-website/components/sections/AiAgents.tsx)
- **Anchor ID:** `#ai-agents`
- **Surface:** Soft Blue (`#EAF0FF`).
- **Estimated Height:** `~440px` (desktop) / `~640px` (mobile) *(pre-implementation estimate — reduced from ~920px/1,460px)*.
- **Content & Layout:**
  - **Eyebrow:** `Applied AI Workflows`
  - **Heading:** `Interactive Process Automation Agents`
  - **Subtitle:** `Inspect sample execution stages and run interactive workflow simulators for procurement, structural estimation, payroll compliance, and recruitment.`
  - **4 Featured Flagship Simulators (Clean Preview Cards without Lengthy Transcripts):**
    1. **CALBUY Procurement** (`01`) — Drawing intake, vendor catalog scanning, automated PO generation (`ProcurementSimulator`).
    2. **CALMISC Estimation** (`02`) — Structural drawing parsing, BOM extraction, labor costing, bid release (`MiscSimulator`).
    3. **CalTIMS Payroll** (`03`) — Biometric sync, shift compliance, leave verification, automated payout calculation (`CaltimsSimulator`).
    4. **CALRIMS Recruitment** (`04`) — Resume ingestion, candidate score screening, automated interview dispatch (`RecruitmentSimulator`).
  - **Actions:** Clean `"Launch Simulator"` action button + `"Product Specs →"` link.
  - **Permanent Hub Banner:** `<Link href="/ai-demos" className="font-semibold text-indigo-600 hover:text-indigo-800">Explore all 10 interactive process simulators on our dedicated demonstrations page →</Link>`.
  - **Full Experience Preserved on `/ai-demos`:** All 10 simulators (including `caltrack`, `calems`, `project-management`, `ai-beauty`, `warehouse`, `asset`) live on `/ai-demos` with complete dialogue transcripts, multi-step actions, and telemetry.
  - **Product Separation:** The simulator catalogue is strictly separated from `/products` (which remains dedicated B2B product specifications).

---

### Section 6: Industries We Serve
- **Component File:** [components/sections/Industries.tsx](file:///C:/Users/USER/Caldim-website/components/sections/Industries.tsx)
- **Anchor ID:** `#industries`
- **Surface:** Soft Light Canvas (`#F8FAFC`).
- **Estimated Height:** `~440px` (desktop) / `~620px` (mobile) *(pre-implementation estimate)*.
- **Content & Layout:**
  - **Eyebrow:** `Industry Expertise`
  - **Heading:** `Engineered for Mission-Critical Sectors`
  - **Subtitle:** `Purpose-built digital architectures addressing the operational realities, compliance mandates, and data requirements of industrial domains.`
  - **Preserves All 6 Sector Categories:**
    1. **Construction & Fabrication** (01) — Structural BIM integration, raw material tracking, and real-time site automation.
    2. **Manufacturing** (02) — Plant equipment effectiveness, machine telemetry collection, and predictive maintenance alerts.
    3. **Automotive** (03) — Multi-tier spare parts catalogs, automated order fulfillment, and vehicle build tracking.
    4. **Finance** (04) — Sub-second banking APIs, automated transaction ledgers, and tamper-proof audit trails.
    5. **Retail** (05) — Dynamic store-and-ecommerce inventory sync with automated low-stock prompts.
    6. **Logistics** (06) — Real-time fleet tracking maps, automated route optimization, and geofenced warehouse alerts.
  - **Eliminated Bloat:** Removed all unverified synthetic telemetry (`89.4%`, `128/day`, etc.), decorative signal waves, and duplicate bottom `"Sectors:"` `<nav>`.
  - **Deep Links:** `<Link href="/industries#<id>">Explore {Sector} Solutions →</Link>`.

---

### Section 7: Why CALDIM + Our Approach & Stack
- **Component Files:** [components/sections/WhyCALDIM.tsx](file:///C:/Users/USER/Caldim-website/components/sections/WhyCALDIM.tsx) & [components/sections/DevelopmentProcess.tsx](file:///C:/Users/USER/Caldim-website/components/sections/DevelopmentProcess.tsx) & [components/sections/Technologies.tsx](file:///C:/Users/USER/Caldim-website/components/sections/Technologies.tsx)
- **Anchor IDs:** `#why-caldim` & `#process`
- **Surface:** Pure White (`#FFFFFF`) transitioning into Pale Blue (`#EAF0FF`).
- **Estimated Height:** `~880px` (desktop) / `~1,320px` (mobile) *(pre-implementation estimate — consolidates three heavy sections (~2,458px) into one scannable overview)*.
- **Content & Layout:**
  - **Part A: Core Differentiators (Why CALDIM)**:
    - **5 Consolidated Pillars (Preserving 100% of Original 8 Concepts):**
      1. `01 // Architecture` — *Engineering-First Approach:* Designed with architectural discipline — scalable, maintainable, and built to last.
      2. `02 // Security & QA` — *Embedded Security & Quality Assurance:* Shift-left security with unit, integration, and end-to-end testing on every release.
      3. `03 // Delivery` — *Agile, Transparent Delivery:* Iterative sprints with clear project timelines, regular status updates, and continuous feedback.
      4. `04 // Domain` — *Industrial Domain Expertise:* Deep understanding of manufacturing, automotive, and industrial business processes.
      5. `05 // Partnership & SLA` — *SLA-Backed Long-Term Partnership:* Continuous system maintenance and evolution, supported by defined service level agreements covering response targets and ongoing support *(approved neutral wording)*.
  - **Part B: Engineering Lifecycle (Our Approach)**:
    - **Static Scannable 7-Stage Grid (Zero Timers, Zero Carousel Chrome):**
      - `01 Discovery` — Requirements gathering & technical scoping.
      - `02 Planning` — Architecture design & roadmap creation.
      - `03 UI/UX Design` — Wireframes & design systems before code.
      - `04 Development` — Agile sprints, code reviews, and CI/CD.
      - `05 Quality Assurance` — Automated testing, manual QA, and security scans.
      - `06 Deployment` — Staged rollout, monitoring, and go-live.
      - `07 Ongoing Support` — SLA maintenance, monitoring, and continuous iteration.
  - **Part C: Production Technology Summary (Compact Inline Badge Strip)**:
    - **18 Unique Technologies Categorized across 6 Domains:**
      - `Frontend`: React · Next.js · TypeScript · JavaScript
      - `Backend`: Node.js · REST APIs · GraphQL
      - `Cloud`: VPS Hosting · Docker · Nginx *(Docker kept solely here)*
      - `Database`: MongoDB · PostgreSQL · Redis
      - `DevOps`: GitHub Actions · Linux *(duplicate Docker removed)*
      - `AI`: OpenAI · LangChain · Python ML
    - Presented as a lightweight hairline badge strip at the base of Section 7, adding zero unnecessary vertical bloat.

---

### Section 8: Contact CTA + Footer
- **Component Files:** [components/sections/CTA.tsx](file:///C:/Users/USER/Caldim-website/components/sections/CTA.tsx) & [components/layout/Footer.tsx](file:///C:/Users/USER/Caldim-website/components/layout/Footer.tsx)
- **Anchor IDs:** `#cta` and `footer`
- **Surface:** Soft Blue (`#EAF0FF`) consultation band transitioning into Deep Navy (`#172554`) footer.
- **Estimated Height:** `~740px` (desktop) / `~1,180px` (mobile) *(pre-implementation estimate)*.
- **Content & Layout:**
  - **Part A: Consultation CTA Band (`#cta`)**:
    - **Eyebrow:** `Direct Engineering Scoping`
    - **Heading:** `Ready to Build Your Next Digital Solution?`
    - **Lead Copy:** `Tell us about your project. Our engineering team will assess your requirements, review technical architecture, and propose a deployment timeline.`
    - **Action Pair:**
      - Primary CTA: `<Link href="/contact" className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600">Schedule a Demo →</Link>`
      - Secondary CTA: `<Link href="/products" className="btn-secondary">Explore Our Products</Link>`
    - **Eliminated Bloat:** Removed right-side 3-card stack and `"Free Consultation Available"` badge.
  - **Part B: Enterprise Footer (`footer`)**:
    - **Brand Identity:** CALDIM-DAS logo, company tagline, and `support@caldimengg.in`.
    - **D-U-N-S® Registered Card:** Official seal, number `86-039-9952`, linking to `/about#credentials`.
    - **4 Deduplicated Nav Columns:**
      - `COMPANY`: About CALDIM (`/about`), Our Services (`/services`), Industries (`/industries`), Contact Us (`/contact`).
      - `PRODUCTS`: CALTIMS, CALRIMS, CALBUY, CALTRACK, View All (`/products`).
      - `SERVICES`: Enterprise Software, AI & ML Solutions, ERP & Automation, Consulting.
      - `RESOURCES`: Book Consultation (`/contact`), **AI Demonstrations** (`/ai-demos` — *replaces duplicate Industries link*), Privacy Policy (`/privacy`), Terms of Service (`/terms`).
    - **Corporate Office Directory (Compact 2-Column Hairline Block):**
      - India — Head Office (Chennai) & India — Branch Office (Hosur).
      - **All contact details, phone numbers, US contact number, and Chennai locality text remain strictly frozen pending owner confirmation.**

---

## 5. Content Preservation & Relocation Mapping

No business content or functionality is deleted. Every capability has an authoritative home:

| Relocated Item | Originating Component | Canonical Destination Route | Description & Justification |
| :--- | :--- | :--- | :--- |
| **All 10 Interactive Simulators** | `AiAgents.tsx` | **`/ai-demos`** *(New Route)* | Complete interactive process simulator suite with transcripts, multi-step actions, and telemetry for all 10 modules. |
| **36 Detailed Capability Bullets** | `Services.tsx` | **`/services`** | Full deliverable breakdowns, technology frameworks, and capability descriptions for each of the 9 practices. |
| **Complete Product Catalogue** | `Products.tsx` / `HeroOrchestrator.tsx` | **`/products`** | Dedicated product catalogue with video walkthroughs, categorized exploration, and product selection. |
| **Individual Product Deep Dives** | `HeroOrchestrator.tsx` | **`/products/[product_id]`** (10 routes) | Server-rendered pages with detailed features, workflows, and specifications from `data/products.json`. |
| **Detailed Company Credentials** | `About.tsx` | **`/about#credentials`** | Hosts official D-U-N-S® certificate viewer, D&B profile links, registration numbers, and official documentation. |
| **Company Timeline & Values** | `About.tsx` | **`/about`** | Comprehensive narrative tracing CALDIM's engineering heritage from 2016 through CALDIM-DAS launch. |
| **Industry-Specific Deep Dives** | `Industries.tsx` | **`/industries`** | Detailed sector use cases, operational workflows, and domain-specific digital transformation roadmaps. |
| **9-Milestone Transformation Narrative** | `TransformationCanvas.tsx` | **Archived on Disk** | Preserved on disk (`components/sections/TransformationCanvas.tsx`) for future dedicated case studies if authorized. |

---

## 6. Unresolved Business & Contact Information (Owner Decision Blockers)

A strict repository-wide audit revealed underlying discrepancies in contact details and office addresses. **These details are marked as BLOCKED and must NOT be altered or normalized without explicit written confirmation from the owner.**

### Contact Discrepancy Table

| Item / Field | Occurrence A (File & Lines) | Occurrence B (File & Lines) | Occurrence C (File & Lines) | Nature of Conflict | Implementation Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Mobile Number** | `Footer.tsx#L88-L92`<br>`+91 8925862845` | `app/contact/page.tsx#L134-L135`<br>`+91 9952968294` | — | Two completely different mobile phone numbers. | **BLOCKED** — Kept verbatim per file until owner confirms canonical mobile. |
| **Landline Number (Desk)** | `Footer.tsx#L92`<br>`+91 4344-6100737` | `app/contact/page.tsx#L137-L138`<br>`+91 4344-610637` | `Footer.tsx#L236-L240`<br>`04344610637` | Footer top bar lists `6100737` (double zero), whereas Contact page and Footer Hosur card list `610637`. | **BLOCKED** — Kept verbatim per file until owner confirms canonical landline. |
| **Chennai Office Phone** | `Footer.tsx#L199-L203`<br>`248-455 3855` | `app/contact/page.tsx`<br>*(Absent)* | `CompanyCredentials.tsx`<br>*(Absent)* | Footer Chennai Head Office card lists a 10-digit North American (`248` area code) number. | **BLOCKED** — Kept verbatim in Footer card until owner instructs removal or replacement. |
| **Chennai Office Locality** | `Footer.tsx#L191`<br>`Valasaravakkam` | `CompanyCredentials.tsx#L42`<br>`Ramapuram` | `app/contact/page.tsx#L171`<br>`Chennai & Hosur` (City only) | Both cite `Minimac Center #118, Arcot Road, Chennai - 600087`, but Footer states `Valasaravakkam` while D-U-N-S certificate states `Ramapuram`. | **BLOCKED** — Kept verbatim per file until owner confirms canonical postal locality. |

---

## 7. Phased Implementation Sequence & Approval Gates

```
Phase 1: Architecture & /ai-demos Route (New files only: registry, modal, explorer, page)
   │
   ▼
Phase 2: 10/10 Simulator QA on /ai-demos (Mandatory Precondition Gate before homepage changes)
   │
   ▼
Phase 3: Navbar Enhancement (8 Stations, Dropdowns, AI Demos, Book Consultation CTA)
   │
   ▼
Phase 4: Homepage AI Agents Reduction (10 → 4 featured, no transcripts)
   │
   ▼
Phase 5: Hero Modernization (Static poster visual, Gradient title, Anchor -> #trusted-by)
   │
   ▼
Phase 6: TrustedBy Single-Tier Compaction + Remove Standalone #intelligence-ecosystem
   │
   ▼
Phase 7: Remove TransformationCanvas from Homepage Rendering
   │
   ▼
Phase 8: About Content Simplification (Single Authoritative Company Intro)
   │
   ▼
Phase 9: Industries & WhyCALDIM Reduction (Remove mock telemetry; 5 pillars; neutral SLA)
   │
   ▼
Phase 10: DevelopmentProcess Static Lifecycle + Services Compact Summary
   │
   ▼
Phase 11: Technologies Deduplication (Keep Docker in Cloud only; compact inline summary)
   │
   ▼
Phase 12: CTA Band & Footer Simplification (Contacts Frozen)
   │
   ▼
Phase 13: Final Integration, globals.css Token Alignment & Full 19-Route QA (Actual Measurements)
```

---

## 8. 19-Route × 8-Viewport QA & Verification Plan

### Test Widths
`1920 × 1080` (Large Desktop), `1440 × 900` (Standard Desktop), `1280 × 800` (Small Desktop / Laptop), `1024 × 768` (Tablet Landscape), `768 × 1024` (Tablet Portrait), `430 × 932` (Large Mobile), `390 × 844` (Standard Mobile), `360 × 780` (Compact Mobile).

### Test Routes (19 Total)
`/`, `/ai-demos`, `/products`, `/products/caltims`, `/products/calrims`, `/products/calbuy`, `/products/caltrack`, `/products/ai-beauty`, `/products/project-management`, `/products/calems`, `/products/warehouse-management`, `/products/asset-management`, `/products/calmisc`, `/services`, `/industries`, `/about`, `/contact`, `/privacy`, `/terms`.

### Core Quality Assertions
1. **Zero Horizontal Overflow:** `document.documentElement.scrollWidth <= window.innerWidth` across all viewports.
2. **Zero Broken Anchors:** All links (`#hero`, `#trusted-by`, `#about`, `#services`, `#ai-agents`, `#industries`, `#why-caldim`, `#process`, `#cta`) resolve cleanly.
3. **No Lost Simulators:** All 10 simulators run smoothly on `/ai-demos`; 4 flagships featured on `/`.
4. **No Lost Products:** All 10 product routes load without error; product catalogue accessible via `/products` and Navbar.
5. **Contact Integrity:** All phone numbers and addresses remain identical to existing code until owner sign-off.
6. **WolfNavButton Clearance:** Zero interactive collision with footer links across desktop and mobile.
7. **Actual Browser Measurements Required:** Actual DOM height measurements (`getBoundingClientRect().height`) must be captured and reported at desktop (1440px), tablet (1024px/768px), and mobile (390px/360px).

---

## 9. Implementation Safeguards & Operations Policy
- **Local Scope Only:** All work is strictly local within `C:\Users\USER\Caldim-website`.
- **Zero GitHub / Deployment Operations:** No git push, pull, commit, merge, branch modifications, or remote operations.
- **Zero Production Server / VPS Changes:** No production deployment or server environment alterations.
- **Business Logic & API Preservation:** All backend routes, `/api/*` endpoints, admin functionality (`/admin/*`), authentication, and `data/products.json` records remain 100% intact.

**STOPPED. Awaiting owner review and authorization to proceed.**
