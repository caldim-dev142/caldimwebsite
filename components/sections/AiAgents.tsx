"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Play, X, ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { RecruitmentSimulator } from "./RecruitmentSimulator";
import { ProcurementSimulator } from "./ProcurementSimulator";
import { CalemsSimulator } from "./CalemsSimulator";
import { CaltimsSimulator } from "./CaltimsSimulator";
import { MiscSimulator } from "./MiscSimulator";
import { ProjectManagementSimulator } from "./ProjectManagementSimulator";
import { AssetManagementSimulator } from "./AssetManagementSimulator";
import { WarehouseManagementSimulator } from "./WarehouseManagementSimulator";
import { CaltrackSimulator } from "./CaltrackSimulator";
import { AiBeautySimulator } from "./AiBeautySimulator";

interface AgentRecord {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  action: string;
  dialogue: string[];
}

const agents: AgentRecord[] = [
  {
    id: "calbuy",
    code: "01",
    title: "CALBUY Procurement",
    subtitle: "PROCUREMENT AGENT",
    action: "Start Scoping",
    dialogue: [
      "User: I need to draft a purchase order for 200 steel rollers.",
      "CALBUY Agent: Scanning pre-approved vendor catalogs...",
      "CALBUY Agent: Found matching item at Vendor B for ₹1,200 per unit. Multi-gate approval path assigned to Manager A.",
      "CALBUY Agent: Draft PO generated. Do you want to submit it?",
    ],
  },
  {
    id: "calrims",
    code: "02",
    title: "CALRIMS Recruitment",
    subtitle: "RECRUITMENT AGENT",
    action: "Start Screening",
    dialogue: [
      "User: Sync the hiring mailbox and screen new applications.",
      "CALRIMS Agent: Scanning careers@caldimengg.in. Ingested 12 new resumes.",
      "CALRIMS Agent: Extracted work histories. Found 3 candidates matching requirements with score > 85%.",
      "CALRIMS Agent: Automated voice interview invitations dispatched. Recruiter dashboard updated.",
    ],
  },
  {
    id: "caltims",
    code: "03",
    title: "CalTIMS Payroll",
    subtitle: "PAYROLL & HR AGENT",
    action: "Start Calculation",
    dialogue: [
      "User: Run compliance checks for Shift B attendance logs.",
      "CalTIMS Agent: Accessing HikCentral biometric gateway streams...",
      "CalTIMS Agent: Checked 48 punch records. Verified 2 days of approved sick leave for Employee ID 403.",
      "CalTIMS Agent: Calculations finalized with zero audit exceptions. Output: ₹48,200 total payout.",
    ],
  },
  {
    id: "caltrack",
    code: "04",
    title: "CALTRACK Operations",
    subtitle: "ASSET & LOGISTICS AGENT",
    action: "Start Tracking",
    dialogue: [
      "User: Where is shipment container C-104 located?",
      "CALTRACK Agent: Fetching active GPS telemetries...",
      "CALTRACK Agent: Target is currently 12km from warehouse entrance. Speed: 45km/h. ETA: 24 minutes.",
      "CALTRACK Agent: Automated gate opening signal queued.",
    ],
  },
  {
    id: "calems",
    code: "05",
    title: "CALEMS Employee",
    subtitle: "EMPLOYEE AGENT",
    action: "Start Management",
    dialogue: [
      "User: How many employees have pending onboarding tasks?",
      "CALEMS Agent: Checking employee portals...",
      "CALEMS Agent: 4 new hires need to upload tax documents. Sending automated email reminders.",
      "CALEMS Agent: Reminders sent. Onboarding dashboard updated.",
    ],
  },
  {
    id: "project-management",
    code: "06",
    title: "Project Management",
    subtitle: "ENGINEERING AGENT",
    action: "Start Planning",
    dialogue: [
      "User: Convert the approved Bid Enquiry #402 into a live project.",
      "PMS Agent: Project activated. PO Phases defined and team resources assigned.",
      "PMS Agent: Phase 1 execution complete (140 hours logged). Vendor COR reconciled.",
      "PMS Agent: Milestone invoice generated. Awaiting client approval for payment settlement.",
    ],
  },
  {
    id: "calmisc",
    code: "07",
    title: "CALMISC Estimation",
    subtitle: "ESTIMATION AGENT",
    action: "Start Estimating",
    dialogue: [
      "System: PDF structural drawing 'Apex_Stair_Details_A4.pdf' uploaded.",
      "MISC AI: Parsing layout lines. 3 flights of monumental stairs identified.",
      "Cost Engine: Bill of Materials generated. Steel: A36 channel (18.5 tons).",
      "Labor Engine: Calculating fabrication hours. Standard rate set at $85/hr.",
      "Margin Engine: Finish (Hot-Dip Galvanized) and scrap rate (4.5%) applied.",
      "Estimator: Standard margin set at 22%. Freight adjustments applied.",
      "System: Final PDF bid proposal generated with complete material schedules.",
    ],
  },
  {
    id: "ai-beauty",
    code: "08",
    title: "AI Beauty Consultant",
    subtitle: "SALON AGENT",
    action: "Start Analysis",
    dialogue: [
      "User: Analyze the latest client biometric scan.",
      "AI Beauty Agent: Processing facial structure and skin tone...",
      "AI Beauty Agent: Match found. Recommending deep-cleansing facial and color treatment.",
      "AI Beauty Agent: Service added to client profile. Next available slot is 3:00 PM today.",
    ],
  },
  {
    id: "warehouse",
    code: "09",
    title: "Warehouse Management",
    subtitle: "LOGISTICS AGENT",
    action: "Start Inventory",
    dialogue: [
      "User: Run an inventory check on Sector 4.",
      "Warehouse Agent: Accessing barcode scanners and RFID logs...",
      "Warehouse Agent: Discrepancy detected: 12 units of Product X missing.",
      "Warehouse Agent: Automated cycle count scheduled for Sector 4.",
    ],
  },
  {
    id: "asset",
    code: "10",
    title: "Asset Management",
    subtitle: "INFRASTRUCTURE AGENT",
    action: "Start Auditing",
    dialogue: [
      "User: Which assets are due for maintenance this week?",
      "Asset Agent: Checking depreciation logs and maintenance schedules...",
      "Asset Agent: 3 HVAC units require filter replacements. Warranty expires in 30 days.",
      "Asset Agent: Maintenance tickets created and assigned to the facilities team.",
    ],
  },
];

