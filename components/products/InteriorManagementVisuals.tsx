"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  FolderKanban,
  Layers,
  Lock,
  Palette,
  Settings,
  Truck,
  Wallet,
} from "lucide-react";
import { CALDIM_EASE } from "@/components/animations/Animations";
import {
  INTERIOR_LIFECYCLE_STAGES,
  VOOMET_MODULES,
  WORKSPACE_DOMAINS,
  type VoometDomainId,
} from "./interiorManagementData";

const DOMAIN_ICONS: Record<VoometDomainId, React.ElementType> = {
  Work: Briefcase,
  Studio: Palette,
  Projects: FolderKanban,
  Operations: Truck,
  Finance: Wallet,
  Admin: Settings,
};

/**
 * Hero Two-Panel Navigation Architecture Preview derived directly from Section 1
 * (Fixed Primary Navigation Rail + Contextual RBAC/Entitlement Module Sidebar).
 */
export const VoometTwoPanelHeroCard: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<VoometDomainId>("Studio");
  const currentDomainSpec =
    WORKSPACE_DOMAINS.find((d) => d.id === activeDomain) || WORKSPACE_DOMAINS[0];
  const domainModules = VOOMET_MODULES.filter((m) => m.domain === activeDomain);

  return (
    <div className="rounded-2xl bg-white border border-[#D9E2EE] p-4 sm:p-5 shadow-[0_20px_50px_-15px_rgba(23,25,28,0.12)]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D9E2EE]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#27313A]">
            VOOMET · Two-Panel Navigation Architecture
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[10px] font-bold text-[#2563EB]">
          29 MODULES · 6 DOMAINS
        </span>
      </div>

      {/* Simulated Interactive Two-Panel Layout */}
      <div className="grid grid-cols-12 rounded-xl border border-[#D9E2EE] overflow-hidden bg-[#F8FAFC]">
        {/* Panel 1: Fixed Vertical Primary Navigation Rail */}
        <div className="col-span-4 sm:col-span-3 bg-[#27313A] text-white p-2.5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#DCEAFF] px-2 pb-2 mb-2 border-b border-white/15">
              1. Primary Rail
            </div>
            <div className="space-y-1">
              {WORKSPACE_DOMAINS.map((dom) => {
                const Icon = DOMAIN_ICONS[dom.id];
                const isSelected = dom.id === activeDomain;
                return (
                  <button
                    key={dom.id}
                    type="button"
                    onClick={() => setActiveDomain(dom.id)}
                    aria-pressed={isSelected}
                    className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#2563EB] text-white"
                        : "text-[#D9E2EE] hover:bg-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <Icon size={13} className="shrink-0" aria-hidden="true" />
                      <span className="font-display text-[11.5px] font-bold truncate">
                        {dom.label}
                      </span>
                    </span>
                    <span className="font-mono text-[9.5px] opacity-80">
                      {dom.moduleCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-white/15 px-2 font-mono text-[9px] text-[#DCEAFF]/85 leading-tight">
            RBAC + Plan Gated
          </div>
        </div>

        {/* Panel 2: Contextual Module Sidebar */}
        <div className="col-span-8 sm:col-span-9 bg-white p-3.5 sm:p-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-1 pb-2.5 mb-3 border-b border-[#D9E2EE]">
              <div>
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                  2. Contextual Sidebar · {currentDomainSpec.label} Domain
                </div>
                <div className="font-display text-sm font-extrabold text-[#27313A]">
                  {currentDomainSpec.tagline}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              {domainModules.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#2563EB]">
                        {mod.code}
                      </span>
                      <span className="font-display text-xs font-bold text-[#27313A] truncate">
                        {mod.name}
                      </span>
                    </div>
                    <div className="font-sans text-[10.5px] text-[#56616D] truncate mt-0.5">
                      {mod.purpose}
                    </div>
                  </div>
                  <Lock
                    size={11}
                    className="text-[#56616D] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#D9E2EE] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#56616D]">
            <span>PostgreSQL 16 + Prisma 5 (tenantId isolated)</span>
            <span className="font-semibold text-[#27313A]">React 18 SPA</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WorkspaceDomainsExplorer: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {WORKSPACE_DOMAINS.map((dom) => {
        const Icon = DOMAIN_ICONS[dom.id];
        return (
          <div
            key={dom.id}
            className="rounded-2xl bg-white border border-[#D9E2EE] p-6 flex flex-col justify-between shadow-2xs hover:border-[#2563EB]/45 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[10.5px] font-bold text-[#2563EB]">
                  DOMAIN {dom.code} · {dom.moduleCount} MODULES
                </span>
              </div>

              <h3 className="font-display text-xl font-extrabold text-[#27313A] tracking-tight mb-1">
                {dom.label}
              </h3>
              <p className="font-sans text-xs font-semibold text-[#2563EB] mb-2.5">
                {dom.tagline}
              </p>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#56616D] leading-relaxed mb-5">
                {dom.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-[#D9E2EE]/80 flex flex-wrap gap-1.5">
              {dom.highlightModules.map((modName) => (
                <span
                  key={modName}
                  className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#D9E2EE] font-sans text-[11.5px] font-semibold text-[#27313A]"
                >
                  {modName}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const VoometModulesExplorer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedDomain, setSelectedDomain] = useState<"ALL" | VoometDomainId>("ALL");
  const [expandedModuleId, setExpandedModuleId] = useState<string>("dashboard");

  const visibleModules =
    selectedDomain === "ALL"
      ? VOOMET_MODULES
      : VOOMET_MODULES.filter((m) => m.domain === selectedDomain);

  return (
    <div>
      {/* Domain Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter VOOMET modules by workspace domain"
        className="flex flex-wrap items-center gap-2 mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedDomain === "ALL"}
          onClick={() => setSelectedDomain("ALL")}
          className={`px-3.5 py-2 rounded-xl font-mono text-[11px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
            selectedDomain === "ALL"
              ? "bg-[#27313A] text-white border-[#27313A]"
              : "bg-[#F8FAFC] text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
          }`}
        >
          All {VOOMET_MODULES.length} Modules
        </button>

        {WORKSPACE_DOMAINS.map((dom) => {
          const isSelected = selectedDomain === dom.id;
          return (
            <button
              key={dom.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedDomain(dom.id)}
              className={`px-3.5 py-2 rounded-xl font-sans text-xs font-semibold border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#27313A] text-white border-[#27313A]"
                  : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
              }`}
            >
              {dom.label}{" "}
              <span
                className={
                  isSelected
                    ? "text-[#DCEAFF] font-mono ml-1"
                    : "text-[#2563EB] font-mono ml-1"
                }
              >
                ({dom.moduleCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* Categorized Module Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {visibleModules.map((mod) => {
          const isExpanded = expandedModuleId === mod.id;
          const Icon = DOMAIN_ICONS[mod.domain];
          return (
            <article
              key={mod.id}
              className={`rounded-2xl border bg-white p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                isExpanded
                  ? "border-[#2563EB] shadow-[0_12px_30px_-10px_rgba(37,99,235,0.10)]"
                  : "border-[#D9E2EE] hover:border-[#2563EB]/45"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold tracking-[0.12em] text-[#2563EB]">
                    <Icon size={12} aria-hidden="true" />
                    <span>
                      {mod.domain.toUpperCase()} · {mod.code}
                    </span>
                  </span>
                  <Layers size={14} className="text-[#56616D]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-lg font-extrabold text-[#27313A] tracking-tight leading-snug mb-2">
                  {mod.name}
                </h3>

                <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed mb-4">
                  {mod.purpose}
                </p>

                <ul className="space-y-2 pt-3.5 border-t border-[#D9E2EE]/80 mb-4">
                  {mod.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs sm:text-[12.5px] text-[#27313A]"
                    >
                      <CheckCircle2
                        size={13}
                        className="text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug text-[#56616D]">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expandable Access Control & Entitlement Scope */}
              <div className="pt-3 border-t border-[#D9E2EE]/75">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedModuleId(isExpanded ? "" : mod.id)
                  }
                  className="w-full flex items-center justify-between gap-2 py-1 text-left font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#2563EB] hover:text-[#17191C] cursor-pointer"
                >
                  <span>RBAC &amp; Plan Entitlement</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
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
                      transition={{ duration: 0.22, ease: CALDIM_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-3">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#56616D] mb-1">
                          <Lock size={11} className="text-[#2563EB]" aria-hidden="true" />
                          <span>Enforced Access Guard</span>
                        </div>
                        <div className="font-mono text-[11px] font-semibold text-[#27313A]">
                          {mod.accessControl}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const InteriorLifecycleExplorer: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const currentStage =
    INTERIOR_LIFECYCLE_STAGES[activeIdx] || INTERIOR_LIFECYCLE_STAGES[0];

  return (
    <div className="space-y-6">
      {/* 12-Stage Connected Grid Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {INTERIOR_LIFECYCLE_STAGES.map((stage, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl p-3.5 border transition-colors cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#27313A] text-white border-[#27313A] shadow-sm"
                  : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span
                  className={`font-mono text-[10.5px] font-bold tracking-[0.12em] ${
                    isSelected ? "text-[#DCEAFF]" : "text-[#2563EB]"
                  }`}
                >
                  {stage.step}
                </span>
                <span
                  className={`font-mono text-[9.5px] uppercase ${
                    isSelected ? "text-[#D9E2EE]" : "text-[#56616D]"
                  }`}
                >
                  {stage.domain}
                </span>
              </div>
              <div
                className={`font-display text-xs sm:text-[13px] font-bold leading-snug ${
                  isSelected ? "text-white" : "text-[#27313A]"
                }`}
              >
                {stage.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Lifecycle Stage Detail Card */}
      <div className="rounded-2xl bg-white border border-[#D9E2EE] p-6 sm:p-8 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                Stage {currentStage.step} of 12 · {currentStage.domain} Domain
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#56616D]">
                {currentStage.moduleRef}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight mb-2.5">
              {currentStage.title}
            </h3>
            <p className="font-sans text-sm text-[#56616D] leading-relaxed">
              {currentStage.summary}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#EDF4FF]/65 border border-[#DCEAFF] p-5">
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
              <Compass size={13} aria-hidden="true" />
              <span>Downstream Module Connection</span>
            </div>
            <p className="font-sans text-sm font-semibold text-[#27313A] leading-relaxed">
              {currentStage.connectsTo}
            </p>
            <div className="mt-3 pt-3 border-t border-[#DCEAFF] flex items-center gap-2 font-mono text-[10.5px] text-[#56616D]">
              <Building2 size={12} className="text-[#2563EB]" aria-hidden="true" />
              <span>Single multi-tenant PostgreSQL data model</span>
              <ArrowRight size={12} className="text-[#2563EB]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
