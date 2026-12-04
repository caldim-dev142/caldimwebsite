"use client";

import React from "react";
import {
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  HardHat,
  Layers,
  LayoutGrid,
  Palette,
  ShieldCheck,
  TrendingUp,
  Truck,
  Wallet,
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
  DASH_AI_CAPABILITIES,
  DESIGN_COMMERCIAL_PILLARS,
  FINANCE_BI_PILLARS,
  HERO_AUDIENCE_TAGS,
  HERO_HIGHLIGHTS,
  PROCUREMENT_INVENTORY_PILLARS,
  PROJECT_SITE_PILLARS,
  SECURITY_GOVERNANCE_PILLARS,
  VOOMET_BUSINESS_BENEFITS,
  VOOMET_TECH_STACK,
  type CapabilityHighlightBlock,
} from "./interiorManagementData";
import {
  InteriorLifecycleExplorer,
  VoometModulesExplorer,
  VoometTwoPanelHeroCard,
  WorkspaceDomainsExplorer,
} from "./InteriorManagementVisuals";

const SECTION_QUICK_LINKS = [
  { label: "01 Overview", href: "#interior-hero" },
  { label: "02 Workspace", href: "#workspace-architecture" },
  { label: "03 29 Modules", href: "#module-explorer" },
  { label: "04 Lifecycle", href: "#project-lifecycle" },
  { label: "05 Design & BOQ", href: "#design-commercial" },
  { label: "06 Site Ops", href: "#project-site-ops" },
  { label: "07 Procurement", href: "#procurement-inventory" },
  { label: "08 Finance", href: "#finance-bi" },
  { label: "09 Dash AI", href: "#ai-workspace-dash" },
  { label: "10 Security", href: "#enterprise-security" },
  { label: "11 Tech Stack", href: "#tech-stack" },
  { label: "12 Benefits", href: "#business-benefits" },
] as const;

interface PillarBandProps {
  id: string;
  eyebrow: string;
  eyebrowIcon: React.ElementType;
  heading: string;
  intro: string;
  pillars: CapabilityHighlightBlock[];
  surface?: "white" | "soft" | "sky";
}

