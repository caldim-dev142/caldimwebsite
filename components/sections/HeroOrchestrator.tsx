"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import staticProducts from "@/data/products.json";
import { getIconComponent } from "@/utils/iconHelper";

interface ProductFeature {
  title: string;
  desc: string;
}

interface ProductWorkflowStage {
  number: number;
  name: string;
  action: string;
  details: string;
}

interface ProductWorkflowPhase {
  name: string;
  stages: ProductWorkflowStage[];
}

interface ProductRecord {
  id: string;
  name: string;
  category: string;
  tagline: string;
  iconName: string;
  capabilities: string[];
  features?: ProductFeature[];
  workflow?: {
    headline: string;
    description: string;
    phases: ProductWorkflowPhase[];
  };
}

interface OrchestratorStage {
  stepCode: string;
  phaseLabel: string;
  primaryStep: string;
  secondaryStep: string;
  details: string;
}

interface OrchestratorModule {
  id: string;
  code: string;
  name: string;
  shortRole: string;
  category: string;
  tagline: string;
  workflowTitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  stages: OrchestratorStage[];
  capabilities: string[];
  href: string;
}

const FEATURED_PRODUCT_CONFIG: { id: string; code: string; shortRole: string }[] = [
  { id: "caltims", code: "01", shortRole: "HR & Payroll" },
  { id: "calbuy", code: "02", shortRole: "Procurement" },
  { id: "calrims", code: "03", shortRole: "Recruitment" },
  { id: "calmisc", code: "04", shortRole: "Steel Estimation" },
];

const MECHANICAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function buildOrchestratorModules(): OrchestratorModule[] {
  const catalog = staticProducts as unknown as ProductRecord[];
  const modules: OrchestratorModule[] = [];

  for (const cfg of FEATURED_PRODUCT_CONFIG) {
    const product = catalog.find((item) => item.id === cfg.id);
    if (!product) continue;

    let stages: OrchestratorStage[] = [];

    if (product.workflow?.phases && product.workflow.phases.length >= 3) {
      stages = product.workflow.phases.slice(0, 3).map((phase, idx) => {
        const cleanPhase = phase.name.replace(/^Phase\s+\d+:\s*/i, "");
        const firstStage = phase.stages[0];
        const secondStage = phase.stages[1];
        return {
          stepCode: `0${idx + 1}`,
          phaseLabel: cleanPhase,
          primaryStep: firstStage?.name || cleanPhase,
          secondaryStep: secondStage?.name || firstStage?.action || "",
          details: secondStage?.details || firstStage?.details || product.tagline,
        };
      });
    } else if (product.features && product.features.length >= 6) {
      // CALRIMS schema stores structured workflow stages across its 6 verified features
      const f = product.features;
      stages = [
        {
          stepCode: "01",
          phaseLabel: "Ingest & Screen",
          primaryStep: f[2].title,
          secondaryStep: f[0].title,
          details: `${f[2].desc} ${f[0].desc}`,
        },
        {
          stepCode: "02",
          phaseLabel: "AI Evaluation & Offer",
          primaryStep: f[1].title,
          secondaryStep: f[3].title,
          details: `${f[1].desc} ${f[3].desc}`,
        },
        {
          stepCode: "03",
          phaseLabel: "Onboard & Track",
          primaryStep: f[4].title,
          secondaryStep: f[5].title,
          details: `${f[4].desc} ${f[5].desc}`,
        },
      ];
    }

    modules.push({
      id: product.id,
      code: cfg.code,
      name: product.name,
      shortRole: cfg.shortRole,
      category: product.category,
      tagline: product.tagline,
      workflowTitle: product.workflow?.headline || product.tagline,
      icon: getIconComponent(product.iconName),
      stages,
      capabilities: product.capabilities.slice(0, 3),
      href: `/products/${product.id}`,
    });
  }

  return modules;
}

const ORCHESTRATOR_MODULES = buildOrchestratorModules();

