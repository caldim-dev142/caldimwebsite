"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { CALDIM_EASE } from "../animations/Animations";

interface TransformationStop {
  id: string;
  phaseLabel: string;
  tierLabel: string;
  title: string;
  description: string;
}

const stops: TransformationStop[] = [
  {
    id: "00",
    phaseLabel: "Start",
    tierLabel: "Core Architecture",
    title: "Industrial Command Center",
    description:
      "Unifying fragmented operational records into one governed digital core — moving enterprise data from disconnected silos to structured intelligence.",
  },
  {
    id: "01",
    phaseLabel: "Phase 1",
    tierLabel: "Legacy State",
    title: "Birth of Industry",
    description:
      "Assessing manual legacy workflows built on disconnected spreadsheets, engineering drawings, and paper logs where operational data remains trapped outside core systems.",
  },
  {
    id: "02",
    phaseLabel: "Phase 2",
    tierLabel: "Control Shift",
    title: "Legacy vs CALDIM",
    description:
      "Transitioning from aging workstation tools and reactive error handling to a centralized digital workspace with structured operational visibility and live KPI views.",
  },
  {
    id: "03",
    phaseLabel: "Phase 3",
    tierLabel: "Connected Mesh",
    title: "Visibility Audit",
    description:
      "Mapping cross-department workflows across engineering, production, inventory, and finance to eliminate blind spots and connect interdependent plant systems.",
  },
  {
    id: "04",
    phaseLabel: "Phase 4",
    tierLabel: "Human + Model",
    title: "AI Revolution",
    description:
      "Augmenting domain engineers with practical AI assistance — pairing domain expertise with automated pattern detection, document analysis, and decision support.",
  },
  {
    id: "05",
    phaseLabel: "Phase 5",
    tierLabel: "Validation Flow",
    title: "Data Cleanliness",
    description:
      "Standardizing raw operational inputs through structured ingestion, schema validation, deduplication, and quality checks before downstream reporting or AI indexing.",
  },
  {
    id: "06",
    phaseLabel: "Phase 6",
    tierLabel: "Staged Maturity",
    title: "Highway Timeline",
    description:
      "Establishing a phased modernization roadmap with clear operational checkpoints — progressing methodically from manual data capture to governed automation.",
  },
  {
    id: "07",
    phaseLabel: "Phase 7",
    tierLabel: "System Blueprint",
    title: "Foundation Manifesto",
    description:
      "Architecting an extensible enterprise foundation where core software modules, databases, and departmental workflows integrate through consistent governance standards.",
  },
  {
    id: "08",
    phaseLabel: "Phase 8",
    tierLabel: "Automated Output",
    title: "Transformation Factory",
    description:
      "Completing end-to-end digital execution: raw engineering and operational documents enter structured AI workflows and emerge as reliable, audit-ready dashboards.",
  },
];