function CapabilityPillarBand({
  id,
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  heading,
  intro,
  pillars,
  surface = "white",
}: PillarBandProps) {
  const sectionBg =
    surface === "sky"
      ? "bg-[#EDF4FF]"
      : surface === "soft"
      ? "bg-[#F8FAFC]"
      : "bg-[#FFFFFF]";
  const cardBg = surface === "white" ? "bg-[#F8FAFC]" : "bg-[#FFFFFF]";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-16 sm:py-20 lg:py-24 ${sectionBg} border-b border-[#D9E2EE]`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-10 sm:mb-12">
          <div className="max-w-2xl text-left">
            <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
              <EyebrowIcon size={14} aria-hidden="true" />
              <span>{eyebrow}</span>
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id={`${id}-heading`}
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              {heading}
            </MaskedHeading>
          </div>
          <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
            {intro}
          </StaggerText>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className={`rounded-2xl ${cardBg} border border-[#D9E2EE] p-6 sm:p-7 flex flex-col justify-between hover:border-[#2563EB]/45 transition-colors`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold text-[#2563EB]">
                    PILLAR {pillar.number}
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold text-[#56616D]">
                    {pillar.subtitle}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#27313A] tracking-tight mb-4">
                  {pillar.title}
                </h3>
                <ul className="space-y-2.5 pt-4 border-t border-[#D9E2EE]/80">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#27313A]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug text-[#56616D]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const InteriorManagementProductPage: React.FC = () => {
  return (
    <main id="main-content" className="relative overflow-x-clip bg-white">
      {/* ══════════════════════════════════════════════════════════════════
          1. PRODUCT HERO
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="interior-hero"
        aria-labelledby="interior-hero-heading"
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
                <span>VOOMET PLATFORM · MULTI-TENANT AI-NATIVE INTERIOR SAAS ERP</span>
              </SectionEyebrow>

              <StaggerText
                as="div"
                trigger="mount"
                delay={0.03}
                yOffset={10}
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#56616D] mb-2"
              >
                Interior Management · Powered by VOOMET
              </StaggerText>

              <MaskedHeading
                as="h1"
                id="interior-hero-heading"
                trigger="mount"
                className="font-display text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold text-[#17191C] tracking-[-0.03em] leading-[1.07] mb-5"
              >
                Manage Every Interior Project.{" "}
                <span className="text-[#27313A]">From Design to Handover.</span>
              </MaskedHeading>

              <StaggerText
                trigger="mount"
                delay={0.12}
                className="font-sans text-base sm:text-[17px] text-[#56616D] leading-[1.65] font-normal max-w-2xl mb-6"
              >
                Built on the VOOMET multi-tenant, AI-native SaaS ERP platform for interior design studios, turnkey residential and commercial fit-out contractors, and interior execution teams—unifying lead capture, customer management, design studio sign-offs, BOQ estimation, proposals, procurement, inventory, site execution, change orders, quality snags, handover/warranty, and financial reconciliation on PostgreSQL and Prisma.
              </StaggerText>

              {/* Hero Key Highlights */}
              <FadeUp delay={0.18}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl mb-7">
                  {HERO_HIGHLIGHTS.map((highlight) => (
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
                    aria-label="Discuss Interior Management with CALDIM"
                  >
                    Discuss Interior Management
                  </Button>
                  <Button
                    href="#module-explorer"
                    variant="secondary"
                    size="lg"
                    icon="arrow-down"
                    aria-label="Explore all VOOMET Interior Management modules"
                  >
                    Explore 29 Modules
                  </Button>
                </div>
              </FadeUp>

              {/* Built For Strip */}
              <FadeUp delay={0.26}>
                <div className="pt-5 border-t border-[#D9E2EE] flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] mr-1">
                    Purpose-built for:
                  </span>
                  {HERO_AUDIENCE_TAGS.map((audience) => (
                    <span
                      key={audience}
                      className="px-2.5 py-1 rounded-full bg-white/90 border border-[#D9E2EE] font-sans text-[11.5px] font-medium text-[#27313A]"
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Right Visual Column (5 cols): Interactive Two-Panel Architecture Diagram */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.14}>
                <VoometTwoPanelHeroCard />
              </FadeUp>
            </div>
          </div>

          {/* Section Quick Navigation */}
          <nav
            aria-label="Interior Management page sections"
            className="mt-10 pt-5 border-t border-[#D9E2EE] flex flex-wrap items-center gap-2 text-xs font-mono"
          >
            {SECTION_QUICK_LINKS.map((item) => (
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
          2. UNIFIED WORKSPACE ARCHITECTURE (6 NAVIGATION DOMAINS)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="workspace-architecture"
        aria-labelledby="workspace-architecture-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-10 sm:mb-12">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Briefcase size={14} aria-hidden="true" />
                <span>TWO-PANEL WORKSPACE NAVIGATION ARCHITECTURE</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="workspace-architecture-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Six Connected Navigation Domains. Dynamic RBAC Filtering.
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              VOOMET pairs a fixed vertical Primary Navigation Rail across Work, Studio, Projects, Operations, Finance, and Admin with a Contextual Module Sidebar filtered by RBAC permissions and active plan entitlements.
            </StaggerText>
          </div>

          <WorkspaceDomainsExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          3. COMPLETE FUNCTIONAL MODULE EXPLORER (ALL 29 MODULES)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="module-explorer"
        aria-labelledby="module-explorer-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Layers size={14} aria-hidden="true" />
                <span>COMPLETE FUNCTIONAL MODULE EXPLORER · 29 MODULES</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="module-explorer-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Every Documented Module Across All Six Domains
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Inspect every individual VOOMET module with its dedicated purpose, key capabilities, and enforced RBAC permission or subscription entitlement guard.
            </StaggerText>
          </div>

          <VoometModulesExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. END-TO-END INTERIOR PROJECT LIFECYCLE (12 STAGES)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="project-lifecycle"
        aria-labelledby="project-lifecycle-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Compass size={14} aria-hidden="true" />
                <span>END-TO-END INTERIOR PROJECT LIFECYCLE · 12 STAGES</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="project-lifecycle-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                From Lead Capture to Final Financial Reconciliation
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Select any stage in the twelve-step interior fit-out lifecycle to trace how customer accounts, design revisions, BOQs, procurement, site DPRs, quality snags, and accounting interconnect.
            </StaggerText>
          </div>

          <InteriorLifecycleExplorer />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. DESIGN & COMMERCIAL MANAGEMENT
         ══════════════════════════════════════════════════════════════════ */}
      <CapabilityPillarBand
        id="design-commercial"
        eyebrow="STUDIO DOMAIN · DESIGN & COMMERCIAL MANAGEMENT"
        eyebrowIcon={Palette}
        heading="Design Studio Alignment Meets Structured Commercial Control"
        intro="Connect room-wise moodboards, 2D/3D drawing revisions, and FF&E specifications directly into parametric BOQ estimations, versioned snapshots, and client-signed contracts."
        pillars={DESIGN_COMMERCIAL_PILLARS}
        surface="white"
      />

      {/* ══════════════════════════════════════════════════════════════════
          6. PROJECT EXECUTION & SITE OPERATIONS
         ══════════════════════════════════════════════════════════════════ */}
      <CapabilityPillarBand
        id="project-site-ops"
        eyebrow="PROJECTS DOMAIN · PROJECT EXECUTION & SITE OPERATIONS"
        eyebrowIcon={HardHat}
        heading="Daily Site Accountability, Variation Control & Handover Readiness"
        intro="Give project managers and site supervisors shared visibility across Gantt schedules, Daily Progress Reports, contractor attendance, BOQ material consumption, change orders, snag closures, and warranty dossiers."
        pillars={PROJECT_SITE_PILLARS}
        surface="soft"
      />

      {/* ══════════════════════════════════════════════════════════════════
          7. PROCUREMENT & INVENTORY INTELLIGENCE
         ══════════════════════════════════════════════════════════════════ */}
      <CapabilityPillarBand
        id="procurement-inventory"
        eyebrow="OPERATIONS DOMAIN · PROCUREMENT & INVENTORY INTELLIGENCE"
        eyebrowIcon={Truck}
        heading="Procure-to-Pay Orchestration & Multi-Warehouse Stock Control"
        intro="Link BOQ material demand seamlessly to Purchase Requests, multi-vendor RFQ comparisons, GST Purchase Orders, Goods Receipts, supplier scorecards, subcontractor work orders, and warehouse stock levels."
        pillars={PROCUREMENT_INVENTORY_PILLARS}
        surface="white"
      />

      {/* ══════════════════════════════════════════════════════════════════
          8. FINANCE & BUSINESS INTELLIGENCE
         ══════════════════════════════════════════════════════════════════ */}
      <CapabilityPillarBand
        id="finance-bi"
        eyebrow="FINANCE DOMAIN · FINANCE & BUSINESS INTELLIGENCE"
        eyebrowIcon={Wallet}
        heading="Real-Time Project Margins, GST Collections & 3-Way Match Control"
        intro="Track budgets against actual material, labor, subcontract, and logistics expenditures with DECIMAL(18,4) precision, milestone GST invoicing, PO/GRN three-way matching, and exportable accounting BI."
        pillars={FINANCE_BI_PILLARS}
        surface="sky"
      />

      {/* ══════════════════════════════════════════════════════════════════
          9. AI WORKSPACE — DASH
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="ai-workspace-dash"
        aria-labelledby="ai-workspace-dash-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Bot size={14} aria-hidden="true" />
                <span>WORK DOMAIN · AI WORKSPACE — DASH</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="ai-workspace-dash-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-4"
              >
                Permission-Bound Conversational AI with Human Dual-Control
              </MaskedHeading>
              <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal mb-5">
                Dash operates as a dedicated full-screen workspace inside the Work domain, grounded strictly in ACL-aware tenant retrieval and explicit human confirmation before sensitive write operations are executed.
              </StaggerText>
              <div className="rounded-xl bg-[#EDF4FF]/65 border border-[#DCEAFF] p-4 font-mono text-xs text-[#27313A]">
                Multi-provider adapter layer: OpenAI · Anthropic · Gemini + Zod schema validation
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DASH_AI_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className={`rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-5 ${
                    idx === DASH_AI_CAPABILITIES.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB] mb-1.5">
                    CAPABILITY 0{idx + 1}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#27313A] mb-2">
                    {cap.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13.5px] text-[#56616D] leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          10. ENTERPRISE SECURITY & ADMINISTRATION
         ══════════════════════════════════════════════════════════════════ */}
      <CapabilityPillarBand
        id="enterprise-security"
        eyebrow="CROSS-CUTTING SECURITY & ADMIN GOVERNANCE"
        eyebrowIcon={ShieldCheck}
        heading="Row-Level Multi-Tenant Isolation, RBAC & Cryptographic Governance"
        intro="Every request passes through session validation, plan entitlement gates, and granular module:action checks backed by PostgreSQL tenantId isolation, PII encryption, HMAC-SHA256 signed URLs, and immutable audit trails."
        pillars={SECURITY_GOVERNANCE_PILLARS}
        surface="soft"
      />

      {/* ══════════════════════════════════════════════════════════════════
          11. TECHNOLOGY STACK
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="tech-stack"
        aria-labelledby="tech-stack-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-10 sm:mb-12">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Cpu size={14} aria-hidden="true" />
                <span>DOCUMENTED PLATFORM TECHNOLOGY STACK</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="tech-stack-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                React 18, Node.js 20, PostgreSQL 16 &amp; Prisma 5 Architecture
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Engineered on proven modern web, relational database, security, multi-provider AI, and subscription billing technologies.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VOOMET_TECH_STACK.map((stack, idx) => (
              <div
                key={stack.id}
                className="rounded-2xl bg-white border border-[#D9E2EE] p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                      STACK 0{idx + 1}
                    </span>
                    <Building2 size={15} className="text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#27313A] mb-2">
                    {stack.layer}
                  </h3>
                  <div className="rounded-lg bg-[#EDF4FF]/65 border border-[#DCEAFF] px-3 py-2 font-mono text-xs font-semibold text-[#17191C] mb-3">
                    {stack.technologies}
                  </div>
                </div>
                <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed">
                  {stack.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          12. BUSINESS BENEFITS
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
                Operational Clarity Across Studios, Sites &amp; Accounts
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Nine documented operational advantages gained by managing your entire interior studio and turnkey contracting workflow inside VOOMET.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VOOMET_BUSINESS_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-6 flex flex-col justify-between hover:bg-white hover:border-[#2563EB]/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold text-[#2563EB]">
                      {benefit.number}
                    </span>
                    <CheckCircle2 size={15} className="text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#27313A] tracking-tight mb-2">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13.5px] text-[#56616D] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          13. CLOSING CTA & MASTER RISING FOOTER
         ══════════════════════════════════════════════════════════════════ */}
      <div
        id="product-detail-footer-container"
        className="stage-footer-container relative"
        style={{ zIndex: 50, backgroundColor: "#FFFFFF" }}
      >
        <div className="stage-footer-pinned-track">
          <section
            aria-labelledby="interior-final-cta-heading"
            className="stage-pinned-white min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-t border-[#D9E2EE] relative overflow-hidden"
          >
            <div className="container-narrow text-center relative z-10">
              <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-5 shadow-2xs">
                <span>INTERIOR MANAGEMENT · VOOMET PLATFORM</span>
              </SectionEyebrow>

              <MaskedHeading
                as="h2"
                id="interior-final-cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#17191C] tracking-tight leading-[1.1] mb-4"
              >
                Bring Your Entire Interior Business Into One Connected Workspace.
              </MaskedHeading>

              <StaggerText
                delay={CALDIM_TEXT_TIMING.body.delay}
                className="font-sans text-base sm:text-lg text-[#56616D] font-normal leading-relaxed max-w-2xl mx-auto mb-8"
              >
                Connect with CALDIM&apos;s engineering team to discuss VOOMET Interior Management across your design studio, BOQ estimation, procurement, site execution, and financial operations.
              </StaggerText>

              <FadeUp delay={0.2}>
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon="arrow"
                    aria-label="Discuss Interior Management with CALDIM"
                  >
                    Discuss Interior Management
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

export default InteriorManagementProductPage;
