"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Workflow,
  Zap,
  Database,
  Radio,
} from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

interface WorkflowNode {
  step: string;
  title: string;
  badge: string;
  icon: React.ElementType;
  description: string;
  inputs: string[];
}

interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  description: string;
}

const WORKFLOW_PIPELINE: WorkflowNode[] = [
  {
    step: "01",
    title: "Multi-Source Ingestion",
    badge: "Data Stream",
    icon: Database,
    description:
      "Continuous ingestion from biometric gates, GPS telemetry, ERP databases, and technical drawings.",
    inputs: ["HikCentral Punch Logs", "GPS Telemetry", "Drawing PDFs", "Vendor Catalogs"],
  },
  {
    step: "02",
    title: "Autonomous Gatekeeper",
    badge: "Reasoning Engine",
    icon: ShieldCheck,
    description:
      "Policy verification, statutory compliance rules, Zod schema validation, and multi-gate approval paths.",
    inputs: ["Tax Slab Verification", "COR Reconciliation", "Takeoff Estimation", "Multi-Gate Routing"],
  },
  {
    step: "03",
    title: "Enterprise Execution",
    badge: "System-of-Record",
    icon: Zap,
    description:
      "Automated bank-ready payment files, dispatch tickets, purchase orders, and audit-ready ledgers.",
    inputs: ["Bank Payout Files", "Draft PO Generation", "Gate Opening Signal", "Audit Trail Logging"],
  },
];

const VALUE_METRICS: MetricItem[] = [
  {
    value: "10",
    label: "Enterprise Simulators",
    sublabel: "Dedicated Studio Suite",
    description: "Interactive agent consoles relocated to the dedicated products simulation studio.",
  },
  {
    value: "< 250ms",
    label: "Pipeline Latency",
    sublabel: "Sub-Second Execution",
    description: "Deterministic real-time execution reconciling complex operations with zero spreadsheet error margin.",
  },
  {
    value: "99.9%",
    label: "Data Precision",
    sublabel: "Audit-Ready Logs",
    description: "Schema-verified multi-gate transactions producing immutable audit trails on every operation.",
  },
];