function renderSchematicDiagram(activeIndex: number) {
  const stageBand = activeIndex <= 2 ? 0 : activeIndex <= 5 ? 1 : 2;
  const activeStep = stops[activeIndex];

  return (
    <div className="bg-[var(--caldim-canvas,#F7F9FC)] p-5 sm:p-7 flex flex-col justify-between gap-5 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--caldim-ink-primary,#102A43)] whitespace-nowrap">
          Blueprint Progression // {activeStep.id}
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--caldim-blue-hover,#1D4ED8)] whitespace-nowrap">
          {activeStep.tierLabel}
        </span>
      </div>

      <div className="rounded-lg bg-white border border-[var(--caldim-border,#E2E8F0)] p-4 sm:p-5">
        <svg
          viewBox="0 0 360 150"
          className="w-full h-36"
          role="img"
          aria-label={`Architectural transformation schematic showing active milestone ${activeStep.id}: ${activeStep.title}`}
        >
          {/* Reference grid */}
          <line x1="20" y1="75" x2="340" y2="75" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="120" y1="20" x2="120" y2="130" stroke="#EEF3F9" strokeWidth="1" />
          <line x1="240" y1="20" x2="240" y2="130" stroke="#EEF3F9" strokeWidth="1" />

          {/* Active progression rail */}
          <line
            x1="56"
            y1="75"
            x2={stageBand === 0 ? 56 : stageBand === 1 ? 180 : 304}
            y2="75"
            stroke="#2563EB"
            strokeWidth="2.5"
          />

          {/* Stage 1: Legacy Inputs */}
          <rect
            x="22"
            y="45"
            width="68"
            height="60"
            rx="6"
            fill={stageBand === 0 ? "#EFF6FF" : "#FFFFFF"}
            stroke={stageBand === 0 ? "#2563EB" : "#CBD5E1"}
            strokeWidth={stageBand === 0 ? "2" : "1.25"}
          />
          <rect x="34" y="61" width="26" height="4" rx="2" fill="#94A3B8" />
          <rect x="34" y="70" width="44" height="4" rx="2" fill={stageBand === 0 ? "#2563EB" : "#CBD5E1"} />
          <rect x="34" y="79" width="34" height="4" rx="2" fill="#CBD5E1" />
          <circle cx="56" cy="45" r="4" fill={stageBand === 0 ? "#06B6D4" : "#94A3B8"} />
          <text x="56" y="124" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="monospace">
            00-02 INPUTS
          </text>

          {/* Stage 2: Governed Core */}
          <rect
            x="146"
            y="45"
            width="68"
            height="60"
            rx="6"
            fill={stageBand === 1 ? "#EFF6FF" : "#FFFFFF"}
            stroke={stageBand === 1 ? "#2563EB" : "#CBD5E1"}
            strokeWidth={stageBand === 1 ? "2" : "1.25"}
          />
          <circle cx="180" cy="75" r="14" fill="none" stroke={stageBand === 1 ? "#2563EB" : "#94A3B8"} strokeWidth="1.5" />
          <circle cx="180" cy="75" r="5" fill={stageBand === 1 ? "#06B6D4" : "#102A43"} />
          <circle cx="180" cy="45" r="4" fill={stageBand === 1 ? "#06B6D4" : stageBand > 1 ? "#2563EB" : "#CBD5E1"} />
          <text x="180" y="124" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="monospace">
            03-05 GOVERNED
          </text>

          {/* Stage 3: Intelligent Output */}
          <rect
            x="270"
            y="45"
            width="68"
            height="60"
            rx="6"
            fill={stageBand === 2 ? "#EFF6FF" : "#FFFFFF"}
            stroke={stageBand === 2 ? "#2563EB" : "#CBD5E1"}
            strokeWidth={stageBand === 2 ? "2" : "1.25"}
          />
          <path
            d="M286 88 L296 76 L306 81 L322 62"
            fill="none"
            stroke={stageBand === 2 ? "#2563EB" : "#64748B"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="322" cy="62" r="3" fill="#06B6D4" />
          <circle cx="304" cy="45" r="4" fill={stageBand === 2 ? "#06B6D4" : "#CBD5E1"} />
          <text x="304" y="124" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="monospace">
            06-08 AI FLOW
          </text>
        </svg>
      </div>

      {/* 3-Band State Summary without unverified claims */}
      <div className="grid grid-cols-3 gap-2 text-left">
        {[
          { range: "00–02", name: "Audit & Control", active: stageBand === 0 },
          { range: "03–05", name: "Clean Pipeline", active: stageBand === 1 },
          { range: "06–08", name: "AI Automation", active: stageBand === 2 },
        ].map((band) => (
          <div
            key={band.range}
            className={`rounded-md border px-3 py-2 transition-colors duration-150 ${
              band.active
                ? "bg-white border-[var(--caldim-blue,#2563EB)]/45 text-[var(--caldim-navy-deep,#071B34)]"
                : "bg-white/60 border-[var(--caldim-border,#E2E8F0)] text-[var(--caldim-text-muted-alt,#475569)]"
            }`}
          >
            <div className="font-mono text-[10px] font-semibold text-[var(--caldim-blue-hover,#1D4ED8)]">
              {band.range}
            </div>
            <div className="text-xs font-semibold leading-snug">{band.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const TransformationCanvas: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Detect visibility inside the viewport without jumping scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: "-20% 0px -20% 0px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Restrained auto-advance when visible, unpaused, unhovered, and reduced motion is off
  useEffect(() => {
    if (!isInView || isPaused || isHovered || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stops.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isInView, isPaused, isHovered, shouldReduceMotion]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + stops.length) % stops.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % stops.length);
  }, []);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      nextIndex = (index + 1) % stops.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      nextIndex = (index - 1 + stops.length) % stops.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = stops.length - 1;
    }
    if (nextIndex !== null) {
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeStop = stops[activeIndex];
  const isAutoPlaying = !isPaused && !isHovered && !shouldReduceMotion;

  return (
    <section
      ref={sectionRef}
      id="transformation-journey"
      aria-labelledby="transformation-heading"
      className="bg-[var(--caldim-surface-secondary,#EEF3F9)] border-b border-[var(--caldim-border,#E2E8F0)] py-16 sm:py-20 lg:py-24 relative"
    >
      <div className="container-caldim">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="badge-caldim">The Journey</span>
              <span className="type-technical text-[var(--caldim-ink-primary,#102A43)]">
                00–08 // Industrial Transformation
              </span>
            </div>
            <h2 id="transformation-heading" className="type-heading mb-4">
              From Chaos to Automation
            </h2>
            <p className="type-body">
              Explore the critical milestones in transforming legacy industrial operations into
              intelligent, AI-driven enterprises. Watch the journey self-automate right before
              your eyes.
            </p>
          </div>

          {/* Playback & Step Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-pressed={!isPaused}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                isAutoPlaying
                  ? "bg-white border-[var(--caldim-blue,#2563EB)]/45 text-[var(--caldim-blue-hover,#1D4ED8)]"
                  : "bg-white/80 border-[var(--caldim-border-strong,#CBD5E1)] text-[var(--caldim-text-muted-alt,#475569)] hover:text-[var(--caldim-navy-deep,#071B34)]"
              }`}
              title={!isPaused ? "Click to pause auto-advancing" : "Click to resume auto-advancing"}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isAutoPlaying
                    ? "bg-[var(--caldim-blue,#2563EB)]"
                    : "bg-[var(--caldim-slate-light,#94A3B8)]"
                }`}
              />
              {isPaused || shouldReduceMotion ? (
                <>
                  <Play size={13} aria-hidden="true" />
                  <span>Autoplay Paused</span>
                </>
              ) : isHovered ? (
                <>
                  <Pause size={13} aria-hidden="true" />
                  <span>Paused (Hover)</span>
                </>
              ) : (
                <>
                  <Pause size={13} aria-hidden="true" />
                  <span>Autoplay Active</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Scroll left to previous phase"
                className="w-10 h-10 rounded-lg border border-[var(--caldim-border-strong,#CBD5E1)] bg-white flex items-center justify-center text-[var(--caldim-ink-primary,#102A43)] hover:border-[var(--caldim-blue,#2563EB)] hover:text-[var(--caldim-blue,#2563EB)] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Scroll right to next phase"
                className="w-10 h-10 rounded-lg border border-[var(--caldim-blue,#2563EB)] bg-[var(--caldim-blue,#2563EB)] flex items-center justify-center text-white hover:bg-[var(--caldim-blue-hover,#1D4ED8)] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 9-Milestone Responsive Index (No Horizontal Scrollbars) */}
        <div
          role="tablist"
          aria-label="Transformation Journey Milestones"
          className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 mb-5 sm:mb-6"
        >
          {stops.map((stop, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={stop.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`transformation-tab-${stop.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="transformation-active-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`relative text-left px-3 py-2.5 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caldim-blue,#2563EB)] ${
                  isActive
                    ? "bg-white border-[var(--caldim-blue,#2563EB)] text-[var(--caldim-navy-deep,#071B34)] shadow-sm"
                    : isPast
                    ? "bg-white/90 border-[var(--caldim-border-strong,#CBD5E1)] text-[var(--caldim-ink-primary,#102A43)] hover:border-[var(--caldim-blue,#2563EB)]/50"
                    : "bg-white/65 border-[var(--caldim-border,#E2E8F0)] text-[var(--caldim-text-muted-alt,#475569)] hover:bg-white hover:text-[var(--caldim-navy-deep,#071B34)]"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[var(--caldim-blue,#2563EB)] rounded-t-lg"
                  />
                )}
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isActive
                        ? "text-[var(--caldim-blue,#2563EB)]"
                        : "text-[var(--caldim-text-muted,#64748B)]"
                    }`}
                  >
                    {stop.id}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive
                        ? "bg-[var(--caldim-cyan,#06B6D4)]"
                        : isPast
                        ? "bg-[var(--caldim-blue,#2563EB)]/50"
                        : "bg-[var(--caldim-border-strong,#CBD5E1)]"
                    }`}
                  />
                </div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] truncate">
                  {stop.phaseLabel}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Dossier Panel */}
        <div
          id="transformation-active-panel"
          role="tabpanel"
          aria-labelledby={`transformation-tab-${activeStop.id}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="surface-caldim-panel bg-white relative"
        >
          {/* Restrained Progress Bar */}
          <div className="h-[3px] w-full bg-[var(--caldim-surface-secondary,#EEF3F9)]">
            {isInView && !isPaused && !isHovered && !shouldReduceMotion ? (
              <motion.div
                key={`progress-${activeStop.id}-${isPaused}-${isHovered}`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.6, ease: "linear" }}
                className="h-full bg-[var(--caldim-blue,#2563EB)]"
              />
            ) : (
              <div
                className="h-full bg-[var(--caldim-blue,#2563EB)] transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / stops.length) * 100}%` }}
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy & Milestone Description */}
            <motion.div
              key={activeStop.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: CALDIM_EASE }
              }
              className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded bg-[var(--caldim-navy-deep,#071B34)] text-white font-mono text-xs font-bold tracking-[0.08em]">
                    {activeStop.id}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--caldim-blue-hover,#1D4ED8)]">
                    {activeStop.phaseLabel} // {activeStop.tierLabel}
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full bg-[var(--caldim-blue-soft,#DBEAFE)] text-[var(--caldim-blue-hover,#1D4ED8)]">
                    Active Step
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--caldim-navy-deep,#071B34)] tracking-tight leading-snug mb-3">
                  {activeStop.title}
                </h3>

                <p className="type-body max-w-2xl">{activeStop.description}</p>
              </div>

              <div className="pt-4 border-t border-[var(--caldim-border,#E2E8F0)] flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--caldim-text-muted-alt,#475569)]">
                  Milestone {String(activeIndex + 1).padStart(2, "0")} of 09
                </div>

                <div className="flex items-center gap-2">
                  {stops.map((s, idx) => (
                    <button
                      key={`dot-${s.id}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Jump to ${s.id} ${s.phaseLabel}: ${s.title}`}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeIndex
                          ? "w-6 bg-[var(--caldim-blue,#2563EB)]"
                          : "w-2 bg-[var(--caldim-border-strong,#CBD5E1)] hover:bg-[var(--caldim-blue,#2563EB)]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Architectural Blueprint Diagram */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[var(--caldim-border,#E2E8F0)]">
              {renderSchematicDiagram(activeIndex)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationCanvas;
