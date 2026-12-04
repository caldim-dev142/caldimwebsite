"use client";

import React from "react";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Cpu,
  GitBranch,
  Layers,
  LayoutGrid,
  Network,
  Server,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
  Calculator,
} from "lucide-react";
import {
  CALDIM_TEXT_TIMING,
  FadeUp,
  MaskedHeading,
  SectionEyebrow,
  StaggerText,
} from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import {
  BUSINESS_BENEFITS,
  CALPROJECTS_HERO_HIGHLIGHTS,
  CALPROJECTS_STAKEHOLDERS,
  KEY_TECHNICAL_FEATURES,
  TECH_STACK_LAYERS,
} from "./calprojectsData";
import {
  ArchitectureLinkagesExplorer,
  HeroSystemTopologyCard,
  MathematicalFormulasAccordion,
  ModulesExplorer,
  OperationalWorkflowExplorer,
  RoleHierarchyExplorer,
  StateMachineExplorer,
} from "./CalProjectsVisuals";

const SECTION_NAV_LINKS = [
  { label: "01 Overview", href: "#calprojects-hero" },
  { label: "02 Architecture", href: "#platform-architecture" },
  { label: "03 Roles & RBAC", href: "#roles-access" },
  { label: "04 18 Modules", href: "#modules" },
  { label: "05 Linkages", href: "#architecture-linkages" },
  { label: "06 Workflow", href: "#workflow" },
  { label: "07 State Governance", href: "#state-machines" },
  { label: "08 Key Features", href: "#key-features" },
  { label: "09 Formulas", href: "#mathematical-models" },
  { label: "10 Benefits", href: "#business-benefits" },
] as const;

