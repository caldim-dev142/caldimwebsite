"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Box,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FileSearch,
  FileSpreadsheet,
  FileText,
  Flame,
  GitBranch,
  Grid3x3,
  HardDrive,
  Layers,
  LayoutGrid,
  Link2,
  Lock,
  Ruler,
  ScanLine,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UploadCloud,
  Wrench,
} from "lucide-react";
import {
  CALDIM_EASE,
  CALDIM_TEXT_TIMING,
  FadeUp,
  MaskedHeading,
  SectionEyebrow,
  StaggerText,
} from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";

interface CapabilityModule {
  moduleNumber: string;
  title: string;
  icon: React.ElementType;
  items: string[];
}

interface CapabilityGroup {
  code: string;
  label: string;
  summary: string;
  modules: CapabilityModule[];
}

interface WorkflowStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  output: string;
  icon: React.ElementType;
}

interface TechnicalSpecItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  icon: React.ElementType;
}

const HERO_HIGHLIGHTS = [
  "AI Blueprint Intelligence",
  "Automated Material Takeoff",
  "AISC 360-16 Connection Design",
  "AWS D1.1 Welding Intelligence",
] as const;

const TARGET_AUDIENCE = [
  "Structural Steel Fabricators",
  "Steel Estimators",
  "Detailing Managers",
  "Structural Engineering Teams",
  "EPC Contractors",
] as const;

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    code: "A",
    label: "AI Drawing Intelligence",
    summary:
      "Automated PDF ingestion, oriented structural detection, and deterministic grid snapping across dense contract sets.",
    modules: [
      {
        moduleNumber: "01",
        title: "AI Vision & Document Ingestion",
        icon: ScanLine,
        items: [
          "Vector and scanned PDF processing",
          "YOLO-OBB structural component detection",
          "High-resolution tiled inference",
          "Beam, column, tube and base-plate recognition",
        ],
      },
      {
        moduleNumber: "02",
        title: "Structural Grid & Coordinate Snapping",
        icon: Grid3x3,
        items: [
          "Grid bubble recognition",
          "Orthogonal and skewed grid tracing",
          "Column-to-grid snapping",
          "Coordinate discrepancy tracking",
        ],
      },
    ],
  },
  {
    code: "B",
    label: "Structural Estimating Intelligence",
    summary:
      "Cross-sheet schedule reconciliation alongside multi-material wall and bracing material takeoffs.",
    modules: [
      {
        moduleNumber: "03",
        title: "Column & Base Plate Scheduling",
        icon: Building2,
        items: [
          "Multi-tier column schedule extraction",
          "Plan-to-schedule reconciliation",
          "Base plate and anchor rod sizing",
          "Plate weight calculations",
        ],
      },
      {
        moduleNumber: "06",
        title: "Structural Wall & Masonry MTO",
        icon: Layers,
        items: [
          "CMU and shear wall classification",
          "Structural wall detection",
          "Concrete and formwork quantities",
          "Rebar and masonry block takeoff",
        ],
      },
      {
        moduleNumber: "07",
        title: "Brace Extraction",
        icon: GitBranch,
        items: [
          "Diagonal, V, X and chevron brace classification",
          "Section association",
          "Preliminary gusset plate and hardware quantities",
        ],
      },
    ],
  },
  {
    code: "C",
    label: "Engineering & Connection Design",
    summary:
      "Autonomous Chapter J structural joint design and code-aware weld quantification replacing rough allowances.",
    modules: [
      {
        moduleNumber: "04",
        title: "AISC 360-16 Connection Design Engine",
        icon: Wrench,
        items: [
          "Seven supported connection families",
          "Bolt shear and bearing checks",
          "Plate yielding and rupture checks",
          "Block shear and weld capacity calculations",
          "Connection geometry generation",
        ],
      },
      {
        moduleNumber: "05",
        title: "Weld AI & AWS D1.1 Intelligence",
        icon: Flame,
        items: [
          "Weld symbol extraction",
          "Fillet weld quantity calculations",
          "Consumable and labour estimation",
          "AWS D1.1 compliance checks",
          "UT inspection triggers",
        ],
      },
    ],
  },
  {
    code: "D",
    label: "Drawing Navigation & Visualization",
    summary:
      "Multi-sheet callout hyperlinking paired with calibrated 2D framing review and 3D WebGL inspection.",
    modules: [
      {
        moduleNumber: "08",
        title: "Multi-Sheet Callout Navigation",
        icon: Link2,
        items: [
          "Detail and section callout extraction",
          "Hyperlinked sheet navigation",
          "Cross-sheet reference handling",
          "Raster sheet diagnostics",
        ],
      },
      {
        moduleNumber: "09",
        title: "Interactive 2D & 3D Visualization",
        icon: Box,
        items: [
          "Deep-zoom blueprint canvas",
          "Drawing layer filtering",
          "Measurement and calibration",
          "Exploded 3D connection inspector",
          "Full-building structural visualization",
        ],
      },
    ],
  },
  {
    code: "E",
    label: "Specification & Estimating Automation",
    summary:
      "Grounded retrieval across structural General Notes and contract clauses to accelerate bid scoping.",
    modules: [
      {
        moduleNumber: "10",
        title: "Spec RAG & Estimating Auto-Pilot",
        icon: FileSearch,
        items: [
          "Natural-language blueprint Q&A",
          "General Notes extraction",
          "Specification reference retrieval",
          "Bid questionnaire assistance with sheet citations",
        ],
      },
    ],
  },
  {
    code: "F",
    label: "Fabrication & Platform Integration",
    summary:
      "Direct MIS, KISS, IFC, and PDF deliverables backed by multi-tenant cloud or local workstation infrastructure.",
    modules: [
      {
        moduleNumber: "11",
        title: "Fabrication MIS & BIM Exports",
        icon: FileSpreadsheet,
        items: [
          "Tekla PowerFab / EPM Excel",
          "KISS file generation",
          "IFC 3D export",
          "Marked-up takeoff PDFs",
        ],
      },
      {
        moduleNumber: "12",
        title: "Core Platform & Security",
        icon: Server,
        items: [
          "FastAPI services",
          "Supabase PostgreSQL and local SQLite fallback",
          "Multi-tenant access controls",
          "Asynchronous processing",
          "Hybrid storage support",
        ],
      },
    ],
  },
];

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Drawing Ingestion",
    summary:
      "Ingests multi-sheet native vector CAD and scanned raster PDF sets, detects sheet numbers, and prepares high-resolution analysis tiles.",
    detail:
      "Handles large-format structural contract packages (up to 500 MB sets), automatically skipping blank tiles and excluding border/title margins.",
    output: "Indexed Sheets & Calibrated Tile Pyramid",
    icon: UploadCloud,
  },
  {
    step: "02",
    title: "AI Vision & Feature Extraction",
    summary:
      "Runs oriented YOLO-OBB detection alongside vector stroke extraction to capture columns, wide-flange beams, tubes, walls, and braces.",
    detail:
      "Smart callout leader resolution links profile text like W21x50 directly to physical span lines while deduplicating seam overlaps.",
    output: "Detected Framing Members & Callouts",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Structural Grid Snapping",
    summary:
      "Traces orthogonal and angled grid lines, reads alphanumeric bubbles, and snaps column centers to verified intersections.",
    detail:
      "Logs exact raw-to-snapped coordinate deltas and handles fractional grid markers as well as skewed building wings.",
    output: "Grid-Locked Column Coordinates & Bay Spans",
    icon: Grid3x3,
  },
  {
    step: "04",
    title: "Plan-to-Schedule Reconciliation",
    summary:
      "Cross-links floor plan framing members against multi-tier graphical column schedules and sizes base plates and anchor bolts.",
    detail:
      "Automatically surfaces silent section or elevation splice conflicts in a QA review queue prior to bid finalization.",
    output: "Reconciled Column Tiers & QA Discrepancy Flags",
    icon: Layers,
  },
  {
    step: "05",
    title: "Engineering Configuration & Specification Analysis",
    summary:
      "Extracts ASTM material grades, bolt specs, ASD/LRFD method, and coating requirements from General Notes via Spec RAG.",
    detail:
      "Establishes project defaults and allows estimators to tune parameters such as Uniform Distributed Load (UDL) percentages.",
    output: "Sheet-Cited Project Config & Bid Spec Summary",
    icon: FileSearch,
  },
  {
    step: "06",
    title: "AISC Connection Design",
    summary:
      "Evaluates framing conditions and runs AISC 360-16 Chapter J strength checks across seven supported connection families.",
    detail:
      "Calculates bolt shear, bearing, tearout, plate yielding/rupture, block shear, and flange copes using an embedded 427-section library.",
    output: "Engineered Connection Geometry & Component BOM",
    icon: Wrench,
  },
  {
    step: "07",
    title: "Weld Takeoff & Compliance Audit",
    summary:
      "Parses weld symbols deterministically to quantify fillet footage, E70XX consumables, shop/field labour splits, and AWS D1.1 checks.",
    detail:
      "Flags undersized fillet welds against base plate thickness tables and triggers UT inspection alerts on heavy CJP/plate joints.",
    output: "Audited Shop/Field Weld Schedule & NDT Flags",
    icon: Flame,
  },
  {
    step: "08",
    title: "Visualization & Fabrication Exports",
    summary:
      "Reviews coordinated 2D sheets and exploded 3D joints in WebGL before generating Tekla PowerFab, KISS, IFC, and markup PDF files.",
    detail:
      "Provides clean handoff from estimating to procurement, BIM coordination, and shop detailing without manual re-entry.",
    output: "PowerFab XLSX · KISS · IFC · Markup PDF",
    icon: FileSpreadsheet,
  },
];

