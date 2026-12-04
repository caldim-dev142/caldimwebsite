# CALDIM 2.0 — Complete Website Redesign Master Blueprint (`Phase 0`)

> [!IMPORTANT]
> **Strictly Read-Only Architectural & UI Investigation:** Zero application source files (`.ts`, `.tsx`, `.css`, `.json`), API routes, middleware, dependencies, or GitHub state inside `C:\Users\USER\Caldim-website` were modified during Phase 0. Verified authoritative workspace root: `C:/Users/USER/Caldim-website`. All implementation remains paused awaiting explicit user review and phase approval.

---

## Part 1 — Existing Website Inventory

### 1.1 Route & Surface Inventory

| Route / Endpoint | Access / Rendering | Auth / Purpose | Primary Sections / UI Components | Status Observed (`http://localhost:3000`) |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Static (`○`) | Public Homepage | `Navbar`, `Hero`, `#intelligence-ecosystem` (`HeroOrchestrator`), `TransformationCanvas`, `TrustedBy`, `AboutSection`, `ServicesSection`, `IndustriesSection`, `WhyCALDIM`, `DevelopmentProcess`, `ProductsSection`, `AiAgentsSection`, `TechnologiesSection`, `CTASection`, `Footer`, `WolfNavButton` | Mixed state: **7/15 blocks** updated (`Navbar`..`About`, `Services`, `Products`); **8 blocks legacy** (`11,704px` @ `1440`, `18,428px` @ `360`) |
| `/products` | `"use client"` wrapped on `○` | Public Product Directory + Walkthrough Video Stage + Spec Matrix | Split-screen dark video console (`BigBuckBunny` fallback if URL absent) + comparison table + `CTASection` + `Footer` | `HTTP 200` on route, **fires `401` on `/api/admin/products`**, **`h1` weight `400`**, raw `**` markdown asterisks in subtitle |
| `/products/[product_id]` (`10` routes) | Server Dynamic (`ƒ`) | Individual Product Deep Dive (`caltims`..`calmisc`) | `.hero-bg` PageHero + System Overview + Planned Capabilities + `features[]` + `whyChoose[]` + Bottom CTA | All 10 routes return `HTTP 200`; **fires `404` on `/grid-pattern.svg`**, **`4/4` collapsed `h2` (`400`)**, ignores `videoUrl`/`workflow`/`metrics` |
| `/services` | Server Static (`○`) | Core Digital Services & Engineering Delivery Lifecycle | `.hero-bg` PageHero + `ServicesContent` (5 Discipline Cards, `var(--navy)` 4-Step Process, 3-Card Guarantee) + `CTASection` | `h1` weight `400`, `2/3` collapsed `h2`, `5,663px` @ `1440` -> **`10,680px` @ `360`** |
| `/industries` | `"use client"` wrapped on `○` | Sector Transformation ("Physical-to-Digital Highway") | `.hero-bg` PageHero + 6 alternating strips (`#0A192F` / `slate-50` / `#020c1b` / `white`) w/ bottleneck vs transformation + synthetic KPI dials + 4-layer stack | `h1` weight `400`, `6/7` collapsed `h2`, `8,337px` @ `1440` -> **`15,938px` @ `360`** |
| `/about` | Server Static (`○`) | Company Heritage, Credentials, Core Values, Timeline | `AnimatedWatermark` + PageHero + Story + `var(--navy)` Stat/Mission/Vision + `CompanyCredentials` (`D-U-N-S`) + `CoreValuesNodeMap` + Timeline | `h1` weight `400`, `3/5` collapsed `h2`, watermark + dark glow boxes (`5,794px` @ `1440`, `9,487px` @ `360`) |
| `/contact` | `"use client"` wrapped on `○` | Consultation Intake Form + Direct Contact SLA | `.hero-bg` PageHero + Mail/Phone/SLA/HQ Cards + 6-field Consultation Form (`/api/contact` + `/api/track`) | `h1` weight `400`, `1/1` collapsed `h2`, zero page metadata export |
| `/privacy` | `"use client"` wrapped on `○` | Privacy Policy Legal Document | `.hero-bg` PageHero + Legal prose card (`footer` disclaimer) | `h1` weight `400`, zero page metadata export, dynamic `new Date()` client/SSR risk |
| `/terms` | `"use client"` wrapped on `○` | Terms of Service Legal Document | `.hero-bg` PageHero + Legal prose card | `h1` weight `400`, zero page metadata export, dynamic `new Date()` client/SSR risk |
| `/sitemap.xml` & `/robots.txt` | Dynamic (`○`) | Search Indexing Metadata | [app/sitemap.ts](file:///C:/Users/USER/Caldim-website/app/sitemap.ts), [app/robots.ts](file:///C:/Users/USER/Caldim-website/app/robots.txt) | **Gap:** `sitemap.ts` only lists `4` of `10` `/products/{id}` routes (missing `6`) |
| `/opengraph-image` & `/icon.png` | Edge Image / Static | Social Share Image & Favicon | [app/opengraph-image.tsx](file:///C:/Users/USER/Caldim-website/app/opengraph-image.tsx) | Works cleanly |
| `/admin`, `/admin/analytics`, `/admin/login` | Protected Routes (Out of Scope) | Internal Analytics & Product CMS Editor | Cookie-protected by [middleware.ts](file:///C:/Users/USER/Caldim-website/middleware.ts) (`307 -> /admin/login`) | Protected; **explicitly out of scope** |
| `/api/contact`, `/api/track`, `/api/videos/[productId]`, `/api/admin/*` | Server API Routes | Nodemailer Emailer, Telemetry Logging, Video Byte-Range Stream, Admin CMS | [contact/route.ts](file:///C:/Users/USER/Caldim-website/app/api/contact/route.ts), [videos/[productId]/route.ts](file:///C:/Users/USER/Caldim-website/app/api/videos/[productId]/route.ts) | Protected; note `/api/videos/caltims` returns **`404` locally** (`public/Product Videos/*.mp4` absent) |

### 1.2 Live Empirical 8-Breakpoint Audit (`1920px` down to `360px`)
Captured via read-only headless Chromium ([audit_phase0_sitewide.mjs](file:///C:/Users/USER/.gemini/antigravity/brain/9d5cbf97-85a2-47a6-8013-da7d573049e9/scratch/audit_phase0_sitewide.mjs)):

| Route | Desktop Height (`1920 / 1440 / 1280 / 1024`) | Mobile Height (`768 / 430 / 390 / 360`) | Computed `<h1>` Weight | Collapsed `<h2>` (`<=400`) | Horizontal Sub-Scrollers / Network Errors |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/` | `12,002 / 11,704 / 11,480 / 11,620` | `15,036 / 18,042 / 18,187 / 18,428` | `800` | `1 / 12` (`Industries`) | `3–4` inner scrollers (`AiAgents`, `Transformation`, `Industries`); `0` HTTP errs |
| `/products` | `4,062 / 4,050 / 4,031 / 4,332` | `5,426 / 5,739 / 5,901 / 5,920` | **`400`!** | `1 / 2` | `1` scroller `<=768px`; **`HTTP 401` on `/api/admin/products`** |
| `/products/caltims` | `3,532 / 3,631 / 3,662 / 3,846` | `4,631 / 5,462 / 5,585 / 5,671` | `800` | **`4 / 4` (100%!)** | **`HTTP 404` on `/grid-pattern.svg`** |
| `/services` | `5,636 / 5,663 / — / 6,227` | `— / — / 10,366 / 10,680` | **`400`!** | `2 / 3` | Clean network; massive `360px` vertical stack (`13.7×` screen height) |
| `/industries` | `8,220 / 8,337 / — / 9,230` | `— / — / 15,188 / 15,938` | **`400`!** | **`6 / 7`** | Clean network; massive alternation fatigue & `360px` vertical stack |
| `/about` | `5,705 / 5,794 / — / 6,259` | `— / — / 9,028 / 9,487` | **`400`!** | `3 / 5` | Watermark overlay + dark card contrast overload |
| `/contact` | `2,142 / 2,142 / — / 2,217` | `— / — / 3,921 / 4,012` | **`400`!** | `1 / 1` | Clean network; good baseline structure needing CALDIM 2.0 typography/surfaces |
| `/privacy` | `2,316 / 2,316 / — / 2,478` | `— / — / 3,952 / 4,150` | **`400`!** | `0 / 0` | Clean layout; uncompiled `font-900`/`font-500` in prose |
| `/terms` | `2,289 / 2,341 / — / 2,529` | `— / — / 4,086 / 4,256` | **`400`!** | `0 / 0` | Clean layout; uncompiled `font-900`/`font-500` in prose |

### 1.3 Orphan / Unused Source Files Discovered
Not imported by any active page route:
- `components/layout/AutonomousVehicle.tsx`
- `components/sections/ExperienceAI.tsx`
- `components/sections/HomeWorkflow.tsx`
- `components/sections/Testimonials.tsx`

---

## Part 2 — Current Website-Wide UI Assessment

### 2.1 Cross-Cutting Website Systemic Failures
1. **7 of 9 Routes Have Broken `<h1>` Font Weight (`400`):** Custom numeric classes (`font-900`, `font-800`, `font-700`, `font-600`, `font-550`, `font-500`, `font-950`) fail to compile under Tailwind CSS v4, silently falling back to `font-weight: 400` across `/products`, `/services`, `/industries`, `/about`, `/contact`, `/privacy`, `/terms`, plus legacy homepage blocks (`Industries`) and all 10 `/products/[product_id]` `<h2>` tags.
2. **Broken Asset & API References:**
   - `/logo.png` referenced in [app/layout.tsx](file:///C:/Users/USER/Caldim-website/app/layout.tsx#L102) JSON-LD -> `HTTP 404` (actual file: `/logo/image.png`).
   - `/grid-pattern.svg` referenced in [app/products/[product_id]/page.tsx](file:///C:/Users/USER/Caldim-website/app/products/[product_id]/page.tsx#L85) -> `HTTP 404`.
   - `/Product Videos/*.mp4` referenced by [data/products.json](file:///C:/Users/USER/Caldim-website/data/products.json) and `/api/videos/[productId]` -> `HTTP 404` locally (absent from `public/`).
   - Anonymous `fetch("/api/admin/products")` inside [app/products/page.tsx](file:///C:/Users/USER/Caldim-website/app/products/page.tsx#L63) -> `HTTP 401` on every public visit.
3. **Container Gutter Mismatch:** Completed CALDIM 2.0 sections align on `.container-caldim` (`max-width: 1280px`), while inner pages and legacy sections use `.container-wide` (`1400px` at `>=1280px`, `1600px` at `1536px+`), shifting vertical rails by `60px–160px` per breakpoint.
4. **Missing Route Metadata & SEO Coverage:** Top-level `"use client"` route files (`/products`, `/industries`, `/contact`, `/privacy`, `/terms`) cannot export Next.js `metadata`, causing 5/9 public routes to share generic root title/canonical tags.
5. **Scroll Restoration Hijack & Unaccessible Modals:** [AnalyticsTracker.tsx](file:///C:/Users/USER/Caldim-website/components/shared/AnalyticsTracker.tsx#L10-L15) forces `window.history.scrollRestoration = "manual"` + `window.scrollTo(0, 0)`, breaking browser Back/Reload position; modals inside `AiAgents` and `CompanyCredentials` lack `role="dialog"`, `aria-modal`, `Escape`, and focus trapping.

### 2.2 Per-Page Assessments

- **Homepage (`/`):** 7 sections aligned (`Navbar`, `Hero`, `HeroOrchestrator`, `TrustedBy`, `About`, `Services`, `Products`), interrupted by `#020C1B` cyberpunk strips (`TransformationCanvas` before Trust/About, `Industries` horizontal strip), dark `#0C0F12` boxes in `WhyCALDIM` (`3,302px` on `390px`), infinite `rAF`/CSS marquees (`AiAgents`, `Technologies`), and `#102A43` fused `CTA` + `Footer`. Notice also `Hero.tsx` content uses `.container-wide` instead of `.container-caldim`.
- **Products Directory (`/products`):** Dark `var(--navy)` / `#020C1B` command console clashes completely with `/` `#F7F9FC` Products styling; hero subtitle renders raw literal markdown `**Cinematic Video Stage**`; `window.history.replaceState` mutates URL to `/products/{id}` unexpectedly; empty video fallback embeds external `BigBuckBunny.mp4`; `/api/admin/products` triggers `401`.
- **Individual Product Pages (`/products/[product_id]`):** All 10 routes share an outdated template (`.hero-bg` gradient radial, `.badge`, `font-900` weight collapse on all `4/4` `h2`s, `404` `/grid-pattern.svg`, `bg-white/80 backdrop-blur-xl` rounded `[2rem]` cards, `animate-bounce` Mail icon with dev comment `"Reusable Coming Soon Info Section"`), AND completely omit `metrics[]`, `workflow.phases[]`, and walkthrough media already present in `data/products.json`.
- **Services (`/services` + `ServicesContent.tsx`):** Mixed light hero + white giant stacked cards (heavy dark `#102A43` top banners per card, uncompiled weights, hover zoom icons) + full dark `#102A43` `bg-[radial-gradient]` Process band + 3-card Guarantee row. `360px` mobile hits `10,680px`.
- **Industries (`/industries`):** Meta-humorous badge (`"Zero Cards • Zero Console Box • Panoramic Highway"`) over alternating `#0A192F` / `slate-50` / `#020c1b` / `white` highway strips packed with synthetic metrics (`-82%`, `$0.00`, `100K+`), uncompiled `6/7` collapsed `h2`s, pushing mobile `360px` height to `15,938px`.
- **About (`/about` + `components/about/*`):** Heavy fixed `#0A192F` CD watermark behind page body (`z-[0]` at `18%` opacity) forcing solid white/dark shields (`shadow-xl`), 6 heavy `var(--navy)` dark stat/mission/credentials blocks with `blur-3xl` glows, and a radial `CoreValuesNodeMap` (`400` lines) using fixed percentages (`top/left`) on desktop.
- **Contact (`/contact`):** Strongest legacy structure (5/7 column split, `/api/contact` Nodemailer + `/api/track` integration intact), undermined by `.hero-bg` gradient banner, `h1` weight `400`, mismatched gradient/colored icon boxes (`emerald`, `purple`, `blue`), and phone discrepancy vs Footer.
- **Privacy & Terms (`/privacy`, `/terms`):** Clean 1-column prose cards wrapped in `"use client"` with collapsed `h1` (`400`), `rounded-3xl shadow-xl` wrapper, and client-side `new Date()` timestamp.

---

## Part 3 — Proposed CALDIM 2.0 Design System Specification

### 3.1 Token Architecture (Extending Existing Phase 3A Foundation)
- **Surfaces:** Primary Canvas `#FFFFFF`, Editorial Off-White `#F7F9FC` / `#F8FAFC`, Tinted Secondary `#EEF3F9`, Bookend Dark Navy (`Hero` & `Footer`) `#071B34`, Secondary Navy `#102A43`.
- **Accents & Hairlines:** Primary Action Blue `#2563EB` (`hover #1D4ED8`), Soft Badge Tint `#DBEAFE`, Architectural Cyan Marker `#06B6D4`, Borders `#E2E8F0` / `#CBD5E1`.
- **Typography Scale (`Manrope`, `Inter`, `IBM Plex Mono`):**
  - Strictly valid Tailwind v4 classes ONLY (`font-normal` `400`, `font-medium` `500`, `font-semibold` `600`, `font-bold` `700`, `font-extrabold` `800`). **Ban all `font-500`–`font-950` classes repository-wide.**
  - Display `<h1>`: `Manrope` `800`, `clamp(1.9rem, 3.1vw + 0.55rem, 3.375rem)`, `-0.03em` tracking (`type-display`).
  - Section `<h2>`: `Manrope` `800`, `clamp(1.625rem, 2.1vw + 0.7rem, 2.625rem)` (`type-heading`).
  - Subsection `<h3>`: `Manrope` `700`, `clamp(1.125rem, 1vw + 0.75rem, 1.5rem)` (`type-subheading`).
  - Body: `Inter` `400`, `15px–17px`, `leading-[1.65]`, `#334155` / `#475569`, `max-w-[64ch]`.
  - Technical Annotations: `IBM Plex Mono` `600`, `11px–12px`, `uppercase`, `tracking-[0.12em]`.
- **Layout, Containers & Hairline Primitives:**
  - Unified `.container-caldim` (`max-width: 1280px`, `px: 20px / 32px / 48px`) across **100% of public pages** (creating one uninterrupted vertical alignment rail from Hero through Footer at `1280px`, `1440px`, and `1920px`).
  - Refactor `.grid-caldim-asymmetric`, `.grid-caldim-editorial`, `.grid-caldim-reverse` in `globals.css` inside `@layer components` (or replace with clean utilities) so Tailwind `.hidden` (`display: none`) is never overridden.
  - Cards: Clean `1px solid #E2E8F0` bordered architectural plates (`rounded-xl` / `rounded-lg`), minimal subtle shadows (`.surface-caldim`), zero `rounded-3xl`/`rounded-[2rem]` bubble padding or dark neon glows.
- **Responsive Breakpoints (`8`-Point Matrix):** Mobile Small (`360px`), Mobile (`390px`), Mobile Large (`430px`), Tablet Portrait (`768px`), Tablet Landscape / Small Desktop (`1024px`), Standard Laptop (`1280px`), Desktop (`1440px`), Wide Monitor (`1920px`).
- **Motion Rules:** Governed globally by `MotionProvider` (`reducedMotion="user"`) + component-level `useReducedMotion()`; short mechanical eases (`CALDIM_EASE = [0.16, 1, 0.3, 1]`, `140ms–350ms`); zero unbounded `rAF` carousels, infinite `animate-ping`/`animate-bounce`, or `filter: blur()` swaps.

### 3.2 Global CSS & Shared Design-System Governance
- **Controlled Refactoring Only:** Never perform broad or speculative CSS deletions in [app/globals.css](file:///C:/Users/USER/Caldim-website/app/globals.css) without first inspecting every component dependency and caller across both `/` and all inner routes.
- **Cascade & `@layer` Safety:** Move `.grid-caldim-asymmetric`, `.grid-caldim-editorial`, and `.grid-caldim-reverse` cleanly inside `@layer components` (after inspecting all consumers) so utility overrides like `hidden` and `lg:grid` work predictably under Tailwind CSS v4.
- **Standardized Interactive States:** Unify button primitives, keyboard `focus-visible` outlines, subtle hover borders (`#CBD5E1` / `#2563EB`), active tab indicators, and reduced-motion guards across all pages.
- **Mandatory Full-Matrix CSS Regression Gate (`18` Rendered Public Routes × `8` Viewports):** Every shared CSS change (tokens, spacing, typography utilities, cascade/@layer adjustments, or `.grid-caldim-*` classes) that could affect public styling requires default regression verification across **all 18 rendered public routes** (`/`, `/products`, `/services`, `/industries`, `/about`, `/contact`, `/privacy`, `/terms`, plus all **10 individual product detail URLs**: `/products/caltims`, `/products/calrims`, `/products/calbuy`, `/products/caltrack`, `/products/ai-beauty`, `/products/project-management`, `/products/calems`, `/products/warehouse-management`, `/products/asset-management`, and `/products/calmisc`) at **all 8 viewport widths (`1920px`, `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px`)**. Do not arbitrarily narrow regression testing to 9 sample routes; if a specific CSS change demonstrably cannot affect certain routes, a reduced test scope may be proposed only when the excluded routes and exact technical justification are explicitly documented (distinct from non-UI technical endpoints `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.png`, `/api/*`, and out-of-scope `/admin/*`).

---

## Part 4 — Homepage Restructuring Blueprint

### 4.1 Completed vs. Remaining Sections & Final Narrative Sequence
1. `Navbar` *(Done — Keep Protected)* `#FFFFFF` (`76px`)
2. `Hero` *(Done — Keep visual/copy; optional container alignment `1280px`)* `#071B34` (`100svh`)
3. `Intelligence Ecosystem / HeroOrchestrator` *(Done — Keep Protected)* `#F7F9FC`
4. `TrustedBy` *(Done — Move above `TransformationCanvas` in Phase 3B-6)* `#FFFFFF`
5. `About` *(Done — Keep Protected)* `#F7F9FC`
6. `Services` *(Done in Phase 3B-2A — Light 5/7 Editorial Index)* `#FFFFFF`
7. `Products` *(Done in Phase 3B-2B — Two-Tier 5×2 Index + 7/5 Dossier)* `#F7F9FC`
8. `AiAgents` *(Next: Phase 3B-3 — Crisp 10-Agent Studio Grid + Accessible ARIA Simulator Dialogs)* `#FFFFFF`
9. `Industries` *(Phase 3B-4 — 3×2 Equal-Height Sector Matrix, zero horizontal cutoff)* `#F7F9FC`
10. `WhyCALDIM` *(Phase 3B-4 — Light `4×2` Hairline Ledger cutting mobile `3,302px -> ~1,000px`)* `#FFFFFF`
11. `TransformationCanvas` *(Phase 3B-5 — Repositioned alongside Delivery, clean Stage Rail `00`–`08`)* `#EEF3F9`
12. `DevelopmentProcess` *(Phase 3B-5 — Light `01`–`07` Delivery Stepper w/ reduced-motion pause)* `#FFFFFF`
13. `Technologies` *(Phase 3B-5 — Static `3×2` Capability Matrix replacing `3×` CSS marquees)* `#F7F9FC`
14. `CTA` *(Phase 3B-6 — Distinct Executive Conversion Band above Footer)* `#0A223E`
15. `Footer` *(Phase 3B-6 — Unified `1280px` `.container-caldim`, static indicators, compact mobile)* `#071B34`

### 4.2 Whole-Homepage Cohesion & Scroll Continuity
The homepage (`app/page.tsx`) must be treated as **one unified editorial architecture** rather than a stack of independently styled sections:
- Every transition alternates cleanly across `#FFFFFF` -> `#F7F9FC` / `#EEF3F9` using crisp `1px solid #E2E8F0` hairlines (`Hero` and `CTA/Footer` act as intentional `#071B34`/`#0A223E` navy bookends), completely eliminating mid-page `#020C1B` dark bands.
- Shared visual elements (`.container-caldim` `1280px` spine, `IBM Plex Mono` numbered markers `01 // ...`, hairline bordered plates, restrained `#2563EB` accents) connect adjacent sections cleanly so section-to-section spacing, rhythm, and typography scale read cohesively across `1920px`, `1440px`, `1024px`, and `390px`/`360px`.
- Target full-document height drops from `~11,704px -> ~8,800px` (`1440px`) and **`~18,428px -> ~10,800px` (`360px`–`390px`)** via layout density rather than copy removal.

### 4.3 Mandatory Final Homepage Integration Gate (Post-Phase 3B-6)
The homepage redesign **cannot be declared complete** until Phase 3B-6 passes a dedicated full-page integration audit verifying:
1. All `15` homepage sections are visually integrated in the approved storytelling order inside `app/page.tsx`.
2. Full-page vertical rhythm, section spacing, surface alternation, and typographic hierarchy are visually reviewed end-to-end (top Hero to Footer seam).
3. Every section-to-section seam, shared visual motif, and container alignment aligns cleanly across desktop (`1440px` / `1920px`), tablet (`1024px` / `768px`), and mobile (`430px` / `390px` / `360px`).
4. All existing homepage copy, interactive tabs, anchors, links, and `10` AI agent simulators function identically.
5. `0` horizontal overflow across `360px–1920px`, `prefers-reduced-motion: reduce` verified everywhere, and multi-breakpoint full-page + section screenshots are reviewed and **explicitly approved by the owner**.

---

## Part 5 — Individual Page Redesign Concepts (Covering All 18 Rendered Public Routes Across 9 Concepts)

### 5.0 Critical Distinction Across the Three Product Surfaces
The three product interfaces serve distinct user workflows and **each requires its own dedicated layout, interaction model, and responsive design** (completing one never substitutes for updating the others):
1. **Homepage Products Section (`/#products`, `components/sections/Products.tsx`):** Two-tier `5×2` suite index + `7/5` summary dossier *(completed in Phase 3B-2B)*.
2. **Product Directory Page (`/products`, `app/products/page.tsx`):** Full-catalog media stage + interactive technical comparison matrix *(scheduled Phase 4)*.
3. **Individual Product Detail Pages (`/products/[product_id]`, `10` routes, `app/products/[product_id]/page.tsx`):** Deep engineering specification pages displaying every populated field from [data/products.json](file:///C:/Users/USER/Caldim-website/data/products.json) *(scheduled Phase 4)*.

### 5.1 Nine Public Page Redesign Concepts
1. **Homepage (`/`):** Asymmetric editorial narrative (`Authority -> Flagships -> Proof -> Pedigree -> Services -> Products -> Live AI Agents -> Verticals -> Differentiators -> Journey & Delivery -> Stack -> Conversion`), zero `#020C1B` dark bands mid-page, gated by Section 4.3 above.
2. **Products Directory (`/products`):** Light `#F7F9FC` Executive Page Header (fixing literal `**` markdown & `400` `h1`) -> Light-ceramic architectural Walkthrough Stage (`#FFFFFF` bordered media stage preserving configured YouTube and local video playback verbatim without rewriting configured `videoUrl` values, replacing the external `BigBuckBunny.mp4` fallback and broken `/api/admin/products` `401` fetch with an intentional branded fallback poster state when local `.mp4` files are absent, and removing the unexpected `window.history.replaceState` URL rewrite) -> Hairline Comparative Technical Matrix Table (`10` products) leading cleanly to `/products/{id}`.
3. **Individual Product Detail Pages (`/products/[product_id]`, all `10` products):** Light-first CALDIM 2.0 Engineering Product Specification architecture rendering available populated fields from [data/products.json](file:///C:/Users/USER/Caldim-website/data/products.json) cleanly without inventing missing metrics, capabilities, or workflow phases, and handling optional/missing fields (`workflow` absent on `calrims`, `caltrack`, `warehouse-management`) gracefully:
   - Asymmetric Product Hero (light `#FFFFFF`/`#F7F9FC` surface removing `.hero-bg` radial glow & `404` `/grid-pattern.svg`) preserving `category`, `<h1>` `name`, `tagline`, `Request Preview Access` (`/contact`), and `All Products` (`/products`), plus configured video/walkthrough stage with branded fallback poster if local video assets are unavailable (never loading unrelated stock video).
   - `7 / 5` Split System Overview (`description` + `contents` without unnecessary duplication) paired with `capabilities[]` and `metrics[]` (rendering `architectureHighlight` carefully or flagging `calmisc`'s duplicated value per Part 8).
   - Structured `Key System Features` (`features[]`), `Workflow Phases` timeline (`workflow.headline`, `description`, `phases[]` rendered conditionally only where present in `products.json`), and `Business Impact` (`whyChoose[]`) split band -> clean `Request Custom Implementation` CTA -> Footer (preserving all `10` exact product slugs and routes).
4. **Services (`/services`):** Light Page Hero (`h1` `800`) -> Editorial Discipline Modules (`5` cards with clean light header strips instead of full dark `#102A43` bars, numbered `01–05`, tech tags, 3 deliverables, `/contact?service={id}` CTA) -> Restrained Light/Secondary `#EEF3F9` `01–04` Delivery Lifecycle Grid (replacing dark `#102A43` radial grid) -> Crisp 3-Column Guarantee Ledger. Mobile `360px` trimmed from `10,680px -> ~5,000px`.
5. **Industries (`/industries`):** Replace `"Zero Cards • Panoramic Highway"` meta-copy + jarring `#0A192F`/`#020c1b` dark alternations with a disciplined **Quick Sector Jump Index (`01`–`06`)** + alternating `#FFFFFF` / `#F7F9FC` architectural Sector Case Blueprints (`Legacy Bottleneck` vs `CALDIM Transformation`, `4-Layer Software Architecture Stack`, preserved `/contact` CTAs). **All existing industry metrics (`-45%`, `+38%`, `-82%`, `99.99%`, etc.) are preserved intact** during visual restructuring without treating unverified figures as independently audited facts or inventing new numbers; any future metric copy change requires an explicit owner-approval checkpoint. Mobile `360px` reduced via compact accordion/layered stacks (`15,938px -> ~6,500px`).
6. **About (`/about`):** Retire full-screen fixed watermark & `var(--navy)` glow shields; elevate `Story`, `2×2` Proof Ledger (`2016`, `2025`, `10+`, `5+`), `Mission & Vision` asymmetric panels, accessible `CompanyCredentials` (`role="dialog"`, `Escape`, focus trap, preserving `D-U-N-S 86-039-9952` PDF/image previews), structured `6`-Node Engineering Principles selector (mobile-friendly interactive grid replacing fragile radial percentage positioning), and clean `2016 -> 2025+` CALDIM Timeline.
7. **Contact (`/contact`):** Server `page.tsx` wrapper exporting `Metadata` + Client Scoping Console: `#FFFFFF` Page Header -> Asymmetric `5 / 7` Grid featuring uniform CALDIM 2.0 hairline Contact/SLA/Office cards on left and clean Architectural Consultation Form on right (preserving exact `/api/contact` fields, Nodemailer submission, `/api/track`, and confidentiality notice).
8. **Privacy (`/privacy`) & 9. Terms (`/terms`):** Server `page.tsx` wrappers exporting page-specific `Metadata` & static effective date string + editorial `12-column` Legal Layout (`4-col` sticky Section Contents index on desktop + `8-col` `max-w-[70ch]` crisp `#FFFFFF` document sheet replacing `rounded-3xl shadow-xl` prose card).

---

## Part 6 — Shared Component Standardization Plan

- **`Navbar` (Protected Baseline):** Align inner container horizontal padding across breakpoints if needed with `.container-caldim` later; retain Executive Hairline bar, Services (`5`), Products (`10`), and mobile drawer untouched.
- **`Footer` (Standardize in Phase 3B-6):** Switch `.container-wide` -> `.container-caldim` (`1280px`), ground cleanly on `#071B34` with subtle top border, fix broken `h3` weights (`400 -> 600` semi-bold), replace `animate-bounce` / `animate-ping` / `📍` with crisp static Lucide `MapPin` markers, tighten mobile 2-col link columns (`1,595px -> ~920px`), preserve `D-U-N-S 86-039-9952` & links.
- **`CTA`:** Standardize `.type-heading` (`800`), crisp `#0A223E` framed band cleanly separated from `#071B34` Footer (`border-t border-white/10`), preserving IDs (`#cta`, `#cta-consultation-btn`, `#cta-products-btn`).
- **`Buttons / Forms / Modals / Tracker`:** Standardize all route CTAs on `.btn-caldim-primary` / `.btn-caldim-secondary`; enforce uniform border/focus ring styles on form inputs; upgrade `AiAgents` and `CompanyCredentials` modals to semantic `role="dialog"`; remove forced `scrollRestoration = "manual"` from [AnalyticsTracker.tsx](file:///C:/Users/USER/Caldim-website/components/shared/AnalyticsTracker.tsx) (or restrict only to intended analytics tracking without breaking browser Back navigation).
- **`WolfNavButton`:** Flagged for explicit owner confirmation (keep bottom-right interactive `GameCenter` easter-egg widget or dock safely above Footer clearance).

---

## Part 7 — Phased Implementation Roadmap & Governance

### Mandatory Phase Execution Governance
Every phase below operates under these non-negotiable engineering controls:
1. **Investigate Before Implementing:** Inspect every target component, dependency, CSS caller, and content record before writing code.
2. **Explicit Owner Approval Gate:** No phase starts without explicit owner sign-off, and execution **STOPS after each phase** for review.
3. **Strict File Scope:** Only files explicitly approved for the active phase may be modified. No backend, `/api/*`, CMS, `data/products.json`, middleware, or auth changes unless separately authorized.
4. **100% Content, Route & Logic Preservation:** Zero deletion or silent rewriting of business copy, metrics, product IDs, anchors, or integrations.
5. **Local-Only Discipline:** Zero GitHub operations (`commit`, `push`, `pull`, `merge`, `branch`) and zero deployments.
6. **Mandatory QA & Visual Evidence per Phase:** Run `npx tsc --noEmit`, `npm run build`, and live desktop/tablet/mobile browser verification (capturing before/after screenshots + `prefers-reduced-motion` checks).

| Phase | Objective & Scope | Expected Result | Primary Files | Functional Risks & QA Focus | Approval Gate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Phase 3B-3** | AI Agents Interactive Studio | Crisp `10`-agent directory (`#ai-agents`) + accessible ARIA simulator modals (`role="dialog"`, `Escape`) | `components/sections/AiAgents.tsx` | All `10` internal simulator flows work end-to-end; zero continuous `rAF` scrolling | Stop after `3B-3` QA |
| **Phase 3B-4** | Industries & WhyCALDIM Unification | Light `3×2` Sector Matrix + `4×2` Hairline Differentiator Ledger (`3,302px -> ~1,000px` mobile) | `Industries.tsx`, `WhyCALDIM.tsx` | Preserves all existing industry content, `/industries#<id>` links & `h2` weights | Stop after `3B-4` QA |
| **Phase 3B-5** | Process, Transformation & Stack | Repositionable light `00–08` stage stepper, `01–07` process rail, static `3×2` Technologies matrix | `TransformationCanvas.tsx`, `DevelopmentProcess.tsx`, `Technologies.tsx` | Zero SMIL/marquee motion leakage; `useReducedMotion()` verified | Stop after `3B-5` QA |
| **Phase 3B-6** | Homepage Spine, CTA, Footer & Controlled CSS Hygiene | Reordered `app/page.tsx`, `1280px` Footer & CTA refinement, dependency-checked `@layer` grid fix & valid font-weight migration in `globals.css` | `app/page.tsx`, `CTA.tsx`, `Footer.tsx`, `Hero.tsx`, `globals.css` | **Default 18 rendered public routes × 8 viewports (`1920, 1440, 1280, 1024, 768, 430, 390, 360px`) CSS regression check** (any reduced scope requires documented excluded routes & technical justification) + **Mandatory Final Homepage Integration Gate (Section 4.3)** | Stop & Owner Full-Homepage Sign-Off |
| **Phase 4** | Separate `/products` Directory & `10` `/products/[product_id]` Detail Pages | Light `/products` directory showcase (fixes `401`, `**`, `replaceState`, branded video fallback replacing `BigBuckBunny`) + rich CALDIM 2.0 `/products/[product_id]` template (`metrics`, `features`, `workflow`, `whyChoose`, graceful missing fields) | `app/products/page.tsx`, `app/products/[product_id]/page.tsx`, `app/sitemap.ts` (if approved) | All `10` routes `200`; `0` `/grid-pattern.svg` `404`; YouTube + local video preserved w/ branded poster fallback | Stop after `Phase 4` QA |
| **Phase 5** | Services & Industries Inner Pages | Unified light editorial `/services` & `/industries` removing dark strips & broken `font-900` weights; preserves all existing industry metrics intact | `app/services/page.tsx`, `ServicesContent.tsx`, `app/industries/page.tsx` | Anchor deep links (`/services#...`, `/industries#...`) scroll accurately; mobile height compacted; owner-approval gate for any metric copy edits | Stop after `Phase 5` QA |
| **Phase 6** | About, Contact & Legal Pages + SEO Metadata | Editorial `/about` + `CompanyCredentials` ARIA dialog + light `CoreValues`, polished `/contact` & `/privacy`/`/terms` w/ metadata | `app/about/*`, `components/about/*`, `app/contact/*`, `app/privacy/*`, `app/terms/*`, `app/layout.tsx`, `AnalyticsTracker.tsx` | Contact `/api/contact` submit, D-U-N-S PDF/modal preview, legal metadata & browser scroll restoration; **all 18 rendered public routes × 8 viewports (`1920..360px`) final QA** | Final Website QA & Owner Sign-Off |

---

## Part 8 — Content & Functionality Preservation Matrix + Owner-Approval Conflict Ledger

| Domain | Protected Content & Business Logic | Verification Check |
| :--- | :--- | :--- |
| **Products (`10` IDs)** | `caltims`, `calrims`, `calbuy`, `caltrack`, `ai-beauty`, `project-management`, `calems`, `warehouse-management`, `asset-management`, `calmisc` (`data/products.json` read-only) | `10 / 10` routes `200`; `/`, `/products`, `/products/[product_id]` preserve all non-empty fields gracefully |
| **Product Video Sources** | Configured `videoUrl` values (YouTube & local `/Product Videos/*.mp4`) preserved verbatim cleanly | YouTube & local playback kept where configured; branded poster fallback when local asset unavailable (never unrelated stock video) |
| **Services (`5` + `9`)** | `9` homepage services (`/services#enterprise`..`consulting`) + `5` deep discipline blocks (`/contact?service=...`) | All anchors scroll smoothly; preselected query params remain intact |
| **AI Agents (`10`)** | All `10` interactive simulator components (`ProcurementSimulator`..`AssetManagementSimulator`) | Interactive transcripts & simulations unaffected |
| **Industries (`6`)** | `construction`, `manufacturing`, `automotive`, `finance`, `retail`, `logistics` + all existing figures/metrics preserved verbatim | Homepage -> `/industries#<id>` anchors preserved; unverified metrics not framed as independently verified |
| **Credentials & Legal** | `D-U-N-S 86-039-9952`, GST `33AAGCC4916J1ZP`, `CALDIM ENGINEERING PRIVATE LIMITED`, Chennai & Hosur offices | Certificate image & PDF preview intact |
| **APIs & Admin CMS** | `/api/contact` (Nodemailer), `/api/track`, `/api/videos/[productId]`, `/api/admin/*`, `middleware.ts`, `lib/auth.ts` | Zero backend modifications |

### Conflicting Content, Asset Availability Gaps & Owner-Approval Checkpoints
*(Preserved verbatim during visual phases; zero silent deletions or fabrications. Each item below requires explicit **Owner Approval** before any copy or URL alteration.)*

1. **Unverified Industry Metrics (`Industries.tsx` & `/industries`):** Existing figures (`89.4%`, `1,450 tx/s`, `99.98%`, `-45%`, `+38%`, `-82%`, `94.8%`, `0.02%`, etc.) and `"Docker"` duplicated in `Technologies.tsx` are retained intact cleanly as existing copy without presenting unverified values as audited claims. **Owner Checkpoint:** Confirm whether to retain as-is, supply verified replacement values, or approve removal.
2. **Product & Tenure Copy:** `AboutSection` lists `"1+ Years"` & `"15+ Products"`, vs `app/about/page.tsx` (`"2016"` founded, `"2025"` software division, `"10+"` Products) and `10` entries in `data/products.json`. **Owner Checkpoint:** Confirm whether to align figures cleanly.
3. **Phone Discrepancy:** `Footer` (`+91 8925862845 | +91 4344-6100737`, Chennai `248-455 3855`, Hosur `04344610637`) vs `/contact` (`+91 9952968294`, `+91 4344-610637`). **Owner Checkpoint:** Confirm authoritative numbers before `Phase 3B-6`.
4. **Environment Asset Availability vs. Application Code Defects:**
   - **Missing Local Assets (Environment/Deployment State):** `/Product Videos/*.mp4` files are absent from local `public/` (`404` on `/api/videos/[productId]` locally, falling back to `/var/www/Expo-Page/public` on VPS). UI must render an intentional branded poster fallback when video files are missing without rewriting configured `videoUrl` values in `products.json`.
   - **Application Code Defects (Safe to Fix in Phases 4–6 With Approval):** `BigBuckBunny.mp4` hardcoded demo fallback in `/products`, `404` `/logo.png` in JSON-LD (`app/layout.tsx` -> `/logo/image.png`), `404` `/grid-pattern.svg` in `/products/[product_id]`, literal markdown `**Cinematic Video Stage**`, unintended `history.replaceState` rewrite on `/products`, and `6` omitted product URLs in `app/sitemap.ts`.
5. **UX & Copy Decisions:** Confirm retention/docking of `WolfNavButton` (`GameCenter`), removal of `scrollRestoration = "manual"` in `AnalyticsTracker.tsx`, and exact wording of `DevelopmentProcess` (`"self-automates step by step right before your eyes"`).

---

## Part 9 — Risk Register

1. **Routing & Hash Anchor Regressions (`Medium`):** Removing or renaming `id` anchors (`#services`, `#industries`, `#about`, `#products`, `/services#enterprise`, `/industries#construction`) or reordering `app/page.tsx` breaks Navbar/CTA deep links. *Mitigation:* Preserve exact DOM IDs across every phase.
2. **SEO & Metadata Regressions (`High` Currently -> Fixed in Phases 4–6):** `"use client"` page components block route `metadata` exports and missing `6` routes in `sitemap.ts` limit indexing. *Mitigation:* Convert top-level `/products`, `/industries`, `/contact`, `/privacy`, `/terms` into Server Components wrapping modular Client islands.
3. **Product Interface Fragmentation & Media Availability Risk (`Medium`):** Treating homepage `#products`, `/products`, or `/products/[product_id]` as interchangeable misses unique interactive requirements, while local missing `.mp4` files trigger broken media or unwanted `BigBuckBunny.mp4` fallback. *Mitigation:* Design each surface independently per Section 5.0 and implement clean branded fallback posters preserving configured `videoUrl`s.
4. **Unverified Metric Framing & Silent Edits (`Medium`):** Accidentally rewriting, fabricating, or removing unverified numbers in `Industries` or `products.json` violates business truth. *Mitigation:* Treat existing metrics as fixed copy pending explicit owner approval.
5. **Unlayered CSS Specificity & Broad Cleanup Regressions (`High`):** Unlayered `.grid-caldim-asymmetric`, `.grid-caldim-editorial`, `.grid-caldim-reverse` in `globals.css` override `@layer utilities` `.hidden` in Tailwind v4, while uninspected global CSS deletions break inner pages. *Mitigation:* Audit all callers before editing `globals.css` in Phase 3B-6 and validate all **18 rendered public routes × 8 viewports (`1920px`, `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px`)** (any reduced scope must explicitly document excluded routes and technical justification).
6. **Typography Wrapping Shifts (`Medium`):** Fixing `font-900/800/700` to authentic bold/extrabold weights (`700/800`) widens glyph horizontal advance vs `400`, which can wrap titles at `1024px` and `360px`. *Mitigation:* Verify line wrapping cleanly across all `8` breakpoints (`1920..360`) on every phase.
7. **Animation & Performance Risks (`Medium`):** Continuous `requestAnimationFrame` (`AiAgents`), CSS infinite marquees (`Technologies`), scroll-driven `opacity` layers (`AnimatedWatermark`), and unlabelled dialogs degrade mobile FPS and screen-reader usability. *Mitigation:* Enforce `useReducedMotion()` and accessible ARIA dialogs consistently.