const SIMULATOR_COMPONENTS: Record<string, React.ComponentType> = {
  calrims: RecruitmentSimulator,
  calbuy: ProcurementSimulator,
  calems: CalemsSimulator,
  caltims: CaltimsSimulator,
  calmisc: MiscSimulator,
  "project-management": ProjectManagementSimulator,
  asset: AssetManagementSimulator,
  warehouse: WarehouseManagementSimulator,
  caltrack: CaltrackSimulator,
  "ai-beauty": AiBeautySimulator,
};

export const AiAgentsSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [activeId, setActiveId] = useState<string | null>(null);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previewPanelRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const previewAgent = agents[selectedIndex] || agents[0];
  const activeCard = agents.find((c) => c.id === activeId) || null;
  const ActiveSimulator = activeId ? SIMULATOR_COMPONENTS[activeId] : undefined;

  const handleCloseModal = useCallback(() => {
    setActiveId(null);
  }, []);

  const handleSelectAgent = (index: number, fromUserAction = true) => {
    setSelectedIndex(index);

    if (
      fromUserAction &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024 &&
      previewPanelRef.current
    ) {
      const rect = previewPanelRef.current.getBoundingClientRect();
      if (rect.top > window.innerHeight - 120 || rect.bottom < 80) {
        previewPanelRef.current.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "nearest",
        });
      }
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (index + 1) % agents.length;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (index - 1 + agents.length) % agents.length;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      nextIndex = (index + 2) % agents.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      nextIndex = (index - 2 + agents.length) % agents.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = agents.length - 1;
    }

    if (nextIndex !== null) {
      handleSelectAgent(nextIndex, false);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleStartAgent = (id: string, triggerEl?: HTMLElement | null) => {
    lastFocusedRef.current =
      triggerEl || (document.activeElement as HTMLElement | null);
    setActiveId(id);
  };

  // Focus initialization, body scroll lock, Escape handling & focus trap for open dialog
  useEffect(() => {
    if (!activeId) return;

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
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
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
  }, [activeId, handleCloseModal]);

  return (
    <section
      id="ai-agents"
      aria-labelledby="ai-agents-heading"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-14 sm:py-18 lg:py-22"
    >
      <div className="container-caldim">
        {/* Editorial Section Header */}
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0] mb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-3">
                <span
                  aria-hidden="true"
                  className="w-4 h-0.5 bg-[#2563EB] shrink-0"
                />
                <span>Applied AI Simulators</span>
              </div>
              <h2
                id="ai-agents-heading"
                className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-[#172554] tracking-tight leading-tight"
              >
                Experience CALDIM{" "}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
                  Process Automation Agents
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-[15px] text-[#64748B] max-w-md leading-relaxed">
              Interactive process automation simulators. Select any agent from the
              10-suite console to preview workflows and launch live simulations.
            </p>
          </div>
        </FadeUp>

        {/* Studio Matrix: Left Preview (5 cols) + Right 10-Agent Grid (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-start">
          {/* Active Agent Preview Panel (Left 5 cols on desktop) */}
          <div
            ref={previewPanelRef}
            id="agent-preview-panel"
            role="tabpanel"
            aria-labelledby={`agent-tab-${previewAgent.id}`}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="bg-[#FFFFFF] border border-[#CBD5E1] rounded-xl p-5 sm:p-6 shadow-[0_4px_18px_rgba(16,42,67,0.05)]">
              <motion.div
                key={previewAgent.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.14,
                  ease: CALDIM_EASE,
                }}
              >
                <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#E2E8F0]">
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] mb-1">
                      {previewAgent.subtitle}
                    </span>
                    <h3
                      id="agent-preview-title"
                      className="font-display text-lg sm:text-xl font-bold text-[#172554] tracking-tight leading-snug"
                    >
                      {previewAgent.title}
                    </h3>
                  </div>

                  <div className="w-9 h-9 rounded-lg bg-[#EAF0FF] border border-[#CBD5E1]/60 flex items-center justify-center text-[#2563EB] shrink-0">
                    <MessageSquare size={16} aria-hidden="true" />
                  </div>
                </div>

                {/* Sample Workflow Transcript */}
                <div className="mt-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] mb-2.5">
                    Sample Workflow Transcript
                  </div>

                  <ol id="agent-preview-transcript" className="space-y-2">
                    {previewAgent.dialogue.map((line, idx) => {
                      const isUserPrompt =
                        line.startsWith("User:") || line.startsWith("System:");
                      return (
                        <li
                          key={`${previewAgent.id}-line-${idx}`}
                          className={`rounded-lg border px-3 py-2 font-sans text-xs sm:text-[13px] leading-snug ${
                            isUserPrompt
                              ? "bg-[#EAF0FF]/80 border-[#BFDBFE] text-[#172554] font-medium"
                              : "bg-[#FFFFFF] border-[#E2E8F0] text-[#334155] font-normal"
                          }`}
                        >
                          {line}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* Primary Simulator Launch Action */}
                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-medium text-[#64748B] tabular-nums">
                    {previewAgent.dialogue.length} steps · 10 Production Simulators
                  </span>

                  <button
                    id={`agent-launch-${previewAgent.id}`}
                    type="button"
                    onClick={(e) =>
                      handleStartAgent(previewAgent.id, e.currentTarget)
                    }
                    className="btn-premium-primary w-full sm:w-auto"
                  >
                    <Play
                      size={14}
                      className="fill-current shrink-0"
                      aria-hidden="true"
                    />
                    <span>{previewAgent.action}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: 10 Agent Selector Matrix (7 cols on desktop) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div
              role="tablist"
              aria-label="CALDIM Conversational Agents"
              className="grid grid-cols-2 gap-2.5 sm:gap-3"
            >
              {agents.map((agent, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={agent.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`agent-tab-${agent.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls="agent-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectAgent(index, true)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`relative overflow-hidden text-left rounded-xl border p-3 sm:p-4 flex flex-col justify-between transition-all duration-150 cursor-pointer min-h-[72px] lg:min-h-[88px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 ${
                      isSelected
                        ? "bg-[#FFFFFF] border-[#2563EB] shadow-[0_4px_16px_rgba(37,99,235,0.12)]"
                        : "bg-[#FFFFFF] border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1]"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#8B5CF6]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-2 w-full mb-1">
                      <span
                        className={`font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.1em] ${
                          isSelected ? "text-[#2563EB]" : "text-[#64748B]"
                        }`}
                      >
                        {agent.subtitle}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isSelected
                            ? "bg-[#2563EB]"
                            : "bg-[#CBD5E1]"
                        }`}
                      />
                    </div>

                    <div className="flex items-baseline justify-between gap-2 w-full">
                      <span
                        className={`font-display text-[13px] sm:text-[14px] lg:text-[15px] leading-snug tracking-tight ${
                          isSelected
                            ? "font-bold text-[#172554]"
                            : "font-semibold text-[#334155]"
                        }`}
                      >
                        {agent.title}
                      </span>

                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className={`hidden sm:inline-block shrink-0 transition-transform duration-150 ${
                          isSelected
                            ? "text-[#2563EB] translate-x-0.5"
                            : "text-[#94A3B8]"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Interactive Agent Simulator Dialog */}
      <AnimatePresence>
        {activeId && activeCard && ActiveSimulator && (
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
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071B34]/70 backdrop-blur-sm"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="agent-simulator-dialog-title"
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.99 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: 8, scale: 0.99 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.18,
                ease: CALDIM_EASE,
              }}
              className="relative w-full max-w-5xl bg-[#FFFFFF] border border-[#CBD5E1] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Dialog Header Bar */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0" aria-hidden="true" />
                  <h4
                    id="agent-simulator-dialog-title"
                    className="font-display text-sm sm:text-base font-bold text-[#172554] truncate"
                  >
                    {activeCard.title} — {activeCard.subtitle}
                  </h4>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close agent simulator"
                  onClick={handleCloseModal}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] hover:text-[#172554] hover:border-[#CBD5E1] transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              {/* Live Simulator Viewport */}
              <div className="max-h-[82dvh] overflow-y-auto">
                <ActiveSimulator />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AiAgentsSection;