const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Calculated Connections Instead of Blind Percentage Allowances",
    traditional: "Flat 5–10% connection-weight guesswork",
    advantage:
      "CAL STEEL calculates and weighs individual shear tabs, clip angles, end/moment plates, bolts, and weld footage across AISC 360-16 limit states—preventing hidden margin erosion on complex or moment-frame buildings where connection steel can exceed 14%.",
    icon: Calculator,
  },
  {
    number: "02",
    title: "Automated Cross-Sheet Conflict Detection",
    traditional: "Manual plan vs. schedule inspection days or weeks later",
    advantage:
      "Plan-view framing information is automatically reconciled against multi-tier graphical column schedules (catching mismatches such as a plan W12x53 vs. schedule W12x72) before bids leave estimating.",
    icon: Layers,
  },
  {
    number: "03",
    title: "AWS D1.1 Welding Intelligence",
    traditional: "Overlooked weld notes and unbudgeted field CJP hours",
    advantage:
      "Deterministic weld parsing computes linear fillet footage, deposited electrode consumables, and shop vs. field splits while checking minimum fillet sizes against plate thickness and triggering UT inspection alerts.",
    icon: Flame,
  },
  {
    number: "04",
    title: "Private, Local Engineering Processing",
    traditional: "Confidential bid drawings uploaded to third-party AI APIs",
    advantage:
      "Core blueprint extraction, connection math, and welding engines execute locally on-premise without external API dependencies—distinct from optional Cloudflare R2 object storage and Supabase PostgreSQL multi-tenant cloud deployment.",
    icon: Lock,
  },
] as const;