export const CalProjectsProductPage: React.FC = () => {
  return (
    <main id="main-content" className="relative overflow-x-clip bg-white">
      {/* ══════════════════════════════════════════════════════════════════
          SECTION A: PRODUCT INTRODUCTION (HERO)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="calprojects-hero"
        aria-labelledby="calprojects-hero-heading"
        className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 bg-[#EDF4FF] border-b border-[#D9E2EE] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-65"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% -15%, rgba(37, 99, 235, 0.14), transparent 70%)",
          }}
        />

        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
            {/* Left Copy Column (7 cols) */}
            <div className="lg:col-span-7 text-left">
              <SectionEyebrow
                trigger="mount"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-5 shadow-2xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>ENTERPRISE PROGRAM GOVERNANCE · PRODUCTION RELEASE V1.0</span>
              </SectionEyebrow>

              <StaggerText
                as="div"
                trigger="mount"
                delay={0.03}
                yOffset={10}
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#56616D] mb-2"
              >
                CALProjects
              </StaggerText>

              <MaskedHeading
                as="h1"
                id="calprojects-hero-heading"
                trigger="mount"
                className="font-display text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold text-[#17191C] tracking-[-0.03em] leading-[1.07] mb-5"
              >
                Industrial &amp; Automotive Program Management,{" "}
                <span className="text-[#27313A]">
                  Analytics &amp; Governance Platform.
                </span>
              </MaskedHeading>

              <StaggerText
                trigger="mount"
                delay={0.12}
                className="font-sans text-base sm:text-[17px] text-[#56616D] leading-[1.65] font-normal max-w-2xl mb-6"
              >
                Built to replace fragmented spreadsheets, siloed status emails, and manual reporting cycles, CALProjects unifies end-to-end program delivery across engineering, manufacturing, quality, procurement, finance, and executive leadership—orchestrating CPM scheduling, 5-stage automotive gateways, Capex/Revenue budgets, dynamic SQL tracker ingestion, AI MOM capture, automated escalation, DV/PV/PPAP quality tracking, 8D complaints, and predictive risk scoring.
              </StaggerText>

              {/* Core Documented Highlights */}
              <FadeUp delay={0.18}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl mb-7">
                  {CALPROJECTS_HERO_HIGHLIGHTS.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#D9E2EE] text-xs sm:text-[13px] font-semibold text-[#27313A] shadow-2xs"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#2563EB] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </FadeUp>

              {/* Hero CTAs */}
              <FadeUp delay={0.22}>
                <div className="flex flex-wrap items-center gap-3.5 mb-7">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon="arrow"
                    aria-label="Request a CALProjects Demo"
                  >
                    Request a Demo
                  </Button>
                  <Button
                    href="#modules"
                    variant="secondary"
                    size="lg"
                    icon="arrow-down"
                    aria-label="Explore All 18 CALProjects Modules"
                  >
                    Explore 18 Modules
                  </Button>
                </div>
              </FadeUp>

              {/* Connected Stakeholder Functions */}
              <FadeUp delay={0.26}>
                <div className="pt-5 border-t border-[#D9E2EE] flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] mr-1">
                    Unifies:
                  </span>
                  {CALPROJECTS_STAKEHOLDERS.map((stakeholder) => (
                    <span
                      key={stakeholder}
                      className="px-2.5 py-1 rounded-full bg-white/90 border border-[#D9E2EE] font-sans text-[11.5px] font-medium text-[#27313A]"
                    >
                      {stakeholder}
                    </span>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Right Visual Column (5 cols): Source-Grounded Relational Architecture Overview */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.14}>
                <HeroSystemTopologyCard />
              </FadeUp>
            </div>
          </div>

          {/* Section Jump Navigation */}
          <nav
            aria-label="CALProjects page sections"
            className="mt-10 pt-5 border-t border-[#D9E2EE] flex flex-wrap items-center gap-2 text-xs font-mono"
          >
            {SECTION_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#D9E2EE] text-[#27313A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors font-semibold"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION B: PLATFORM ARCHITECTURE (9 DOCUMENTED STACK LAYERS)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="platform-architecture"
        aria-labelledby="platform-architecture-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-10 sm:mb-12">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Server size={14} aria-hidden="true" />
                <span>PLATFORM ARCHITECTURE · 9 TECHNOLOGY LAYERS</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="platform-architecture-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Modular FastAPI, React &amp; PostgreSQL Foundation
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Engineered around a FastAPI modular monolith with synchronous and asynchronous PostgreSQL persistence, WebSocket state synchronization, statistical forecasting, and Model Context Protocol integration.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {TECH_STACK_LAYERS.map((layer, idx) => (
              <div
                key={layer.id}
                className="rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-5 sm:p-6 flex flex-col justify-between hover:bg-white hover:border-[#2563EB]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                      LAYER 0{idx + 1}
                    </span>
                    <Cpu size={16} className="text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#27313A] tracking-tight mb-2">
                    {layer.layer}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed mb-4">
                    {layer.summary}
                  </p>
                </div>
                <div className="pt-3.5 border-t border-[#D9E2EE]/80 flex flex-wrap gap-1.5">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#D9E2EE] font-mono text-[11px] font-medium text-[#27313A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION C: USER ROLES & ACCESS CONTROL HIERARCHY
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="roles-access"
        aria-labelledby="roles-access-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Users size={14} aria-hidden="true" />
                <span>USER ROLES &amp; ACCESS CONTROL HIERARCHY</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="roles-access-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Seven Default Roles &amp; Scoped Data Isolation
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Every authenticated request performs real-time RBAC synchronization against database role permissions, project allocations, department isolation boundaries, and field-level masking.
            </StaggerText>
          </div>

          <RoleHierarchyExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION D: ALL 18 CORE FUNCTIONAL MODULES
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="modules"
        aria-labelledby="modules-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Layers size={14} aria-hidden="true" />
                <span>CORE FUNCTIONAL MODULES · COMPLETE 18-MODULE SUITE</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="modules-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Eighteen Distinct Enterprise Program Modules
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Filter by operational domain or inspect any individual module below—preserving every backend router service, relational store, and workspace responsibility documented in CALProjects.
            </StaggerText>
          </div>

          <ModulesExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION E: SYSTEM ARCHITECTURE & MODULE LINKAGES
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="architecture-linkages"
        aria-labelledby="architecture-linkages-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Network size={14} aria-hidden="true" />
                <span>SYSTEM ARCHITECTURE &amp; MODULE LINKAGES</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="architecture-linkages-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Relational Backbone &amp; Event-Driven Interconnections
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Anchored on departments, employees, and dual project keys (integer PK, PRJxxx code, and cascaded project names) connecting milestones, gateways, budgets, trackers, meetings, quality, and AI predictions.
            </StaggerText>
          </div>

          <ArchitectureLinkagesExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION F: END-TO-END OPERATIONAL WORKFLOW
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Workflow size={14} aria-hidden="true" />
                <span>END-TO-END OPERATIONAL WORKFLOW · 6 STAGES</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="workflow-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                From Onboarding &amp; Master Setup to Board Reporting
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Select any stage in the documented six-phase lifecycle to inspect module handoffs, governance validations, and executive outputs.
            </StaggerText>
          </div>

          <OperationalWorkflowExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION G: STATE MACHINE GOVERNANCE
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="state-machines"
        aria-labelledby="state-machines-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <GitBranch size={14} aria-hidden="true" />
                <span>STATE MACHINE GOVERNANCE · 5 CRITICAL ENTITIES</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="state-machines-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Backend-Enforced Lifecycles &amp; Preconditions
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Every critical program entity transitions through deterministic server-validated states with explicit actor triggers and precondition guards.
            </StaggerText>
          </div>

          <StateMachineExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION H: KEY FEATURES & TECHNICAL INTELLIGENCE
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="key-features"
        aria-labelledby="key-features-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-10 sm:mb-12">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>KEY FEATURES &amp; TECHNICAL INTELLIGENCE</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="key-features-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Eight Documented Platform Intelligence Engines
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Engineered to eliminate manual spreadsheet reconciliation while preserving spreadsheet productivity, rigorous automotive quality gates, and cryptographic access security.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {KEY_TECHNICAL_FEATURES.map((feat) => (
              <div
                key={feat.number}
                className="rounded-2xl bg-white border border-[#D9E2EE] p-6 sm:p-7 flex flex-col justify-between hover:border-[#2563EB]/45 transition-colors shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded-md bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-xs font-bold text-[#2563EB]">
                      CAPABILITY {feat.number}
                    </span>
                    <Activity size={17} className="text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#27313A] tracking-tight mb-2.5">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed mb-5">
                    {feat.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-[#D9E2EE]/80">
                  {feat.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#27313A]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug text-[#56616D]">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION I: MATHEMATICAL & BUSINESS CALCULATIONS
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="mathematical-models"
        aria-labelledby="mathematical-models-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Calculator size={14} aria-hidden="true" />
                <span>MATHEMATICAL FORMULAS &amp; BUSINESS CALCULATIONS</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="mathematical-models-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Exact Scheduling, Maturity, Budget &amp; Risk Calculations
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Expand any engineering formula block to inspect the deterministic calculations driving Critical Path floats, WBS progress rollups, gateway maturity, procurement contingency, urgency weights, composite health, and forecasting.
            </StaggerText>
          </div>

          <MathematicalFormulasAccordion />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION J: BUSINESS BENEFITS
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="business-benefits"
        aria-labelledby="business-benefits-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-10 sm:mb-12">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <TrendingUp size={14} aria-hidden="true" />
                <span>BUSINESS BENEFITS</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="business-benefits-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Operational Outcomes Grounded in Platform Architecture
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Six core program advantages achieved by replacing siloed spreadsheets and manual reporting with unified relational and event-driven execution.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:border-[#2563EB]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-9 h-9 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center">
                      <BarChart3 size={17} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#2563EB]">
                      {benefit.number}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#27313A] tracking-tight mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          FINAL CTA & MASTER RISING FOOTER
         ══════════════════════════════════════════════════════════════════ */}
      <div
        id="product-detail-footer-container"
        className="stage-footer-container relative"
        style={{ zIndex: 50, backgroundColor: "#FFFFFF" }}
      >
        <div className="stage-footer-pinned-track">
          <section
            aria-labelledby="calprojects-final-cta-heading"
            className="stage-pinned-white min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-t border-[#D9E2EE] relative overflow-hidden"
          >
            <div className="container-narrow text-center relative z-10">
              <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-5 shadow-2xs">
                <span>CALProjects · ENTERPRISE PROGRAM GOVERNANCE</span>
              </SectionEyebrow>

              <MaskedHeading
                as="h2"
                id="calprojects-final-cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#17191C] tracking-tight leading-[1.1] mb-4"
              >
                Unify Industrial &amp; Automotive Program Delivery in One Platform
              </MaskedHeading>

              <StaggerText
                delay={CALDIM_TEXT_TIMING.body.delay}
                className="font-sans text-base sm:text-lg text-[#56616D] font-normal leading-relaxed max-w-2xl mx-auto mb-8"
              >
                Schedule a technical walkthrough with our engineering team to review CALProjects&apos; 18 integrated modules, RBAC architecture, CPM scheduling, gateway quality governance, and analytics capabilities.
              </StaggerText>

              <FadeUp delay={0.2}>
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon="arrow"
                    aria-label="Request a CALProjects Demo"
                  >
                    Request a CALProjects Demo
                  </Button>
                  <Button
                    href="/products"
                    variant="secondary"
                    size="lg"
                    aria-label="Return to all CALDIM products"
                  >
                    <LayoutGrid size={15} className="mr-1.5" aria-hidden="true" />
                    All CALDIM Products
                  </Button>
                </div>
              </FadeUp>
            </div>
          </section>
        </div>

        <Footer className="stage-footer-rising" />
      </div>
    </main>
  );
};

export default CalProjectsProductPage;
