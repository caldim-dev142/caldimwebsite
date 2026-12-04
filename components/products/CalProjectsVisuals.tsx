"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Database,
  GitBranch,
  Layers,
  Network,
  Shield,
  Users,
  Workflow,
} from "lucide-react";
import { CALDIM_EASE } from "@/components/animations/Animations";
import {
  ARCHITECTURE_LINKAGES,
  MATHEMATICAL_FORMULAS,
  MODULE_CATEGORIES,
  OPERATIONAL_WORKFLOW_STEPS,
  PLATFORM_MODULES,
  ROLE_HIERARCHY,
  STATE_MACHINES,
  type ModuleCategory,
} from "./calprojectsData";

/**
 * Hero Architectural System Map derived directly from Section 2 relational architecture.
 * Replaces synthetic mock screenshots with authentic structural documentation.
 */
export const HeroSystemTopologyCard: React.FC = () => {
  const DOMAIN_SPOKES = [
    { code: "M05", title: "CPM Milestones", detail: "FS/SS/FF/SF · Float" },
    { code: "M06", title: "Stage-Gate Reviews", detail: "Kickoff → SOP · R/Y/G" },
    { code: "M07", title: "Parts & BOM", detail: "Stock · Lead Time · 409" },
    { code: "M08", title: "Capex & Risk Budget", detail: "Dept Isolation · Holt-Winters" },
    { code: "M09", title: "Excel & Dynamic SQL", detail: "10-Step Ingestion · JSONB" },
    { code: "M10–11", title: "Meetings & AI MOM", detail: "Whisper · GPT-4o-mini" },
    { code: "M12", title: "Issues & 3-Tier Esc.", detail: "PM → Head → VP/Admin" },
    { code: "M13–14", title: "DV/PV, PPAP & 8D", detail: "FPY/DPPM · Pareto · Sentiment" },
    { code: "M15–16", title: "Analytics & AI Risk", detail: "ECharts · HealthScore" },
    { code: "M17–18", title: "WebSockets & MCP", detail: "Real-Time · FastMCP" },
  ];

  return (
    <div className="rounded-2xl bg-white border border-[#D9E2EE] p-4 sm:p-5 shadow-[0_20px_50px_-15px_rgba(23,25,28,0.12)]">
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D9E2EE]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#27313A]">
            CALProjects · Relational Anchor Map
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[10px] font-bold text-[#2563EB]">
          18 MODULES
        </span>
      </div>

      {/* Top Master Anchor */}
      <div className="rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] p-3 mb-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            M01–03 · Identity &amp; Workforce Anchors
          </span>
          <span className="font-mono text-[10px] text-[#56616D]">7 Default Roles</span>
        </div>
        <div className="font-sans text-xs font-semibold text-[#27313A]">
          Departments &amp; Roles ↔ Employees (employee_id) ↔ ApplicationAccess &amp; UserIntegrations
        </div>
      </div>

      {/* Program Core Hub */}
      <div className="rounded-xl bg-[#27313A] text-white px-4 py-3 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#DCEAFF]">
              M04 · Program Core Anchor
            </div>
            <div className="font-display text-sm sm:text-base font-extrabold text-white">
              Projects Core (id PK · PRJxxx · Cascaded Name)
            </div>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 border border-white/20 text-[#DCEAFF]">
            CFT · 9-Char Join Code
          </span>
        </div>
      </div>

      {/* Connected Domain Modules Grid */}
      <div className="grid grid-cols-2 gap-2">
        {DOMAIN_SPOKES.map((spoke) => (
          <div
            key={spoke.code}
            className="rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] px-2.5 py-2"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[9.5px] font-bold text-[#2563EB]">
                {spoke.code}
              </span>
              <span className="font-mono text-[9px] text-[#56616D] truncate">
                {spoke.detail}
              </span>
            </div>
            <div className="font-display text-[11.5px] font-bold text-[#27313A] leading-tight mt-0.5">
              {spoke.title}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-3 mt-3 border-t border-[#D9E2EE] flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono text-[#56616D]">
        <span>FastAPI 0.135.1 · PostgreSQL + JSONB</span>
        <span className="font-semibold text-[#27313A]">React 18 · ECharts 6.0 · FastMCP</span>
      </div>
    </div>
  );
};

export const RoleHierarchyExplorer: React.FC = () => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(ROLE_HIERARCHY[0].id);
  const activeRole =
    ROLE_HIERARCHY.find((r) => r.id === selectedRoleId) || ROLE_HIERARCHY[0];

  return (
    <div className="space-y-6">
      {/* Visual Hierarchy Tier Strip matching Markdown Diagram */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {ROLE_HIERARCHY.map((role) => {
          const isSelected = role.id === activeRole.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRoleId(role.id)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl p-3.5 border transition-colors cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#27313A] border-[#27313A] text-white shadow-sm"
                  : "bg-white border-[#D9E2EE] text-[#27313A] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-2">
                <Users
                  size={14}
                  className={isSelected ? "text-[#DCEAFF]" : "text-[#2563EB]"}
                  aria-hidden="true"
                />
                <span
                  className={`font-mono text-[9.5px] font-bold ${
                    isSelected ? "text-[#DCEAFF]" : "text-[#56616D]"
                  }`}
                >
                  {role.badge}
                </span>
              </div>
              <div>
                <div
                  className={`font-display text-xs sm:text-[13px] font-extrabold leading-tight ${
                    isSelected ? "text-white" : "text-[#27313A]"
                  }`}
                >
                  {role.name}
                </div>
                <div
                  className={`font-sans text-[10.5px] mt-1 leading-snug line-clamp-2 ${
                    isSelected ? "text-[#D9E2EE]" : "text-[#56616D]"
                  }`}
                >
                  {role.tier.replace(/^Tier \d+ · /, "")}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Role Responsibility Inspector */}
      <div className="rounded-2xl bg-white border border-[#D9E2EE] p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="lg:max-w-xl">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                {activeRole.tier}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#56616D]">
                {activeRole.badge}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight mb-2">
              {activeRole.name}
            </h3>
            <p className="font-sans text-sm text-[#56616D] leading-relaxed mb-5">
              {activeRole.scope}
            </p>
            <div className="space-y-2.5 pt-4 border-t border-[#D9E2EE]">
              {activeRole.governanceRules.map((rule) => (
                <div
                  key={rule}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#27313A]"
                >
                  <Shield
                    size={14}
                    className="text-[#2563EB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{rule}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-[440px] rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-4 sm:p-5 shrink-0">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#27313A] mb-3">
              Default Seeded Permissions ({activeRole.seededPermissions.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeRole.seededPermissions.map((perm) => (
                <span
                  key={perm}
                  className="px-2.5 py-1 rounded-md bg-white border border-[#D9E2EE] font-mono text-[11px] font-medium text-[#27313A]"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ModulesExplorer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | ModuleCategory>("ALL");
  const [expandedModuleNumber, setExpandedModuleNumber] = useState<string>("01");

  const visibleModules =
    selectedCategory === "ALL"
      ? PLATFORM_MODULES
      : PLATFORM_MODULES.filter((m) => m.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter 18 platform modules by domain"
        className="flex flex-wrap items-center gap-2 mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "ALL"}
          onClick={() => setSelectedCategory("ALL")}
          className={`px-3.5 py-2 rounded-xl font-mono text-[11px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
            selectedCategory === "ALL"
              ? "bg-[#27313A] text-white border-[#27313A]"
              : "bg-[#F8FAFC] text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
          }`}
        >
          All 18 Modules
        </button>

        {MODULE_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          const count = PLATFORM_MODULES.filter((m) => m.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-xl font-sans text-xs font-semibold border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#27313A] text-white border-[#27313A]"
                  : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
              }`}
            >
              {category}{" "}
              <span className={isSelected ? "text-[#DCEAFF] font-mono ml-1" : "text-[#2563EB] font-mono ml-1"}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* 18-Module Grid preserving every module distinctly */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {visibleModules.map((mod) => {
          const isExpanded = expandedModuleNumber === mod.number;
          return (
            <article
              key={mod.number}
              className={`rounded-2xl border bg-white p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                isExpanded
                  ? "border-[#2563EB] shadow-[0_12px_30px_-10px_rgba(37,99,235,0.10)]"
                  : "border-[#D9E2EE] hover:border-[#2563EB]/45"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold tracking-[0.14em] text-[#2563EB]">
                    MODULE {mod.number}
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#56616D]">
                    {mod.category}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-[19px] font-extrabold text-[#27313A] tracking-tight leading-snug mb-2">
                  {mod.name}
                </h3>

                <p className="font-sans text-xs sm:text-[13.5px] text-[#56616D] leading-relaxed mb-4">
                  {mod.purpose}
                </p>

                {/* Primary Documented Functionalities */}
                <ul className="space-y-2 pt-3.5 border-t border-[#D9E2EE]/80 mb-4">
                  {mod.functionalities.map((fn) => (
                    <li
                      key={fn}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#27313A]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug text-[#56616D]">{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expandable Data Entities & Workspace Components */}
              <div className="pt-3 border-t border-[#D9E2EE]/75">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedModuleNumber(isExpanded ? "" : mod.number)
                  }
                  className="w-full flex items-center justify-between gap-2 py-1 text-left font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] hover:text-[#17191C] cursor-pointer"
                >
                  <span>Domain Tables &amp; UI Workspaces</span>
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
                      <div className="mt-3 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-3.5 space-y-3">
                        <div>
                          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#56616D] mb-1.5">
                            Persistence Tables &amp; Stores
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {mod.domainEntities.map((table) => (
                              <span
                                key={table}
                                className="px-2 py-0.5 rounded bg-white border border-[#D9E2EE] font-mono text-[10.5px] text-[#27313A]"
                              >
                                {table}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#56616D] mb-1.5">
                            Frontend Workspaces &amp; Slices
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {mod.workspaceComponents.map((comp) => (
                              <span
                                key={comp}
                                className="px-2 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[10.5px] text-[#2563EB]"
                              >
                                {comp}
                              </span>
                            ))}
                          </div>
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

export const ArchitectureLinkagesExplorer: React.FC = () => {
  const [selectedLinkId, setSelectedLinkId] = useState<string>(
    ARCHITECTURE_LINKAGES[0].id
  );
  const activeLink =
    ARCHITECTURE_LINKAGES.find((l) => l.id === selectedLinkId) ||
    ARCHITECTURE_LINKAGES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left: Selectable Linkage Pathways */}
      <div className="lg:col-span-5 space-y-2.5">
        {ARCHITECTURE_LINKAGES.map((link, idx) => {
          const isSelected = link.id === activeLink.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => setSelectedLinkId(link.id)}
              aria-pressed={isSelected}
              className={`w-full text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#27313A] border-[#27313A] text-white shadow-sm"
                  : "bg-white border-[#D9E2EE] text-[#27313A] hover:border-[#2563EB] hover:bg-[#EDF4FF]/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                    isSelected ? "text-[#DCEAFF]" : "text-[#2563EB]"
                  }`}
                >
                  LINK {String(idx + 1).padStart(2, "0")} · {link.subtitle}
                </span>
                <Network
                  size={14}
                  className={isSelected ? "text-[#DCEAFF]" : "text-[#56616D]"}
                  aria-hidden="true"
                />
              </div>
              <div
                className={`font-display text-sm sm:text-[15px] font-bold leading-snug ${
                  isSelected ? "text-white" : "text-[#27313A]"
                }`}
              >
                {link.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Relational Linkage Diagram & Inspector */}
      <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D9E2EE] p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#D9E2EE]">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB] block mb-1">
              {activeLink.modulesIncluded}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight">
              {activeLink.title}
            </h3>
          </div>
          <span className="px-3 py-1 rounded-lg bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-semibold text-[#27313A]">
            {activeLink.anchorKeys}
          </span>
        </div>

        {/* Visual Flow Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center mb-6">
          <div className="sm:col-span-5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#56616D] mb-2">
              <Database size={13} className="text-[#2563EB]" aria-hidden="true" />
              <span>Upstream Sources</span>
            </div>
            <ul className="space-y-1.5">
              {activeLink.upstream.map((u) => (
                <li
                  key={u}
                  className="font-sans text-xs sm:text-[13px] font-semibold text-[#27313A]"
                >
                  • {u}
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center">
              <ArrowRight size={15} className="rotate-90 sm:rotate-0" aria-hidden="true" />
            </div>
          </div>

          <div className="sm:col-span-5 rounded-xl bg-[#EDF4FF]/65 border border-[#DCEAFF] p-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2563EB] mb-2">
              <Layers size={13} className="text-[#2563EB]" aria-hidden="true" />
              <span>Synchronized Downstream Consumers</span>
            </div>
            <ul className="space-y-1.5">
              {activeLink.downstream.map((d) => (
                <li
                  key={d}
                  className="font-sans text-xs sm:text-[13px] font-semibold text-[#27313A]"
                >
                  • {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-4 sm:p-5">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#27313A] mb-1.5">
            Documented Synchronization Mechanism
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed">
            {activeLink.mechanism}
          </p>
        </div>
      </div>
    </div>
  );
};

export const OperationalWorkflowExplorer: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const currentStep = OPERATIONAL_WORKFLOW_STEPS[activeIdx] || OPERATIONAL_WORKFLOW_STEPS[0];

  return (
    <div className="space-y-6">
      {/* 6-Stage Interactive Pipeline Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {OPERATIONAL_WORKFLOW_STEPS.map((stage, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl p-4 border transition-colors cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#27313A] text-white border-[#27313A] shadow-sm"
                  : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`font-mono text-xs font-bold tracking-[0.14em] ${
                    isSelected ? "text-[#DCEAFF]" : "text-[#2563EB]"
                  }`}
                >
                  STAGE {stage.step}
                </span>
                <Workflow
                  size={14}
                  className={isSelected ? "text-[#DCEAFF]" : "text-[#56616D]"}
                  aria-hidden="true"
                />
              </div>
              <div>
                <div
                  className={`font-display text-sm font-bold leading-snug ${
                    isSelected ? "text-white" : "text-[#27313A]"
                  }`}
                >
                  {stage.shortLabel}
                </div>
                <div
                  className={`font-mono text-[10px] mt-1 ${
                    isSelected ? "text-[#D9E2EE]" : "text-[#56616D]"
                  }`}
                >
                  {stage.modules}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Workflow Phase Detail Card */}
      <div className="rounded-2xl bg-white border border-[#D9E2EE] p-6 sm:p-8 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                Phase {currentStep.step} of 06
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#56616D]">
                {currentStep.modules}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight mb-4">
              {currentStep.title}
            </h3>
            <ul className="space-y-3">
              {currentStep.sequence.map((item, sIdx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-3.5"
                >
                  <span className="w-6 h-6 rounded-md bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold text-[#2563EB] flex items-center justify-center shrink-0">
                    {sIdx + 1}
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-medium text-[#27313A] leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#EDF4FF]/65 border border-[#DCEAFF] p-5 sm:p-6">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
              Operational Transition Output
            </div>
            <p className="font-sans text-sm text-[#27313A] font-semibold leading-relaxed mb-4">
              {currentStep.outcome}
            </p>
            <div className="pt-3 border-t border-[#DCEAFF] font-mono text-[11px] text-[#56616D]">
              Sequential program governance handoff validated by FastAPI workflows &amp; RBAC.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const StateMachineExplorer: React.FC = () => {
  const [selectedFsmId, setSelectedFsmId] = useState<string>(STATE_MACHINES[0].id);
  const activeFsm =
    STATE_MACHINES.find((f) => f.id === selectedFsmId) || STATE_MACHINES[0];

  return (
    <div className="space-y-6">
      {/* 5 FSM Selector Tabs */}
      <div
        role="tablist"
        aria-label="State machine governance workflows"
        className="flex flex-wrap gap-2"
      >
        {STATE_MACHINES.map((fsm) => {
          const isSelected = fsm.id === activeFsm.id;
          return (
            <button
              key={fsm.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedFsmId(fsm.id)}
              className={`px-3.5 py-2.5 rounded-xl font-sans text-xs sm:text-[13px] font-semibold border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#27313A] text-white border-[#27313A]"
                  : "bg-white text-[#27313A] border-[#D9E2EE] hover:border-[#2563EB] hover:bg-[#EDF4FF]"
              }`}
            >
              {fsm.title.replace(" FSM", "")}
            </button>
          );
        })}
      </div>

      {/* Visual State Progression + Structured Transitions */}
      <div className="rounded-2xl bg-white border border-[#D9E2EE] p-5 sm:p-7 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#D9E2EE]">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#27313A]">
              {activeFsm.title}
            </h3>
            <div className="font-mono text-[11px] text-[#56616D] mt-0.5">
              Governed Fields: {activeFsm.scope}
            </div>
          </div>
          <GitBranch size={18} className="text-[#2563EB] shrink-0" aria-hidden="true" />
        </div>

        {/* Visual State Ribbon */}
        <div className="flex flex-wrap items-center gap-2 mb-6 p-3.5 rounded-xl bg-[#EDF4FF]/60 border border-[#DCEAFF]">
          {activeFsm.statesSummary.map((state, idx) => (
            <React.Fragment key={state}>
              <span className="px-2.5 py-1 rounded-md bg-white border border-[#DCEAFF] font-mono text-[11px] font-bold text-[#27313A]">
                {state}
              </span>
              {idx < activeFsm.statesSummary.length - 1 && (
                <ArrowRight size={13} className="text-[#2563EB] shrink-0" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Visual Transition Cards (avoiding dense wide raw tables on mobile/tablet) */}
        <div className="space-y-3">
          {activeFsm.transitions.map((t, idx) => (
            <div
              key={`${t.currentState}-${t.action}-${idx}`}
              className="rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center"
            >
              <div className="lg:col-span-5 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-white border border-[#D9E2EE] font-mono text-[11px] font-semibold text-[#56616D]">
                  {t.currentState}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#2563EB]">
                  <span>[{t.action}]</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </span>
                <span className="px-2.5 py-1 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold text-[#17191C]">
                  {t.targetState}
                </span>
              </div>

              <div className="lg:col-span-2">
                <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#56616D] lg:hidden mr-1.5">
                  Trigger:
                </span>
                <span className="font-sans text-xs font-semibold text-[#27313A]">
                  {t.trigger}
                </span>
              </div>

              <div className="lg:col-span-5 font-sans text-xs sm:text-[13px] text-[#56616D] leading-snug">
                {t.preconditions}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const MathematicalFormulasAccordion: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string>(MATHEMATICAL_FORMULAS[0].id);

  return (
    <div className="space-y-3.5">
      {MATHEMATICAL_FORMULAS.map((formula) => {
        const isExpanded = openId === formula.id;
        return (
          <div
            key={formula.id}
            className={`rounded-2xl bg-white border transition-colors ${
              isExpanded ? "border-[#2563EB]" : "border-[#D9E2EE]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => setOpenId(isExpanded ? "" : formula.id)}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Calculator size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                    FORMULA {formula.number}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#27313A] leading-snug">
                    {formula.title}
                  </h3>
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
                  transition={{ duration: 0.24, ease: CALDIM_EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#D9E2EE]/80 space-y-4">
                    <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed">
                      {formula.context}
                    </p>

                    <div className="space-y-2.5">
                      {formula.equations.map((eq) => (
                        <div
                          key={eq.label}
                          className="rounded-xl bg-[#EDF4FF]/60 border border-[#DCEAFF] p-3.5 sm:p-4 overflow-x-auto"
                        >
                          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563EB] mb-1">
                            {eq.label}
                          </div>
                          <code className="font-mono text-xs sm:text-[13px] font-semibold text-[#17191C] whitespace-pre-wrap break-words">
                            {eq.expression}
                          </code>
                        </div>
                      ))}
                    </div>

                    <p className="font-sans text-xs text-[#27313A] font-medium bg-[#F8FAFC] border border-[#D9E2EE] rounded-lg px-3.5 py-2.5">
                      {formula.notes}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
