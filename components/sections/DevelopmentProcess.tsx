"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Requirements gathering, stakeholder interviews, and technical scoping to define project objectives.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Architecture design, technology selection, sprint planning, and project roadmap creation.",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Wireframes, user flows, prototypes, and design system creation before a single line of code is written.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Agile sprints with regular demos, code reviews, and continuous integration practices throughout.",
  },
  {
    number: "05",
    title: "Quality Assurance",
    description:
      "Automated testing, manual QA, performance profiling, and security scanning on every release.",
  },
  {
    number: "06",
    title: "Deployment",
    description:
      "Staged rollout, infrastructure setup, monitoring configuration, and production go-live support.",
  },
  {
    number: "07",
    title: "Ongoing Support",
    description:
      "Post-launch monitoring, feature iterations, SLA-backed maintenance, and continuous improvement.",
  },
];

export const DevelopmentProcess: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Detect visibility inside the viewport without forcing scroll position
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

  // Auto-advance stages 01..07 on a 3.6s cadence when visible, not hovered/paused, and reduced-motion is off
  useEffect(() => {
    if (!isInView || isHovered || isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveStep((prevIndex) => (prevIndex + 1) % steps.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isInView, isHovered, isPaused, shouldReduceMotion]);

  const handleStepClick = useCallback((index: number) => {
    setActiveStep(index);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (index + 1) % steps.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (index - 1 + steps.length) % steps.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = steps.length - 1;
    }
    if (nextIndex !== null) {
      setActiveStep(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const current = steps[activeStep];
  const prevStage = activeStep > 0 ? steps[activeStep - 1] : null;
  const nextStage = activeStep < steps.length - 1 ? steps[activeStep + 1] : null;
  const isAutoPlaying = isInView && !isHovered && !isPaused && !shouldReduceMotion;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="bg-[var(--caldim-surface-secondary,#EEF3F9)] border-b border-[var(--caldim-border,#E2E8F0)] py-16 sm:py-20 lg:py-24 relative"
    >
      <div className="container-caldim">
        {/* Editorial Section Header */}
        <FadeUp className="mb-10 sm:mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="badge-caldim">Delivery Lifecycle</span>
                <span className="type-technical text-[var(--caldim-ink-primary,#102A43)]">
                  01–07 // Engineering Process
                </span>
              </div>
              <h2 id="process-heading" className="type-heading mb-4">
                How We Build
              </h2>
              <p className="type-body">
                A structured, transparent delivery process that self-automates step by step right
                before your eyes, reducing risk and ensuring your project ships on time.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-pressed={!isPaused}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[var(--caldim-border-strong,#CBD5E1)] bg-white font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--caldim-ink-primary,#102A43)] hover:border-[var(--caldim-blue,#2563EB)] transition-colors cursor-pointer"
              >
                {isPaused || shouldReduceMotion ? (
                  <>
                    <Play size={13} aria-hidden="true" />
                    <span>Resume Cycle</span>
                  </>
                ) : (
                  <>
                    <Pause size={13} aria-hidden="true" />
                    <span>{isHovered ? "Paused" : "Pause Cycle"}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStep((prev) => (prev - 1 + steps.length) % steps.length)
                }
                aria-label="Previous process stage"
                className="w-10 h-10 rounded-lg border border-[var(--caldim-border-strong,#CBD5E1)] bg-white flex items-center justify-center text-[var(--caldim-ink-primary,#102A43)] hover:border-[var(--caldim-blue,#2563EB)] hover:text-[var(--caldim-blue,#2563EB)] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                aria-label="Next process stage"
                className="w-10 h-10 rounded-lg border border-[var(--caldim-blue,#2563EB)] bg-[var(--caldim-blue,#2563EB)] flex items-center justify-center text-white hover:bg-[var(--caldim-blue-hover,#1D4ED8)] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </FadeUp>

        {/* Asymmetric 5 / 7 Split Editorial Timeline + Stage Dossier */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left: Vertical Editorial Spine Timeline */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[19px] top-6 bottom-6 w-px bg-[var(--caldim-border-strong,#CBD5E1)]"
            />
            <div
              role="tablist"
              aria-label="Engineering Development Process Stages"
              aria-orientation="vertical"
              className="flex flex-col gap-2"
            >
              {steps.map((step, i) => {
                const isActive = i === activeStep;
                const isCompleted = i < activeStep;
                return (
                  <button
                    key={step.number}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`process-tab-${step.number}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="process-active-panel"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`Step ${step.number}: ${step.title}`}
                    onClick={() => handleStepClick(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className={`relative w-full text-left flex items-center gap-4 px-3.5 sm:px-4 py-3 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caldim-blue,#2563EB)] ${
                      isActive
                        ? "bg-white border-[var(--caldim-blue,#2563EB)] shadow-sm"
                        : "bg-white/75 border-[var(--caldim-border,#E2E8F0)] hover:bg-white hover:border-[var(--caldim-border-strong,#CBD5E1)]"
                    }`}
                  >
                    <span
                      className={`relative z-10 w-8 h-8 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 border transition-colors ${
                        isActive
                          ? "bg-[var(--caldim-blue,#2563EB)] border-[var(--caldim-blue,#2563EB)] text-white"
                          : isCompleted
                          ? "bg-[var(--caldim-navy-deep,#071B34)] border-[var(--caldim-navy-deep,#071B34)] text-white"
                          : "bg-[var(--caldim-canvas,#F7F9FC)] border-[var(--caldim-border-strong,#CBD5E1)] text-[var(--caldim-text-muted-alt,#475569)]"
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-display text-sm sm:text-base font-bold truncate ${
                          isActive
                            ? "text-[var(--caldim-navy-deep,#071B34)]"
                            : "text-[var(--caldim-ink-primary,#102A43)]"
                        }`}
                      >
                        {step.title}
                      </div>
                    </div>

                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.1em] shrink-0 ${
                        isActive
                          ? "text-[var(--caldim-blue-hover,#1D4ED8)]"
                          : "text-[var(--caldim-text-muted,#64748B)]"
                      }`}
                    >
                      {isActive ? "Active" : isCompleted ? "Done" : "Queued"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Stage Specification Panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 order-1 lg:order-2">
            <div
              id="process-active-panel"
              role="tabpanel"
              aria-labelledby={`process-tab-${current.number}`}
              className="surface-caldim-panel bg-white"
            >
              {/* Top stage timer bar */}
              <div className="h-[3px] w-full bg-[var(--caldim-surface-secondary,#EEF3F9)]">
                {isAutoPlaying ? (
                  <motion.div
                    key={`${activeStep}-${isHovered}-${isPaused}-${isInView}`}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3.6, ease: "linear" }}
                    className="h-full bg-[var(--caldim-blue,#2563EB)]"
                  />
                ) : (
                  <div
                    className="h-full bg-[var(--caldim-blue,#2563EB)] transition-all duration-300"
                    style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                  />
                )}
              </div>

              <motion.div
                key={current.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.24, ease: CALDIM_EASE }
                }
                className="p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--caldim-blue-hover,#1D4ED8)]">
                    Stage {current.number} // 07
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {steps.map((s, idx) => (
                      <span
                        key={s.number}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          idx === activeStep
                            ? "w-6 bg-[var(--caldim-blue,#2563EB)]"
                            : idx < activeStep
                            ? "w-2 bg-[var(--caldim-navy-deep,#071B34)]"
                            : "w-2 bg-[var(--caldim-border-strong,#CBD5E1)]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-mono text-4xl sm:text-5xl font-bold text-[var(--caldim-blue,#2563EB)] tracking-tight leading-none">
                    {current.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--caldim-navy-deep,#071B34)] tracking-tight leading-tight">
                    {current.title}
                  </h3>
                </div>

                <p className="type-body text-base sm:text-lg mb-8 max-w-xl">
                  {current.description}
                </p>

                {/* Sequential Handoff Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-[var(--caldim-border,#E2E8F0)]">
                  <div className="rounded-lg bg-[var(--caldim-canvas,#F7F9FC)] border border-[var(--caldim-border,#E2E8F0)] px-4 py-3">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--caldim-text-muted,#64748B)] mb-1">
                      Previous Stage
                    </div>
                    <div className="font-display text-sm font-bold text-[var(--caldim-ink-primary,#102A43)]">
                      {prevStage ? `${prevStage.number} — ${prevStage.title}` : "Initial Engagement"}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[var(--caldim-canvas,#F7F9FC)] border border-[var(--caldim-border,#E2E8F0)] px-4 py-3">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--caldim-text-muted,#64748B)] mb-1">
                      Next Handoff
                    </div>
                    <div className="font-display text-sm font-bold text-[var(--caldim-ink-primary,#102A43)]">
                      {nextStage ? `${nextStage.number} — ${nextStage.title}` : "Continuous SLA Cycle"}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcess;