const REPORT_BENCHMARKS = [
  {
    metric: "1,500-Ton Bid Turnaround",
    traditional: "2–3 weeks",
    calsteel: "4–6 hours (reported benchmark)",
    icon: Clock,
  },
  {
    metric: "Connection Hardware BOM",
    traditional: "Rough 5–10% allowance",
    calsteel: "Calculated component-level quantities",
    icon: Calculator,
  },
  {
    metric: "Plan / Schedule QA Review",
    traditional: "3–4 days manual review",
    calsteel: "Automated discrepancy flagging",
    icon: ShieldCheck,
  },
  {
    metric: "Annual Bid Capacity",
    traditional: "40–50 projects",
    calsteel: "250+ projects (projected)",
    icon: TrendingUp,
  },
] as const;

const STANDARDS_PILLARS = [
  {
    eyebrow: "Engineering Standards",
    title: "Code-Aligned Engineering Logic",
    description:
      "Limit-state formulas, weld tables, and material grade references aligned with North American structural steel practice.",
    items: ["AISC 360-16", "AWS D1.1 / D1.1M", "ASTM A992", "ASTM A36", "ASTM A500"],
    icon: ShieldCheck,
  },
  {
    eyebrow: "Fabrication & MIS Exports",
    title: "Estimating & Shop Deliverables",
    description:
      "Structured exports tailored for steel fabrication MIS software, purchasing spreadsheets, and audited drawing packages.",
    items: ["Tekla PowerFab / EPM", "KISS", "IFC", "Marked-up PDF"],
    icon: FileSpreadsheet,
  },
  {
    eyebrow: "BIM & Project Coordination",
    title: "Downstream Model Handoff",
    description:
      "Open-standard 3D IFC structural geometry structured for multi-discipline coordination and model review workflows.",
    items: ["Autodesk Revit", "Navisworks"],
    icon: Box,
  },
] as const;

