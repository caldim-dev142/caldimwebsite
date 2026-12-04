"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Play,
  X,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Bot,
  Layers,
  ChevronRight,
  CheckCircle2,
  Cpu,
  Sliders,
  Activity,
  FileText,
  Check,
  RefreshCw,
  ShoppingCart,
  Loader2,
  LayoutGrid,
  Terminal,
  ExternalLink,
  ShieldCheck,
  Workflow,
  Maximize2,
  Minimize2,
  Filter,
  Clock,
  ArrowUpRight,
  BarChart3,
  Search,
} from "lucide-react";
import {
  FadeUp,
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "../animations/Animations";
import { Button } from "@/components/ui/Button";
import { RecruitmentSimulator } from "./RecruitmentSimulator";
import { ProcurementSimulator } from "./ProcurementSimulator";
import { CalemsSimulator } from "./CalemsSimulator";
import { CaltimsSimulator } from "./CaltimsSimulator";
import { MiscSimulator } from "./MiscSimulator";
import { ProjectManagementSimulator } from "./ProjectManagementSimulator";
import { AssetManagementSimulator } from "./AssetManagementSimulator";
import { WarehouseManagementSimulator } from "./WarehouseManagementSimulator";
import { AiBeautySimulator } from "./AiBeautySimulator";

export interface AgentRecord {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  productId: string;
  productName: string;
  category: "all" | "scm" | "hr" | "engineering";
  categoryLabel: string;
  action: string;
  domain: string;
  description: string;
  dialogue: string[];
  techSpec: {
    ingestion: string;
    engine: string;
    compliance: string;
    output: string;
  };
}

export const AGENTS: AgentRecord[] = [
  {
    id: "calbuy",
    code: "01",
    title: "CALBUY Procurement",
    subtitle: "PROCUREMENT AGENT",
    productId: "calbuy",
    productName: "CALBUY",
    category: "scm",
    categoryLabel: "Operations & SCM",
    action: "Start Scoping",
    domain: "Automated RFQ & PO Multi-Gate",
    description:
      "Autonomous 2D blueprint ingestion, multi-vendor should-cost RFQ dispatch, and ERP purchase order generation with multi-gate approval workflows.",
    dialogue: [
      "User: I need to draft a purchase order for 200 steel rollers.",
      "CALBUY Agent: Scanning pre-approved vendor catalogs...",
      "CALBUY Agent: Found matching item at Vendor B for ₹1,200 per unit. Multi-gate approval path assigned to Manager A.",
      "CALBUY Agent: Draft PO generated. Do you want to submit it?",
    ],
    techSpec: {
      ingestion: "2D Engineering CAD / PDF Blueprints",
      engine: "Deterministic Should-Cost & Vendor Bidding Parser",
      compliance: "ISO-9001 Purchase Governance Multi-Gate",
      output: "ERP-Synced PO PDF with Vendor Allocation",
    },
  },
  {
    id: "calrims",
    code: "02",
    title: "CALRIMS Recruitment",
    subtitle: "RECRUITMENT AGENT",
    productId: "calrims",
    productName: "CALRIMS",
    category: "hr",
    categoryLabel: "HR & Workforce",
    action: "Start Screening",
    domain: "Hiring Mailbox & Candidate Scoring",
    description:
      "Continuous hiring mailbox sync, resume work history extraction, automated candidate scoring (>85% threshold), and voice interview scheduling.",
    dialogue: [
      "User: Sync the hiring mailbox and screen new applications.",
      "CALRIMS Agent: Scanning careers@caldimengg.in. Ingested 12 new resumes.",
      "CALRIMS Agent: Extracted work histories. Found 3 candidates matching requirements with score > 85%.",
      "CALRIMS Agent: Automated voice interview invitations dispatched. Recruiter dashboard updated.",
    ],
    techSpec: {
      ingestion: "IMAP Mailbox / PDF Resumes / LinkedIn Data",
      engine: "Contextual Candidate Experience & Skill Matcher",
      compliance: "EEO Compliant Objective Resume Evaluation",
      output: "Ranked Candidate Ledger & Auto-Scheduled Screenings",
    },
  },
  {
    id: "caltims",
    code: "03",
    title: "CalTIMS Payroll",
    subtitle: "PAYROLL & HR AGENT",
    productId: "caltims",
    productName: "CALTIMS",
    category: "hr",
    categoryLabel: "HR & Workforce",
    action: "Start Calculation",
    domain: "Biometric Timesheets & Tax Slabs",
    description:
      "Direct HikCentral biometric attendance sync, automated shift punch validation, approved leave reconciliation, and statutory tax slab execution.",
    dialogue: [
      "User: Run compliance checks for Shift B attendance logs.",
      "CalTIMS Agent: Accessing HikCentral biometric gateway streams...",
      "CalTIMS Agent: Checked 48 punch records. Verified 2 days of approved sick leave for Employee ID 403.",
      "CalTIMS Agent: Calculations finalized with zero audit exceptions. Output: ₹48,200 total payout.",
    ],
    techSpec: {
      ingestion: "HikCentral Biometric SDK / TCP Attendance Stream",
      engine: "Overtime, Leave & Shift Reconciliation Matrix",
      compliance: "Statutory PF, ESI, TDS & Labor Code Auditing",
      output: "Zero-Exception Bank Payout Ledger & Encrypted Payslips",
    },
  },
  {
    id: "calems",
    code: "04",
    title: "CALEMS Employee",
    subtitle: "EMPLOYEE AGENT",
    productId: "calems",
    productName: "CALEMS",
    category: "hr",
    categoryLabel: "HR & Workforce",
    action: "Start Management",
    domain: "Portal Onboarding & Document Sync",
    description:
      "Automated enterprise employee lifecycle orchestration, missing compliance tax document identification, and auto-triggered onboarding nudges.",
    dialogue: [
      "User: How many employees have pending onboarding tasks?",
      "CALEMS Agent: Checking employee portals...",
      "CALEMS Agent: 4 new hires need to upload tax documents. Sending automated email reminders.",
      "CALEMS Agent: Reminders sent. Onboarding dashboard updated.",
    ],
    techSpec: {
      ingestion: "Employee Self-Service Portal & HRIS Ingestion API",
      engine: "Onboarding Document Completeness & Identity Validator",
      compliance: "Statutory KYC & Employment Verification Standards",
      output: "Employee Verification Ledger & Scheduled Ingestion Tasks",
    },
  },
  {
    id: "project-management",
    code: "05",
    title: "Project Management",
    subtitle: "ENGINEERING AGENT",
    productId: "project-management",
    productName: "Project Management",
    category: "engineering",
    categoryLabel: "Engineering & Field",
    action: "Start Planning",
    domain: "Bid Enquiries & Milestone Invoicing",
    description:
      "Transforms approved bid enquiries into active engineering work orders, binds purchase phases, reconciles vendor change orders, and releases invoices.",
    dialogue: [
      "User: Convert the approved Bid Enquiry #402 into a live project.",
      "PMS Agent: Project activated. PO Phases defined and team resources assigned.",
      "PMS Agent: Phase 1 execution complete (140 hours logged). Vendor COR reconciled.",
      "PMS Agent: Milestone invoice generated. Awaiting client approval for payment settlement.",
    ],
    techSpec: {
      ingestion: "Approved RFQ Work Order & Gantt Milestones",
      engine: "Change Order (COR) Reconciliation & Labor Rate Calculator",
      compliance: "Contract Milestone SLA & Payment Gate Governance",
      output: "Client Milestone Invoices & Vendor Settlement Pack",
    },
  },
  {
    id: "calmisc",
    code: "06",
    title: "CALMISC Estimation",
    subtitle: "ESTIMATION AGENT",
    productId: "calmisc",
    productName: "CALMISC",
    category: "engineering",
    categoryLabel: "Engineering & Field",
    action: "Start Estimating",
    domain: "Structural Drawing PDF Takeoff",
    description:
      "Parses complex structural drawings, computes bill of materials for steel sections, applies fabrication labor rates and scrap percentages into bid proposals.",
    dialogue: [
      "System: PDF structural drawing 'Apex_Stair_Details_A4.pdf' uploaded.",
      "MISC AI: Parsing layout lines. 3 flights of monumental stairs identified.",
      "Cost Engine: Bill of Materials generated. Steel: A36 channel (18.5 tons).",
      "Labor Engine: Calculating fabrication hours. Standard rate set at $85/hr.",
      "Margin Engine: Finish (Hot-Dip Galvanized) and scrap rate (4.5%) applied.",
      "Estimator: Standard margin set at 22%. Freight adjustments applied.",
      "System: Final PDF bid proposal generated with complete material schedules.",
    ],
    techSpec: {
      ingestion: "Vector CAD / Raster PDF Structural Blueprints",
      engine: "Vector Geometry Takeoff & Material Tonnage Aggregator",
      compliance: "AISC Steel Construction & AWS Welding Standards",
      output: "Itemized PDF Bid Proposal with Complete Material Schedules",
    },
  },
  {
    id: "ai-beauty",
    code: "07",
    title: "AI Beauty Consultant",
    subtitle: "SALON AGENT",
    productId: "ai-beauty",
    productName: "AI Beauty Consultant",
    category: "scm",
    categoryLabel: "Operations & SCM",
    action: "Start Consulting",
    domain: "Biometric Facial Analysis & Booking",
    description:
      "Facial geometry and dermis evaluation, customized treatment formulation recommendations, and dynamic salon service scheduling.",
    dialogue: [
      "User: Analyze client facial scan for treatment recommendation.",
      "AI Beauty Agent: Processing facial structure and skin tone...",
      "AI Beauty Agent: Match found. Recommending deep-cleansing facial and color treatment.",
      "AI Beauty Agent: Service added to client profile. Next available slot is 3:00 PM today.",
    ],
    techSpec: {
      ingestion: "High-Resolution Facial Dermis Capture / RGB Scan",
      engine: "Computer Vision Skin Tone & Texture Classifier",
      compliance: "Cosmetic Ingredient Safety & Allergy Exclusion Matrix",
      output: "Personalized Protocol Card & Slot Calendar Reservation",
    },
  },
  {
    id: "warehouse",
    code: "08",
    title: "Warehouse Management",
    subtitle: "LOGISTICS AGENT",
    productId: "warehouse-management",
    productName: "Warehouse Management",
    category: "scm",
    categoryLabel: "Operations & SCM",
    action: "Start Inventory Check",
    domain: "RFID Scans & Discrepancy Audits",
    description:
      "Live barcode scanner and RFID gateway ingestion, automated discrepancy detection against ERP inventory manifests, and automated cycle count scheduling.",
    dialogue: [
      "User: Run an inventory check on Sector 4.",
      "Warehouse Agent: Accessing barcode scanners and RFID logs...",
      "Warehouse Agent: Discrepancy detected: 12 units of Product X missing.",
      "Warehouse Agent: Automated cycle count scheduled for Sector 4.",
    ],
    techSpec: {
      ingestion: "Fixed UHF RFID Portals & Handheld Barcode Scanners",
      engine: "Real-Time Discrepancy Variance & Bin Allocation Tracker",
      compliance: "FIFO Inventory Accounting & Audit Trail Standards",
      output: "Automated Cycle Count Task & Discrepancy Reconciliation",
    },
  },
  {
    id: "asset",
    code: "09",
    title: "Asset Management",
    subtitle: "INFRASTRUCTURE AGENT",
    productId: "asset-management",
    productName: "Asset Management",
    category: "scm",
    categoryLabel: "Operations & SCM",
    action: "Start Auditing",
    domain: "Depreciation & Preventive Tickets",
    description:
      "Tracks fixed-asset depreciation curves, monitors equipment maintenance schedules and warranty windows, and auto-dispatches facilities tickets.",
    dialogue: [
      "User: Which assets are due for maintenance this week?",
      "Asset Agent: Checking depreciation logs and maintenance schedules...",
      "Asset Agent: 3 HVAC units require filter replacements. Warranty expires in 30 days.",
      "Asset Agent: Maintenance tickets created and assigned to the facilities team.",
    ],
    techSpec: {
      ingestion: "Fixed Asset Register & IoT Equipment Runtime Counters",
      engine: "Straight-Line / WDV Depreciation & MTBF Predictive Engine",
      compliance: "Asset Accounting Standards (IAS 16) & Warranty Auditing",
      output: "Preventive Maintenance Work Orders & Depreciation Ledger",
    },
  },
];

const SIMULATOR_COMPONENTS: Record<string, React.ComponentType> = {
  calbuy: ProcurementSimulator,
  calrims: RecruitmentSimulator,
  caltims: CaltimsSimulator,
  calems: CalemsSimulator,
  "project-management": ProjectManagementSimulator,
  calmisc: MiscSimulator,
  "ai-beauty": AiBeautySimulator,
  warehouse: WarehouseManagementSimulator,
  asset: AssetManagementSimulator,
};

export const ProcessAutomationAgents: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [activeCategory, setActiveCategory] = useState<"all" | "scm" | "hr" | "engineering">("all");
  const [activeTab, setActiveTab] = useState<"simulator" | "transcript">("simulator");
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Filter agents by category
  const filteredAgents = useMemo(() => {
    if (activeCategory === "all") return AGENTS;
    return AGENTS.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  // Current selected agent
  const selectedAgent = AGENTS[selectedIndex] || AGENTS[0];
  const ActiveSimulatorComponent = SIMULATOR_COMPONENTS[selectedAgent.id];

  // Active modal agent
  const modalAgent = AGENTS.find((a) => a.id === activeModalId) || null;
  const ModalSimulatorComponent = activeModalId ? SIMULATOR_COMPONENTS[activeModalId] : null;

  const handleSelectAgent = (index: number) => {
    setSelectedIndex(index);
  };

  const handleOpenModal = (id: string, triggerEl?: HTMLElement | null) => {
    lastFocusedRef.current = triggerEl || (document.activeElement as HTMLElement | null);
    setActiveModalId(id);
  };

  const handleCloseModal = useCallback(() => {
    setActiveModalId(null);
  }, []);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % filteredAgents.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + filteredAgents.length) % filteredAgents.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = filteredAgents.length - 1;
    }

    if (nextIndex !== null) {
      const targetAgent = filteredAgents[nextIndex];
      const actualIndex = AGENTS.findIndex((a) => a.id === targetAgent.id);
      if (actualIndex !== -1) {
        setSelectedIndex(actualIndex);
        tabRefs.current[actualIndex]?.focus();
      }
    }
  };

  // Keyboard trap and body scroll lock for modal
  useEffect(() => {
    if (!activeModalId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleCloseModal();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      const toRestore = lastFocusedRef.current;
      if (toRestore && typeof toRestore.focus === "function") {
        requestAnimationFrame(() => toRestore.focus());
      }
    };
  }, [activeModalId, handleCloseModal]);

  return (
    <section
      id="process-automation-agents"
      aria-labelledby="ai-workspace-heading"
      className="bg-[#FFFFFF] text-[#27313A] py-16 sm:py-20 lg:py-24 border-b border-[#D9E2EE] relative overflow-hidden"
    >
      {/* Dual anchor compatibility for legacy and new links */}
      <span id="ai-agents" className="sr-only" aria-hidden="true" />
      <span id="process-automation" className="sr-only" aria-hidden="true" />
      <span id="ai-automation-workspace" className="sr-only" aria-hidden="true" />

      {/* Subtle brand ambient glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#EDF4FF] rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute bottom-1/3 left-10 w-[500px] h-[500px] bg-[#DCEAFF]/40 rounded-full blur-[120px] pointer-events-none -z-0" />

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        {/* ========================================================================= */}
        {/* SECTION A: AI AUTOMATION WORKSPACE HERO                                    */}
        {/* ========================================================================= */}
        <div className="max-w-3xl text-left mb-12 sm:mb-16">
          {/* Small Professional Eyebrow Label */}
          <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF4FF] border border-[#BFDBFE] text-[#2563EB] font-mono text-[11px] font-bold uppercase tracking-[0.16em] mb-4 shadow-2xs">
            <Bot size={14} className="text-[#2563EB]" aria-hidden="true" />
            <span>CALDIM AI AUTOMATION WORKSPACE</span>
          </SectionEyebrow>

          {/* Strong Heading Introducing AI-Powered Workflow Automation */}
          <MaskedHeading
            as="h2"
            id="ai-workspace-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-5"
          >
            Intelligent Workflow Automation.{" "}
            <span className="text-[#2563EB]">
              Orchestrated in Real-Time.
            </span>
          </MaskedHeading>

          {/* Concise Description */}
          <StaggerText className="font-sans text-base sm:text-lg text-[#56616D] max-w-2xl leading-relaxed mb-8 font-normal">
            Deploy deterministic, domain-engineered AI agents across your core operations. From automated
            procurement RFQ scoping and biometric payroll calculation to fleet telematics and drawing
            takeoffs, inspect live stage execution, monitor real-time telemetry, and review verified system outputs.
          </StaggerText>

          {/* Visual Telemetry Metric Chips */}
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] text-[#27313A] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <strong className="font-semibold text-[#27313A]">{AGENTS.length} Production Engines</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] text-[#27313A] shadow-2xs">
                <ShieldCheck size={13} className="text-[#2563EB]" />
                <span>Deterministic Governance</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] text-[#27313A] shadow-2xs">
                <Terminal size={13} className="text-[#2563EB]" />
                <span>Live Real-Time Telemetry</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] text-[#27313A] shadow-2xs">
                <CheckCircle2 size={13} className="text-emerald-600" />
                <span>Zero Drift Output Gates</span>
              </span>
            </div>
          </FadeUp>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE AUTOMATION WORKSPACE (CALDIM AI AUTOMATION WORKSPACE)         */}
        {/* ========================================================================= */}
        <div id="workspace-studio" className="relative">
          {/* Main Enterprise Studio Box */}
          <div className="bg-[#FFFFFF] border border-[#D9E2EE] rounded-2xl shadow-xl overflow-hidden">
            {/* ── Studio Top Toolbar ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#F8FAFC] border-b border-[#D9E2EE]">
              {/* Left Brand Identity */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9E2EE]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9E2EE]" />
                </div>
                <div className="h-4 w-px bg-[#D9E2EE] hidden sm:block" />
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xs sm:text-sm font-bold text-[#27313A] tracking-tight">
                    CALDIM AI AUTOMATION WORKSPACE
                  </h3>
                  <span className="hidden md:inline-flex px-2 py-0.5 rounded bg-[#EDF4FF] border border-[#D9E2EE] text-[#27313A] font-mono text-[9.5px] font-bold">
                    ONLINE • v2.4
                  </span>
                </div>
              </div>

              {/* Right View Switcher & Action Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                {/* View Mode Switcher */}
                <div className="inline-flex rounded-lg border border-[#D9E2EE] p-0.5 bg-[#FFFFFF] text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab("simulator")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                      activeTab === "simulator"
                        ? "bg-[#27313A] text-white shadow-xs"
                        : "text-[#56616D] hover:text-[#27313A]"
                    }`}
                  >
                    <Play size={11} className="shrink-0 fill-current" />
                    <span>Interactive Simulator</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("transcript")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                      activeTab === "transcript"
                        ? "bg-[#27313A] text-white shadow-xs"
                        : "text-[#56616D] hover:text-[#27313A]"
                    }`}
                  >
                    <Workflow size={11} className="shrink-0" />
                    <span>Transcript & Specs</span>
                  </button>
                </div>

                {/* Focus Modal Launcher */}
                <button
                  type="button"
                  title="Expand to Fullscreen Focus Mode"
                  onClick={(e) => handleOpenModal(selectedAgent.id, e.currentTarget)}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#D9E2EE] bg-[#FFFFFF] hover:bg-[#EDF4FF] text-[#27313A] text-xs font-mono font-semibold transition-colors cursor-pointer"
                >
                  <Maximize2 size={13} className="text-[#27313A]" />
                  <span className="hidden lg:inline text-[11px]">Focus Mode</span>
                </button>
              </div>
            </div>

            {/* ── Studio Two-Column Grid: Left Navigator (4 cols) + Right Execution Stage (8 cols) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
              {/* ────────────────────────────────────────────────────────── */}
              {/* LEFT COLUMN: Compact Agent Navigator (4 cols)              */}
              {/* ────────────────────────────────────────────────────────── */}
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#D9E2EE] bg-[#F8FAFC] flex flex-col justify-between">
                {/* Navigator Header with Category Filter */}
                <div className="p-3.5 sm:p-4 border-b border-[#D9E2EE]">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#56616D] flex items-center gap-1.5">
                      <Filter size={12} className="text-[#56616D]" />
                      <span>Agent Matrix</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#27313A] bg-[#EDF4FF] px-2 py-0.5 rounded font-bold border border-[#D9E2EE]">
                      {filteredAgents.length} Engines
                    </span>
                  </div>

                  {/* Domain Filter Pills */}
                  <div className="grid grid-cols-4 gap-1 text-[10.5px] font-mono">
                    <button
                      type="button"
                      onClick={() => setActiveCategory("all")}
                      className={`px-2 py-1 rounded text-center transition-colors cursor-pointer truncate ${
                        activeCategory === "all"
                          ? "bg-[#27313A] text-white font-bold shadow-2xs"
                          : "bg-[#FFFFFF] border border-[#D9E2EE] text-[#56616D] hover:bg-[#EDF4FF]"
                      }`}
                    >
                      All ({AGENTS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("scm")}
                      className={`px-2 py-1 rounded text-center transition-colors cursor-pointer truncate ${
                        activeCategory === "scm"
                          ? "bg-[#27313A] text-white font-bold shadow-2xs"
                          : "bg-[#FFFFFF] border border-[#D9E2EE] text-[#56616D] hover:bg-[#EDF4FF]"
                      }`}
                    >
                      SCM ({AGENTS.filter((a) => a.category === "scm").length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("hr")}
                      className={`px-2 py-1 rounded text-center transition-colors cursor-pointer truncate ${
                        activeCategory === "hr"
                          ? "bg-[#27313A] text-white font-bold shadow-2xs"
                          : "bg-[#FFFFFF] border border-[#D9E2EE] text-[#56616D] hover:bg-[#EDF4FF]"
                      }`}
                    >
                      HR ({AGENTS.filter((a) => a.category === "hr").length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("engineering")}
                      className={`px-2 py-1 rounded text-center transition-colors cursor-pointer truncate ${
                        activeCategory === "engineering"
                          ? "bg-[#27313A] text-white font-bold shadow-2xs"
                          : "bg-[#FFFFFF] border border-[#D9E2EE] text-[#56616D] hover:bg-[#EDF4FF]"
                      }`}
                    >
                      Field ({AGENTS.filter((a) => a.category === "engineering").length})
                    </button>
                  </div>
                </div>

                {/* 10-Agent Scrollable List */}
                <div
                  role="tablist"
                  aria-label="CALDIM Autonomous Agents"
                  className="flex-1 p-2 sm:p-3 space-y-1.5 max-h-[580px] overflow-y-auto"
                >
                  {filteredAgents.map((agent, index) => {
                    const actualGlobalIndex = AGENTS.findIndex((a) => a.id === agent.id);
                    const isSelected = actualGlobalIndex === selectedIndex;

                    return (
                      <button
                        key={agent.id}
                        ref={(el) => {
                          tabRefs.current[actualGlobalIndex] = el;
                        }}
                        id={`agent-tab-${agent.id}`}
                        role="tab"
                        type="button"
                        aria-selected={isSelected}
                        aria-controls="agent-workspace-canvas"
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => handleSelectAgent(actualGlobalIndex)}
                        onKeyDown={(e) => handleTabKeyDown(e, index)}
                        className={`w-full text-left rounded-xl border p-3 flex items-start justify-between gap-2.5 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] relative ${
                          isSelected
                            ? "bg-[#FFFFFF] border-[#2563EB] shadow-xs ring-1 ring-[#2563EB]/30"
                            : "bg-[#FFFFFF]/70 border-[#D9E2EE] hover:bg-[#FFFFFF] hover:border-[#CBD5E1]"
                        }`}
                      >
                        {/* Active Left Indicator Bar */}
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 inset-y-1 w-1 bg-[#2563EB] rounded-r"
                          />
                        )}

                        <div className="min-w-0 pl-1.5">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span
                              className={`font-mono text-[9.5px] font-bold uppercase tracking-wider ${
                                isSelected ? "text-[#2563EB]" : "text-[#56616D]"
                              }`}
                            >
                              {agent.subtitle}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#EDF4FF] text-[#56616D]">
                              @{agent.productId}
                            </span>
                          </div>

                          <h4 className="font-display text-xs sm:text-[13px] font-bold truncate leading-tight text-[#27313A]">
                            {agent.title}
                          </h4>

                          <p className="font-sans text-[11px] text-[#56616D] truncate mt-0.5">
                            {agent.domain}
                          </p>
                        </div>

                        {/* Agent Code & Indicator */}
                        <div className="flex flex-col items-end shrink-0 pt-0.5">
                          <span
                            className={`font-mono text-[10.5px] font-bold ${
                              isSelected ? "text-[#2563EB]" : "text-[#56616D]"
                            }`}
                          >
                            #{agent.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full mt-2 ${
                              isSelected ? "bg-[#2563EB] animate-pulse" : "bg-slate-300"
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Navigator Footer Status */}
                <div className="p-3 border-t border-[#D9E2EE] bg-[#F1F5F9]/50 flex items-center justify-between text-[10.5px] font-mono text-[#56616D]">
                  <span>{AGENTS.length} Domain Simulators</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 size={11} /> 100% Deterministic
                  </span>
                </div>
              </div>

              {/* ────────────────────────────────────────────────────────── */}
              {/* RIGHT COLUMN: Execution Workspace & Canvas (8 cols)        */}
              {/* ────────────────────────────────────────────────────────── */}
              <div
                id="agent-workspace-canvas"
                role="tabpanel"
                aria-labelledby={`agent-tab-${selectedAgent.id}`}
                className="lg:col-span-8 flex flex-col justify-between bg-[#FFFFFF]"
              >
                {/* ── Active Agent Canvas Header ── */}
                <div className="p-4 sm:p-6 border-b border-[#D9E2EE] bg-[#FFFFFF]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563EB] bg-[#EDF4FF] px-2 py-0.5 rounded border border-[#BFDBFE]">
                          ENGINE #{selectedAgent.code} • {selectedAgent.subtitle}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-[#56616D]">
                          {selectedAgent.categoryLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#27313A] tracking-tight">
                        {selectedAgent.title}
                      </h3>

                      <p className="font-sans text-xs sm:text-[13px] text-[#56616D] mt-1 max-w-xl">
                        {selectedAgent.description}
                      </p>
                    </div>

                    {/* Canvas Action Triggers */}
                    <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={(e) => handleOpenModal(selectedAgent.id, e.currentTarget as HTMLElement)}
                      >
                        <Play size={13} className="fill-current mr-1.5" />
                        <span>Launch in Focus Modal</span>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* ── Main Canvas Viewport: Simulator or Transcript ── */}
                <div className="flex-1 p-3 sm:p-5 lg:p-6 bg-[#FAFBFD]">
                  {activeTab === "simulator" ? (
                    /* ── TAB 1: LIVE INTERACTIVE SIMULATOR (Embedded Directly in Workspace) ── */
                    <div className="bg-[#FFFFFF] border border-[#D9E2EE] rounded-2xl shadow-xs overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#D9E2EE] flex items-center justify-between text-xs font-mono">
                        <span className="text-[#56616D] flex items-center gap-1.5">
                          <Terminal size={13} className="text-[#2563EB]" />
                          <span>Interactive Simulator Engine</span>
                        </span>
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Ready for Input
                        </span>
                      </div>

                      {/* Embedded Live Simulator */}
                      <div className="overflow-x-auto">
                        {ActiveSimulatorComponent && <ActiveSimulatorComponent />}
                      </div>
                    </div>
                  ) : (
                    /* ── TAB 2: WORKFLOW TRANSCRIPT & TECHNICAL SPECIFICATION ── */
                    <div className="space-y-6">
                      {/* Conversational & System Workflow Transcript */}
                      <div className="bg-[#FFFFFF] border border-[#D9E2EE] rounded-2xl p-5 sm:p-6 shadow-xs">
                        <div className="flex items-center justify-between pb-3 border-b border-[#D9E2EE] mb-4">
                          <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] flex items-center gap-1.5">
                            <MessageSquare size={14} />
                            <span>Sample Workflow Transcript</span>
                          </span>
                          <span className="font-mono text-[11px] text-[#56616D]">
                            {selectedAgent.dialogue.length} Operational Steps
                          </span>
                        </div>

                        <ol className="space-y-2.5">
                          {selectedAgent.dialogue.map((line, idx) => {
                            const isPrompt = line.startsWith("User:") || line.startsWith("System:");
                            return (
                              <li
                                key={`${selectedAgent.id}-step-${idx}`}
                                className={`rounded-xl border px-4 py-3 font-sans text-xs sm:text-[13px] leading-relaxed ${
                                  isPrompt
                                    ? "bg-[#EDF4FF] border-[#BFDBFE] text-[#27313A] font-medium"
                                    : "bg-[#FFFFFF] border-[#D9E2EE] text-[#27313A] shadow-2xs"
                                }`}
                              >
                                {line}
                              </li>
                            );
                          })}
                        </ol>
                      </div>

                      {/* Technical Architecture & Governance Specifications */}
                      <div className="bg-[#FFFFFF] border border-[#D9E2EE] rounded-2xl p-5 sm:p-6 shadow-xs">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#27313A] pb-3 border-b border-[#D9E2EE] mb-4 flex items-center gap-1.5">
                          <ShieldCheck size={14} className="text-[#2563EB]" />
                          <span>Enterprise Engine Specifications</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE]">
                            <span className="text-[10px] uppercase font-bold text-[#56616D] block mb-1">
                              Ingestion Protocol
                            </span>
                            <span className="font-semibold text-[#27313A]">
                              {selectedAgent.techSpec.ingestion}
                            </span>
                          </div>

                          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE]">
                            <span className="text-[10px] uppercase font-bold text-[#56616D] block mb-1">
                              Decision Model
                            </span>
                            <span className="font-semibold text-[#27313A]">
                              {selectedAgent.techSpec.engine}
                            </span>
                          </div>

                          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE]">
                            <span className="text-[10px] uppercase font-bold text-[#56616D] block mb-1">
                              Governance &amp; Standards
                            </span>
                            <span className="font-semibold text-[#27313A]">
                              {selectedAgent.techSpec.compliance}
                            </span>
                          </div>

                          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE]">
                            <span className="text-[10px] uppercase font-bold text-[#56616D] block mb-1">
                              Verified Output Release
                            </span>
                            <span className="font-semibold text-[#27313A]">
                              {selectedAgent.techSpec.output}
                            </span>
                          </div>
                        </div>

                        {/* Switch to live runner button */}
                        <div className="mt-5 pt-4 border-t border-[#D9E2EE] flex justify-end">
                          <button
                            type="button"
                            onClick={() => setActiveTab("simulator")}
                            className="inline-flex items-center gap-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                          >
                            <Play size={12} className="fill-current" />
                            <span>Switch to Interactive Simulator</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── Studio Canvas Bottom Strip ── */}
                <div className="px-4 sm:px-6 py-3 border-t border-[#D9E2EE] bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#56616D]">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#2563EB] font-bold">Active Engine:</span>
                    <span>{selectedAgent.productName} ({selectedAgent.domain})</span>
                  </span>
                  <span>{AGENTS.length} Production Simulators · Real State Transitions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ACCESSIBLE INTERACTIVE AGENT SIMULATOR MODAL (Focus Mode)                 */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeModalId && modalAgent && ModalSimulatorComponent && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseModal();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#020c1b]/80 backdrop-blur-md"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="agent-simulator-dialog-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.99 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.18,
                ease: CALDIM_EASE,
              }}
              className="relative w-full max-w-5xl bg-[#FFFFFF] border border-[#CBD5E1] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#27313A]"
            >
              {/* Dialog Header Bar */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 bg-[#F8FAFC] border-b border-[#D9E2EE] shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] shrink-0" aria-hidden="true" />
                  <h4
                    id="agent-simulator-dialog-title"
                    className="font-display text-sm sm:text-base font-bold text-[#27313A] truncate"
                  >
                    {modalAgent.title} — {modalAgent.subtitle} ({modalAgent.productName})
                  </h4>
                  <span className="hidden sm:inline font-mono text-[10px] text-[#2563EB] bg-[#EDF4FF] px-2 py-0.5 rounded border border-[#BFDBFE]">
                    FOCUS MODE
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close agent simulator"
                  onClick={handleCloseModal}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D9E2EE] bg-[#FFFFFF] text-[#56616D] hover:text-[#27313A] hover:border-[#CBD5E1] transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              {/* Live Simulator Viewport in Modal */}
              <div className="max-h-[82dvh] overflow-y-auto">
                <ModalSimulatorComponent />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProcessAutomationAgents;