export const HeroOrchestrator: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeModule = ORCHESTRATOR_MODULES[activeIndex] || ORCHESTRATOR_MODULES[0];
  if (!activeModule) return null;

  const activeStage =
    activeModule.stages[selectedStageIdx] || activeModule.stages[0];

  const handleSelectModule = (index: number) => {
    setActiveIndex(index);
    setSelectedStageIdx(0);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const count = ORCHESTRATOR_MODULES.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (index + 1) % count;
      handleSelectModule(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (index - 1 + count) % count;
      handleSelectModule(prev);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      handleSelectModule(0);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      handleSelectModule(count - 1);
      tabRefs.current[count - 1]?.focus();
    }
  };

  return (
    <div className="hero-enter-d2 relative w-full">
      {/* Registration crosshair marks framing the technical plate */}
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -top-2.5 -left-2.5 font-mono text-xs leading-none text-[#94A3B8] select-none pointer-events-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -top-2.5 -right-2.5 font-mono text-xs leading-none text-[#94A3B8] select-none pointer-events-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-2.5 -left-2.5 font-mono text-xs leading-none text-[#94A3B8] select-none pointer-events-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-2.5 -right-2.5 font-mono text-xs leading-none text-[#94A3B8] select-none pointer-events-none"
      >
        +
      </span>

      {/* Primary Light-Ceramic Instrument Container */}
      <div className="relative rounded-xl border border-[#CBD5E1] bg-white ring-1 ring-[#071B34]/[0.05] shadow-[0_8px_24px_-6px_rgba(7,27,52,0.08),0_20px_48px_-12px_rgba(7,27,52,0.10)] overflow-hidden">
        {/* Precision Gradient Rule */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#102A43]"
        />

        {/* Instrument Title Strip */}
        <div className="px-4 py-2.5 bg-[#071B34] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-[2px] bg-[#06B6D4] shrink-0"
            />
            <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-slate-200 uppercase truncate">
              CALDIM-DAS //{" "}
              <span className="hidden sm:inline">Orchestration Canvas</span>
              <span className="sm:hidden">Workflows</span>
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#06B6D4] uppercase shrink-0">
            <span className="hidden sm:inline">Verified Product Architecture</span>
            <span className="sm:hidden">Verified Schema</span>
          </span>
        </div>

        {/* 4-Module Interactive Selector (WAI-ARIA Tablist) */}
        <div
          role="tablist"
          aria-label="CALDIM enterprise software modules"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0]"
        >
          {ORCHESTRATOR_MODULES.map((mod, idx) => {
            const isSelected = idx === activeIndex;
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`hero-tab-${mod.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls="hero-orchestrator-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectModule(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative rounded-lg px-2.5 py-2 text-left transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] min-h-[44px] ${
                  isSelected
                    ? "bg-white border border-[#CBD5E1] shadow-sm text-[#071B34]"
                    : "border border-transparent text-[#64748B] hover:text-[#071B34] hover:bg-white/70"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="hero-module-indicator"
                    aria-hidden="true"
                    className="absolute inset-x-2.5 top-0 h-[2px] bg-[#2563EB] rounded-b"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.25, ease: MECHANICAL_EASE }
                    }
                  />
                )}
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span
                    className={`font-mono text-[10px] font-semibold ${
                      isSelected ? "text-[#2563EB]" : "text-[#64748B]"
                    }`}
                  >
                    {mod.code}
                  </span>
                  <Icon
                    size={13}
                    className={isSelected ? "text-[#2563EB]" : "text-[#94A3B8]"}
                  />
                </div>
                <div className="font-display font-bold text-xs sm:text-[13px] tracking-tight truncate">
                  {mod.name}
                </div>
                <div className="text-[10.5px] text-[#64748B] truncate leading-tight">
                  {mod.shortRole}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Module Workflow Canvas */}
        <div
          id="hero-orchestrator-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${activeModule.id}`}
          className="bg-white"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={activeModule.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: MECHANICAL_EASE,
              }}
              className="p-4 sm:p-5"
            >
              {/* Module Workflow Header */}
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3.5">
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-[15px] sm:text-base text-[#071B34] leading-snug">
                    {activeModule.workflowTitle}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {activeModule.tagline}
                  </p>
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] shrink-0">
                  {activeModule.category}
                </span>
              </div>

              {/* Connected 3-Stage Engineering Schematic */}
              <div className="relative rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:p-4">
                {/* Desktop / Tablet Horizontal Vector Connector Bus */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block relative h-5 mb-2"
                >
                  <svg
                    viewBox="0 0 600 20"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    {/* Base structural hairline bus */}
                    <line
                      x1="96"
                      y1="10"
                      x2="504"
                      y2="10"
                      stroke="#CBD5E1"
                      strokeWidth="1.5"
                    />
                    {/* Progressive animated signal line (SSR matches client; reduced motion handled by MotionConfig) */}
                    <motion.line
                      key={`rail-${activeModule.id}`}
                      x1="96"
                      y1="10"
                      x2="504"
                      y2="10"
                      stroke="#2563EB"
                      strokeWidth="1.5"
                      initial={false}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.55,
                        ease: MECHANICAL_EASE,
                      }}
                    />
                    {/* Calm directional cyan optical signal trace (CSS motion-reduce:hidden prevents SSR mismatch) */}
                    <line
                      x1="96"
                      y1="10"
                      x2="504"
                      y2="10"
                      stroke="#06B6D4"
                      strokeWidth="2"
                      strokeDasharray="16 32"
                      strokeLinecap="round"
                      className="hero-signal-trace motion-reduce:hidden"
                    />
                    {/* Datum junction rings aligned to 3 columns */}
                    {[96, 300, 504].map((cx, i) => {
                      const isStageActive = i === selectedStageIdx;
                      return (
                        <g key={cx}>
                          <circle
                            cx={cx}
                            cy="10"
                            r="5"
                            fill="#FFFFFF"
                            stroke={isStageActive ? "#2563EB" : "#94A3B8"}
                            strokeWidth="1.75"
                          />
                          <circle
                            cx={cx}
                            cy="10"
                            r="2.2"
                            fill={isStageActive ? "#06B6D4" : "#94A3B8"}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* 3 Verified Stage Nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {activeModule.stages.map((stage, sIdx) => {
                    const isStageActive = sIdx === selectedStageIdx;
                    return (
                      <motion.button
                        key={`${activeModule.id}-${stage.stepCode}`}
                        type="button"
                        onClick={() => setSelectedStageIdx(sIdx)}
                        aria-pressed={isStageActive}
                        whileTap={{ scale: 0.99 }}
                        transition={{
                          duration: 0.18,
                          ease: MECHANICAL_EASE,
                        }}
                        className={`group rounded-lg p-3 text-left border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          isStageActive
                            ? "bg-white border-[#2563EB] ring-1 ring-[#2563EB]/20 shadow-sm"
                            : "bg-white/85 border-[#E2E8F0] hover:border-[#94A3B8] hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${
                              isStageActive
                                ? "text-[#2563EB]"
                                : "text-[#64748B]"
                            }`}
                          >
                            Stage {stage.stepCode}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full transition-colors ${
                              isStageActive
                                ? "bg-[#06B6D4]"
                                : "bg-[#CBD5E1] group-hover:bg-[#94A3B8]"
                            }`}
                          />
                        </div>

                        <div className="font-display font-bold text-xs sm:text-[13px] text-[#071B34] leading-snug mb-1.5">
                          {stage.phaseLabel}
                        </div>

                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 text-[11px] text-[#334155] leading-snug">
                            <span
                              aria-hidden="true"
                              className="w-1 h-1 rounded-full bg-[#2563EB] shrink-0"
                            />
                            <span className="truncate">{stage.primaryStep}</span>
                          </div>
                          {stage.secondaryStep && (
                            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] leading-snug">
                              <span
                                aria-hidden="true"
                                className="w-1 h-1 rounded-full bg-[#06B6D4] shrink-0"
                              />
                              <span className="truncate">
                                {stage.secondaryStep}
                              </span>
                            </div>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Selected Stage Specification Readout (fixed min-h prevents layout jump) */}
                {activeStage && (
                  <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-start gap-2 min-h-[42px]">
                    <Layers
                      size={14}
                      aria-hidden="true"
                      className="text-[#2563EB] shrink-0 mt-0.5"
                    />
                    <p className="text-[11.5px] leading-relaxed text-[#334155]">
                      <span className="font-mono font-semibold text-[#071B34] mr-1.5">
                        [{activeStage.stepCode} // {activeStage.phaseLabel}]
                      </span>
                      {activeStage.details}
                    </p>
                  </div>
                )}
              </div>

              {/* Verified Core Capabilities Row */}
              <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                {activeModule.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-medium text-[#102A43]"
                  >
                    <CheckCircle2
                      size={12}
                      aria-hidden="true"
                      className="text-[#2563EB] shrink-0"
                    />
                    {cap}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Honest Instrument Footer + Product Route Link */}
          <div className="px-4 sm:px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] text-[#64748B]">
              Illustrative workflow schematic • Verified module capabilities
            </span>
            <Link
              href={activeModule.href}
              id={`hero-inspect-${activeModule.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors focus:outline-none focus-visible:underline whitespace-nowrap"
            >
              <span>Inspect {activeModule.name}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroOrchestrator;