const TECHNICAL_SPECS: TechnicalSpecItem[] = [
  {
    id: "frontend",
    title: "Frontend Architecture",
    summary: "Modern reactive workspace pairing deep-zoom 2D drafting inspection with Three.js 3D visualization.",
    icon: LayoutGrid,
    details: [
      "Built on Next.js App Router, React 19, strict TypeScript, Tailwind CSS, and Zustand state management.",
      "Hardware-assisted 2D SVG/Canvas framing renderer paired with WebGL Three.js 3D structural frame and exploded joint inspectors.",
    ],
  },
  {
    id: "backend",
    title: "Backend Architecture",
    summary: "Asynchronous FastAPI microservices separating drawing ingestion, vision, and engineering math kernels.",
    icon: Server,
    details: [
      "Python 3.12 FastAPI service layer with Pydantic schema validation and modular engineering engines.",
      "Background asynchronous worker queues handle large multi-sheet extraction and build tasks with real-time progress polling and WebSocket updates.",
    ],
  },
  {
    id: "ai-vision",
    title: "AI & Computer Vision Technologies",
    summary: "Hybrid native PDF vector parsing combined with sliding-window tiled YOLO-OBB inference.",
    icon: Cpu,
    details: [
      "PyMuPDF vector stroke and text block extraction paired with OpenCV raster processing for scanned contract drawings.",
      "1024×1024 tiled inference pipeline with 20–25% overlap, blank-tile filtering, Rotated NMS deduplication, smart callout leader resolution, and local Specification RAG.",
    ],
  },
  {
    id: "database",
    title: "Database & Tenancy",
    summary: "Multi-tenant relational persistence with role isolation and local offline fallback.",
    icon: Database,
    details: [
      "Supabase PostgreSQL with Row-Level Security (RLS) supporting company isolation and Admin, Manager, Estimator, and Viewer roles.",
      "Local SQLite and JSON persistence fallback enables standalone single-workstation execution without external database connectivity.",
    ],
  },
  {
    id: "storage",
    title: "File Storage",
    summary: "Hybrid object storage architecture supporting cloud signed URLs and local disk fallback.",
    icon: HardDrive,
    details: [
      "Cloudflare R2 object storage with signed upload and download URLs for distributed cloud teams.",
      "Transparent local filesystem storage fallback for confidential or air-gapped on-premises projects.",
    ],
  },
  {
    id: "drawing-formats",
    title: "Supported Drawing Formats",
    summary: "Handles multi-sheet contract binders across both native vector and scanned raster formats.",
    icon: FileText,
    details: [
      "Multi-sheet CAD vector PDFs, scanned raster blueprint PDFs (up to 300 DPI / 500 MB sets), and high-resolution PNG / TIFF images.",
      "Supports large-format ANSI-D (24\" × 36\") and ANSI-E (36\" × 48\") structural framing, schedule, and detail sheets.",
    ],
  },
  {
    id: "connections",
    title: "Supported Connection Families",
    summary: "Seven AISC connection families evaluated across ASD and LRFD strength limit states.",
    icon: Wrench,
    details: [
      "Single-Plate Shear Tabs, Bolted Double Clip Angles, Single Angles, Beam-to-Beam & Column Splices, Flush & Extended End Plates, Directly Welded Flange (WUF-W), and Bolted Flange Plate (BFP) Moment Connections.",
      "Backed by an embedded library of 427 standard hot-rolled sections (W, M, S, HP, C, MC, HSS, L) and configurable UDL end-reaction modeling.",
    ],
  },
  {
    id: "deployment",
    title: "Deployment Modes",
    summary: "Flexible deployment balancing collaborative SaaS access with private on-premises execution.",
    icon: Compass,
    details: [
      "Multi-tenant Cloud SaaS deployment for distributed estimating departments and EPC teams.",
      "Standalone on-premises / air-gapped workstation execution for confidential commercial and industrial contract drawing sets.",
    ],
  },
];