export const ProcessAutomation: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState<number>(1);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveNode(index);
    }
  };

  return (
    <section
      id="process-automation"
      aria-labelledby="process-automation-heading"
      className="bg-[#071B34] text-white py-16 sm:py-20 lg:py-28 relative select-none rounded-b-[36px] sm:rounded-b-[48px] md:rounded-b-[56px] lg:rounded-b-[72px] shadow-[0_25px_60px_rgba(0,0,0,0.5)] border-t border-white/10 pb-10 sm:pb-16"
    >
      {/* ── Phenomenon Studio-Inspired Ambient Glows ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      >
        <div
          className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, rgba(37, 99, 235, 0.1) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -left-20 w-[450px] h-[450px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* ── Section Header with Kinetic Typography ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10 sm:mb-12">
          <div>
            <KineticEyebrow delay={0.02} className="inline-flex items-center gap-2 font-display text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#93C5FD] mb-3">
              <Workflow size={14} className="text-[#60A5FA]" aria-hidden="true" />
              <span>04 • AUTONOMOUS WORKFLOWS</span>
            </KineticEyebrow>

            <KineticHeading
              as="h2"
              id="process-automation-heading"
              className="font-display text-[clamp(1.85rem,3.2vw+0.5rem,3.25rem)] font-[440] text-white tracking-[-0.015em] leading-[1.16]"
              lines={[
                "CALDIM",
                <span key="pa-l2">
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#818CF8] to-[#C084FC] bg-clip-text text-transparent">
                    Process Automation
                  </span>
                </span>,
              ]}
              baseDelay={0.06}
              staggerDelay={0.09}
            />
          </div>

          <KineticBody
            delay={0.20}
            className="font-body text-[clamp(1rem,1.2vw+0.3rem,1.18rem)] font-normal text-white/80 max-w-lg leading-[1.4] tracking-[-0.01em]"
          >
            We engineer intelligent, deterministic automation agents that eliminate manual
            spreadsheet overhead, connect isolated business systems, and accelerate complex
            enterprise workflows with industrial precision.
          </KineticBody>
        </div>

        {/* ── Workflow Architecture Preview Container ── */}
        <div className="bg-white/[0.04] border border-white/15 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-sm p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#93C5FD] block mb-1">
                Workflow Orchestration Architecture
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                Event-Driven Pipeline: Ingestion &rarr; Autonomous Validation &rarr; Enterprise Execution
              </h3>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E3A8A]/40 border border-[#3B82F6]/30 text-[#93C5FD] font-mono text-[11px] font-semibold">
                <Radio size={12} className="animate-pulse text-[#38BDF8]" />
                Live Agent Architecture
              </span>
            </div>
          </div>

          {/* ── 3-Stage Pipeline Connected Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {WORKFLOW_PIPELINE.map((node, idx) => {
              const Icon = node.icon;
              const isActive = activeNode === idx;

              return (
                <motion.div
                  key={node.step}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Workflow Stage ${node.step}: ${node.title}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.4,
                          delay: idx * 0.1,
                          ease: CALDIM_EASE,
                        }
                  }
                  onClick={() => setActiveNode(idx)}
                  onMouseEnter={() => setActiveNode(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`relative rounded-2xl border p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? "bg-white/[0.08] border-[#3B82F6] shadow-[0_8px_26px_rgba(37,99,235,0.25)] ring-1 ring-[#3B82F6]/50 scale-[1.01]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  {/* Step Header */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                          isActive
                            ? "bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-sm"
                            : "bg-[#1E3A8A]/40 border border-[#3B82F6]/30 text-[#60A5FA]"
                        }`}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                          {node.badge}
                        </span>
                        <span
                          className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full transition-colors ${
                            isActive
                              ? "bg-white text-[#071B34]"
                              : "bg-white/10 text-white/70"
                          }`}
                        >
                          {node.step}
                        </span>
                      </div>
                    </div>

                    <h4 className="font-display text-base font-bold text-white mb-2 transition-colors">
                      {node.title}
                    </h4>

                    <p className="font-body text-xs sm:text-[13px] text-white/70 leading-relaxed mb-5">
                      {node.description}
                    </p>
                  </div>

                  {/* Operational Artifacts */}
                  <div className="pt-4 border-t border-white/10">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50 block mb-2">
                      Operational Artifacts
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {node.inputs.map((input) => (
                        <span
                          key={input}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/[0.06] border border-white/10 text-white/85"
                        >
                          <CheckCircle2 size={11} className="text-[#38BDF8] shrink-0" />
                          <span>{input}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ── Key Value Metrics Bar (3 Verified Metrics) ── */}
          <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
            {VALUE_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 transition-all hover:bg-white/[0.06] hover:border-white/25"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white/50">
                    {metric.sublabel}
                  </span>
                </div>
                <span className="font-mono text-[11px] font-bold text-[#60A5FA] uppercase tracking-wider block mb-1">
                  {metric.label}
                </span>
                <p className="font-body text-xs text-white/70 leading-relaxed">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Section Action Bar & Routing CTAs ── */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 p-6 sm:p-7 rounded-2xl bg-white/[0.04] border border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#6366F1] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5 sm:mt-0">
              <Cpu size={22} aria-hidden="true" />
            </div>
            <div>
              <span className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD] block mb-0.5">
                CALDIM AI Automation Workspace
              </span>
              <p className="font-body text-xs sm:text-[13.5px] text-white/75 leading-relaxed">
                Test CALBUY, CalTIMS, CALRIMS, CALTRACK and 6 additional agents in the AI Automation Workspace.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <CircularRevealButton
              href="/products#process-automation-agents"
              id="explore-automation-agents-btn"
              variant="primary"
              icon="arrow"
              size="md"
              className="shrink-0"
              aria-label="Explore AI Automation Workspace"
            >
              Explore AI Automation Workspace
            </CircularRevealButton>
            <CircularRevealButton
              href="/products"
              id="view-product-matrix-btn"
              variant="secondary"
              icon="chevron"
              size="md"
              className="shrink-0"
              aria-label="View product matrix"
            >
              View Product Matrix
            </CircularRevealButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessAutomation;