export const CalSteelProductPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedGroupCode, setSelectedGroupCode] = useState<string>("ALL");
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState<number>(0);
  const [openSpecId, setOpenSpecId] = useState<string>("frontend");

  const visibleGroups =
    selectedGroupCode === "ALL"
      ? CAPABILITY_GROUPS
      : CAPABILITY_GROUPS.filter((g) => g.code === selectedGroupCode);

  const activeWorkflow = WORKFLOW_STAGES[activeWorkflowIdx] || WORKFLOW_STAGES[0];
  const ActiveWorkflowIcon = activeWorkflow.icon;

  return (
    <main id="main-content" className="relative overflow-x-clip bg-white">
      {/* ══════════════════════════════════════════════════════════════════
          PHASE 2: PRODUCT HERO
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="calsteel-hero"
        aria-labelledby="calsteel-hero-heading"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* Left Copy Column (7 cols) */}
            <div className="lg:col-span-7 text-left">
              <SectionEyebrow
                trigger="mount"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-5 shadow-2xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>STRUCTURAL STEEL ESTIMATING &amp; ENGINEERING INTELLIGENCE</span>
              </SectionEyebrow>

              <StaggerText
                as="div"
                trigger="mount"
                delay={0.03}
                yOffset={10}
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#56616D] mb-2"
              >
                CAL STEEL
              </StaggerText>

              <MaskedHeading
                as="h1"
                id="calsteel-hero-heading"
                trigger="mount"
                className="font-display text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold text-[#17191C] tracking-[-0.03em] leading-[1.07] mb-5"
              >
                Intelligent Steel Estimating.{" "}
                <span className="text-[#27313A] block sm:inline">
                  Engineered for Precision.
                </span>
              </MaskedHeading>

              <StaggerText
                trigger="mount"
                delay={0.12}
                className="font-sans text-base sm:text-[17px] text-[#56616D] leading-[1.65] font-normal max-w-2xl mb-6"
              >
                Transform complex structural steel drawings into intelligent estimating, engineering and fabrication workflows. CAL STEEL combines AI-powered blueprint recognition, automated material takeoff, structural connection calculations and welding intelligence in one integrated platform.
              </StaggerText>

              {/* 4 Key Capability Highlights */}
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
                    aria-label="Request a CAL STEEL Demo"
                  >
                    Request a Demo
                  </Button>
                  <Button
                    href="#core-capabilities"
                    variant="secondary"
                    size="lg"
                    icon="arrow-down"
                    aria-label="Explore CAL STEEL Capabilities"
                  >
                    Explore Capabilities
                  </Button>
                </div>
              </FadeUp>

              {/* Target Audience Strip */}
              <FadeUp delay={0.26}>
                <div className="pt-5 border-t border-[#D9E2EE] flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] mr-1">
                    Built for:
                  </span>
                  {TARGET_AUDIENCE.map((audience) => (
                    <span
                      key={audience}
                      className="px-2.5 py-1 rounded-full bg-white/85 border border-[#D9E2EE] font-sans text-[11.5px] font-medium text-[#27313A]"
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Right Visual Column (5 cols): Verified Genuine CAL STEEL Asset */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.14}>
                <div className="rounded-2xl bg-white border border-[#D9E2EE] p-3 shadow-[0_20px_50px_-15px_rgba(23,25,28,0.14)]">
                  <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[5/5] rounded-xl overflow-hidden bg-[#F8FAFC] border border-[#D9E2EE]/70">
                    <Image
                      src="/images/our%20work/UI/Engineering%20%26%20Infrastructure.png"
                      alt="Structural steel engineer reviewing 2D framing blueprints alongside 3D building steel structure"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="pt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#56616D]">
                    <span className="flex items-center gap-1.5 font-semibold text-[#27313A]">
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      CAL STEEL · Engineering Intelligence
                    </span>
                    <span>2D Blueprints → BOM · AISC · AWS · BIM</span>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>

          {/* Sub-navigation quick links */}
          <nav
            aria-label="CAL STEEL page sections"
            className="mt-10 pt-5 border-t border-[#D9E2EE] flex flex-wrap items-center gap-2 text-xs font-mono"
          >
            {[
              { label: "01 Capabilities (12 Modules)", href: "#core-capabilities" },
              { label: "02 End-to-End Workflow", href: "#workflow" },
              { label: "03 Key Differentiators", href: "#differentiators" },
              { label: "04 Benchmarks", href: "#business-benefits" },
              { label: "05 Standards & Exports", href: "#standards-exports" },
              { label: "06 Technical Specs", href: "#technical-specifications" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#D9E2EE] text-[#27313A] hover:border-[#2563EB] hover:bg-white/95 hover:text-[#2563EB] transition-colors font-semibold"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 3: CORE PRODUCT CAPABILITIES (6 GROUPS / 12 MODULES)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="core-capabilities"
        aria-labelledby="core-capabilities-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8 sm:mb-10">
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Layers size={14} aria-hidden="true" />
                <span>CORE PRODUCT CAPABILITIES · 12 MODULES</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="core-capabilities-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Twelve Integrated Estimating &amp; Pre-Detailing Modules
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Organized across six core engineering domains—turning multi-sheet structural contract drawings into verifiable quantities, joint calculations, and production exports.
            </StaggerText>
          </div>

          {/* Group Filter Rail */}
          <div
            role="tablist"
            aria-label="Filter capabilities by engineering domain"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroupCode === "ALL"}
              onClick={() => setSelectedGroupCode("ALL")}
              className={`px-3.5 py-2 rounded-xl font-mono text-[11px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                selectedGroupCode === "ALL"
                  ? "bg-[#27313A] text-white border-[#27313A]"
                  : "bg-[#F8FAFC] text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
              }`}
            >
              All 6 Domains (12 Modules)
            </button>
            {CAPABILITY_GROUPS.map((group) => {
              const isSelected = selectedGroupCode === group.code;
              return (
                <button
                  key={group.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGroupCode(group.code)}
                  className={`px-3.5 py-2 rounded-xl font-sans text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#27313A] text-white border-[#27313A]"
                      : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
                  }`}
                >
                  <span className={isSelected ? "text-[#DCEAFF] font-mono mr-1.5" : "text-[#2563EB] font-mono mr-1.5"}>
                    {group.code}.
                  </span>
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* 6 Grouped Capability Bands */}
          <div className="space-y-8">
            {visibleGroups.map((group) => (
              <div
                key={group.code}
                className="rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-5 sm:p-7 lg:p-8"
              >
                {/* Group Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#D9E2EE]">
                  <div>
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-1">
                      <span>GROUP {group.code}</span>
                      <span>·</span>
                      <span>{group.modules.length} {group.modules.length === 1 ? "MODULE" : "MODULES"}</span>
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight">
                      {group.code}. {group.label}
                    </h3>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[#56616D] max-w-xl leading-relaxed">
                    {group.summary}
                  </p>
                </div>

                {/* Modules Grid within Group */}
                <div
                  className={`grid grid-cols-1 gap-5 sm:gap-6 ${
                    group.modules.length === 1
                      ? "lg:grid-cols-1 max-w-3xl"
                      : group.modules.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {group.modules.map((mod) => {
                    const ModIcon = mod.icon;
                    return (
                      <div
                        key={mod.moduleNumber}
                        className="rounded-2xl bg-white border border-[#D9E2EE] p-5 sm:p-6 flex flex-col justify-between shadow-[0_2px_10px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                              <ModIcon size={18} strokeWidth={1.85} aria-hidden="true" />
                            </div>
                            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB]">
                              Module {mod.moduleNumber}
                            </span>
                          </div>
                          <h4 className="font-display text-base sm:text-lg font-bold text-[#27313A] tracking-tight mb-3">
                            {mod.title}
                          </h4>
                          <ul className="space-y-2 border-t border-[#D9E2EE]/75 pt-3.5">
                            {mod.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#56616D]"
                              >
                                <CheckCircle2
                                  size={14}
                                  className="text-[#2563EB] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 4: END-TO-END 8-STAGE WORKFLOW
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-3xl text-left mb-10 sm:mb-12">
            <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
              <Sparkles size={14} aria-hidden="true" />
              <span>END-TO-END WORKFLOW · 8 DETERMINISTIC STAGES</span>
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="workflow-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-3"
            >
              From Multi-Sheet Contract Drawings to Fabrication Deliverables
            </MaskedHeading>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal max-w-2xl">
              Follow the connected eight-stage pipeline—select any stage below to inspect how raw vector and scanned blueprints become audited bills of materials and fabrication outputs.
            </StaggerText>
          </div>

          {/* Desktop Connected Horizontal 8-Stage Flow (lg+) */}
          <div className="hidden lg:block mb-7">
            <div className="grid grid-cols-4 gap-4 relative">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const StageIcon = stage.icon;
                const isSelected = activeWorkflowIdx === idx;
                const isRowEnd = idx === 3 || idx === 7;
                return (
                  <div key={stage.step} className="relative flex items-stretch">
                    <button
                      type="button"
                      onClick={() => setActiveWorkflowIdx(idx)}
                      aria-pressed={isSelected}
                      className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#27313A] text-white border-[#27313A] shadow-[0_14px_30px_-8px_rgba(23,25,28,0.28)]"
                          : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] shadow-2xs"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`font-mono text-xs font-bold tracking-[0.14em] ${
                              isSelected ? "text-[#DCEAFF]" : "text-[#2563EB]"
                            }`}
                          >
                            {stage.step}
                          </span>
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                              isSelected
                                ? "bg-white/10 border-white/20 text-[#DCEAFF]"
                                : "bg-[#EDF4FF] border-[#DCEAFF] text-[#2563EB]"
                            }`}
                          >
                            <StageIcon size={15} aria-hidden="true" />
                          </span>
                        </div>
                        <h3
                          className={`font-display text-sm font-bold leading-snug mb-1.5 ${
                            isSelected ? "text-white" : "text-[#27313A]"
                          }`}
                        >
                          {stage.title}
                        </h3>
                        <p
                          className={`font-sans text-xs leading-relaxed line-clamp-2 ${
                            isSelected ? "text-[#D6D6D6]" : "text-[#56616D]"
                          }`}
                        >
                          {stage.summary}
                        </p>
                      </div>
                    </button>

                    {/* Horizontal Connector Arrow between cards in each 4-card row */}
                    {!isRowEnd && (
                      <div
                        aria-hidden="true"
                        className="hidden xl:flex items-center justify-center -mr-4 pl-0.5 z-10 pointer-events-none"
                      >
                        <ArrowRight size={14} className="text-[#2563EB]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Stage Inspector Card */}
            <div className="mt-5 rounded-2xl bg-white border border-[#D9E2EE] p-6 sm:p-7 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <ActiveWorkflowIcon size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#2563EB] mb-1">
                      Stage {activeWorkflow.step} of 08
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#27313A] tracking-tight mb-1.5">
                      {activeWorkflow.title}
                    </h3>
                    <p className="font-sans text-sm text-[#56616D] leading-relaxed max-w-3xl">
                      {activeWorkflow.summary} {activeWorkflow.detail}
                    </p>
                  </div>
                </div>
                <div className="md:text-right shrink-0 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] px-4 py-3">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#56616D] mb-1">
                    Stage Output
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-bold text-[#27313A]">
                    {activeWorkflow.output}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tablet & Mobile Vertical Connected Workflow (< lg) */}
          <div className="lg:hidden relative pl-8 space-y-4 before:content-[''] before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-[#CBD5E1]">
            {WORKFLOW_STAGES.map((stage) => {
              const StageIcon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="relative rounded-2xl bg-white border border-[#D9E2EE] p-4 sm:p-5 shadow-2xs"
                >
                  <div
                    className="absolute -left-8 top-4 w-8 h-8 rounded-full bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] font-mono text-[11px] font-bold flex items-center justify-center shadow-2xs"
                    aria-hidden="true"
                  >
                    {stage.step}
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-base font-bold text-[#27313A]">
                      {stage.title}
                    </h3>
                    <StageIcon size={16} className="text-[#2563EB] shrink-0" aria-hidden="true" />
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed mb-2.5">
                    {stage.summary}
                  </p>
                  <div className="pt-2 border-t border-[#D9E2EE]/70 font-mono text-[11px] text-[#2563EB] font-semibold">
                    Output: {stage.output}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 5: KEY DIFFERENTIATORS
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="differentiators"
        aria-labelledby="differentiators-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D9E2EE] mb-10 sm:mb-12">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>KEY DIFFERENTIATORS</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="differentiators-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Beyond Conventional Steel Estimating.
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
              Built around deterministic structural engineering math, cross-sheet audit verification, and private execution choices for sensitive project drawings.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {DIFFERENTIATORS.map((diff) => {
              const DiffIcon = diff.icon;
              return (
                <div
                  key={diff.number}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-6 sm:p-8 flex flex-col justify-between hover:bg-white hover:border-[#2563EB]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                        <DiffIcon size={20} strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#56616D]">
                        {diff.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#27313A] tracking-tight mb-3">
                      {diff.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-[14px] text-[#56616D] leading-relaxed mb-5">
                      {diff.advantage}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#D9E2EE] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#56616D]">
                      Conventional Approach:
                    </span>
                    <span className="font-sans font-medium text-[#27313A]">
                      {diff.traditional}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 6: BUSINESS BENEFITS (REPORTED PROJECT BENCHMARKS)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="business-benefits"
        aria-labelledby="business-benefits-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <TrendingUp size={14} aria-hidden="true" />
                <span>BUSINESS IMPACT · PROJECT REPORT BENCHMARKS</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="business-benefits-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Indicative Operational Comparison
              </MaskedHeading>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#DCEAFF] font-mono text-[11px] font-semibold text-[#56616D] shrink-0">
              <AlertTriangle size={14} className="text-[#2563EB] shrink-0" aria-hidden="true" />
              <span>Indicative report benchmarks — subject to project validation</span>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#D9E2EE] overflow-hidden shadow-xs">
            {/* Desktop Table Header */}
            <div className="hidden md:grid md:grid-cols-12 bg-[#F8FAFC] border-b border-[#D9E2EE] px-6 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#56616D]">
              <div className="md:col-span-4">Operational Dimension</div>
              <div className="md:col-span-4">Traditional Manual Path</div>
              <div className="md:col-span-4 text-[#2563EB]">With CAL STEEL (Reported Benchmark)</div>
            </div>

            <div className="divide-y divide-[#D9E2EE]">
              {REPORT_BENCHMARKS.map((row) => {
                const RowIcon = row.icon;
                return (
                  <div
                    key={row.metric}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 sm:px-6 py-5 items-center hover:bg-[#F8FAFC]/70 transition-colors"
                  >
                    <div className="md:col-span-4 flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                        <RowIcon size={17} aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-[#27313A]">
                        {row.metric}
                      </span>
                    </div>

                    <div className="md:col-span-4 flex md:block items-center justify-between text-xs sm:text-sm text-[#56616D]">
                      <span className="md:hidden font-mono text-[10px] uppercase tracking-wider text-[#56616D]">
                        Traditional:
                      </span>
                      <span>{row.traditional}</span>
                    </div>

                    <div className="md:col-span-4 flex md:block items-center justify-between">
                      <span className="md:hidden font-mono text-[10px] uppercase tracking-wider text-[#2563EB]">
                        CAL STEEL:
                      </span>
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EDF4FF] border border-[#DCEAFF] font-sans text-xs sm:text-sm font-bold text-[#17191C]">
                        <CheckCircle2 size={14} className="text-[#2563EB] shrink-0" aria-hidden="true" />
                        <span>{row.calsteel}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-5 font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed max-w-4xl">
            <strong className="font-semibold text-[#27313A]">Benchmark Disclosure:</strong>{" "}
            The figures above reflect indicative comparisons documented in the internal CAL STEEL project report rather than guaranteed outcomes, independent audits, or universal savings/turnaround commitments. Validate performance against your team&apos;s drawing complexity and shop workflows during pilot evaluation.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 7: STANDARDS & EXPORTS
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="standards-exports"
        aria-labelledby="standards-exports-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-3xl text-left mb-10 sm:mb-12">
            <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
              <FileCode2 size={14} aria-hidden="true" />
              <span>STANDARDS, EXPORTS &amp; COORDINATION</span>
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="standards-exports-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-3"
            >
              Supported Engineering Standards &amp; Production Formats
            </MaskedHeading>
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal max-w-2xl">
              Aligned with North American structural design standards and open fabrication interchange formats documented in the CAL STEEL architecture.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {STANDARDS_PILLARS.map((pillar) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={pillar.eyebrow}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-10 h-10 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                        <PillarIcon size={19} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                        {pillar.eyebrow}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#27313A] tracking-tight mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed mb-5">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#D9E2EE] flex flex-wrap gap-2">
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#D9E2EE] font-mono text-xs font-bold text-[#27313A]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 font-sans text-xs text-[#56616D] leading-relaxed">
            Format compatibility reflects file exporters and calculation logic documented for CAL STEEL and does not imply formal certification, endorsement, or proprietary plugin partnership by external software or standards organizations.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 8: EXPANDABLE TECHNICAL SPECIFICATIONS
         ══════════════════════════════════════════════════════════════════ */}
      <section
        id="technical-specifications"
        aria-labelledby="technical-specs-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-[#D9E2EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D9E2EE] mb-8">
            <div className="max-w-2xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                <Ruler size={14} aria-hidden="true" />
                <span>TECHNICAL SPECIFICATIONS</span>
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="technical-specs-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
              >
                Platform Architecture &amp; Deployment Details
              </MaskedHeading>
            </div>
            <StaggerText className="font-sans text-sm text-[#56616D] leading-relaxed max-w-md font-normal">
              Expand any specification category below for deeper architectural, AI, storage, and deployment details.
            </StaggerText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TECHNICAL_SPECS.map((spec) => {
              const SpecIcon = spec.icon;
              const isExpanded = openSpecId === spec.id;
              return (
                <div
                  key={spec.id}
                  className={`rounded-2xl bg-white border transition-colors ${
                    isExpanded ? "border-[#2563EB]" : "border-[#D9E2EE]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setOpenSpecId(isExpanded ? "" : spec.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                        <SpecIcon size={17} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-base font-bold text-[#27313A] leading-snug">
                          {spec.title}
                        </h3>
                        <p className="font-sans text-xs text-[#56616D] truncate mt-0.5">
                          {spec.summary}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-[#2563EB] shrink-0 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: CALDIM_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 border-t border-[#D9E2EE]/75 space-y-2.5">
                          {spec.details.map((line) => (
                            <p
                              key={line}
                              className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed"
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 9: FINAL CTA & MASTER RISING FOOTER
         ══════════════════════════════════════════════════════════════════ */}
      <div
        id="product-detail-footer-container"
        className="stage-footer-container relative"
        style={{ zIndex: 50, backgroundColor: "#FFFFFF" }}
      >
        <div className="stage-footer-pinned-track">
          <section
            aria-labelledby="calsteel-final-cta-heading"
            className="stage-pinned-white min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-t border-[#D9E2EE] relative overflow-hidden"
          >
            <div className="container-narrow text-center relative z-10">
              <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-5 shadow-2xs">
                <span>CAL STEEL · ENTERPRISE EVALUATION</span>
              </SectionEyebrow>

              <MaskedHeading
                as="h2"
                id="calsteel-final-cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#17191C] tracking-tight leading-[1.1] mb-4"
              >
                Ready to Transform Your Steel Estimating Workflow?
              </MaskedHeading>

              <StaggerText
                delay={CALDIM_TEXT_TIMING.body.delay}
                className="font-sans text-base sm:text-lg text-[#56616D] font-normal leading-relaxed max-w-2xl mx-auto mb-8"
              >
                Discover how CAL STEEL can help your team move from complex structural drawings to more structured estimating, engineering and fabrication workflows.
              </StaggerText>

              <FadeUp delay={0.2}>
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon="arrow"
                    aria-label="Request a CAL STEEL Demo"
                  >
                    Request a CAL STEEL Demo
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

export default CalSteelProductPage;
