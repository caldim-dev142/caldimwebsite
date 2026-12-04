"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { CheckCircle2, Calendar } from "lucide-react";
import { CALDIM_EASE, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface HorizontalMilestone {
  yearNumber: number;
  yearLabel: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
}

export const HORIZONTAL_MILESTONES: HorizontalMilestone[] = [
  {
    yearNumber: 2016,
    yearLabel: "2016",
    badge: "FOUNDING PRACTICE",
    title: "Engineering Foundation & Precision Tooling",
    description:
      "CALDIM established its core physical engineering practice in Tamil Nadu, delivering precision machine tooling, CNC fabrication, mechanical fixtures, and industrial automation solutions to automotive and manufacturing clients.",
    highlights: [
      "Precision automotive machine fixtures",
      "Factory-floor mechanical tooling",
      "Sub-millimeter tolerance discipline",
    ],
  },
  {
    yearNumber: 2020,
    yearLabel: "2020",
    badge: "INTERNAL R&D",
    title: "Internal Digitalization & Tooling Telemetry",
    description:
      "Recognized the critical operational gap between physical machine shop operations and manual software tracking. Began developing internal proprietary digital tools for automated drawing intake, job scheduling, and inventory ledgers.",
    highlights: [
      "Proprietary CAD/drawing intake engines",
      "Job-floor production scheduling tools",
      "Initial ERP bridge experiments",
    ],
  },
  {
    yearNumber: 2025,
    yearLabel: "2025",
    badge: "SOFTWARE DIVISION",
    title: "CALDIM-DAS Software Division Founded",
    description:
      "CALDIM Digital & Automation Solutions (Software Division) officially launched as a dedicated software organization to bring deterministic cloud software, high-concurrency architectures, and applied AI platforms to the broader industrial enterprise market.",
    highlights: [
      "Dedicated software division headquarters",
      "D-U-N-S® 86-039-9952 corporate verification",
      "Deterministic cloud & applied AI focus",
    ],
  },
];

// High-precision smooth count-up counter component
function AnimatedYearCounter({
  targetYear,
  duration = 2.0,
  delay = 0,
  shouldAnimate,
  reducedMotion,
}: {
  targetYear: number;
  duration?: number;
  delay?: number;
  shouldAnimate: boolean;
  reducedMotion: boolean;
}) {
  const [count, setCount] = useState<number>(reducedMotion ? targetYear : 0);

  useEffect(() => {
    if (reducedMotion) {
      setCount(targetYear);
      return;
    }

    if (!shouldAnimate) return;

    let timeoutId: NodeJS.Timeout;
    let animFrameId: number;

    timeoutId = setTimeout(() => {
      const startTime = performance.now();
      const totalDuration = duration * 1000;

      // Easing function: easeOutCubic for fast initial count and gentle deceleration
      const easeOutCubic = (t: number) => --t * t * t + 1;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);
        const eased = easeOutCubic(progress);
        const current = Math.floor(eased * targetYear);

        setCount(current);

        if (progress < 1) {
          animFrameId = requestAnimationFrame(tick);
        } else {
          setCount(targetYear);
        }
      };

      animFrameId = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animFrameId);
    };
  }, [shouldAnimate, targetYear, duration, delay, reducedMotion]);

  return <span>{count}</span>;
}

export const OurJourneyTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="our-foundation"
      aria-labelledby="our-foundation-heading"
      className="relative z-20 w-full py-24 sm:py-28 lg:py-36 overflow-hidden select-none bg-transparent"
      style={{
        backgroundImage: "url('/images/our%20work/UI/bg_image.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "transparent",
      }}
    >
      {/* Genuinely transparent background — all dark background overlays, blur, and dimming gradients removed */}

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 bg-transparent">
        {/* Section Header with Oversized Number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20 bg-transparent">
          <div className="lg:col-span-8 bg-transparent">
            <span
              className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-white/30 tracking-tighter leading-none select-none block mb-2"
              style={{
                textShadow: "0 2px 14px rgba(0, 0, 0, 0.6)",
              }}
            >
              02
            </span>
            <SectionEyebrow
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold uppercase tracking-[0.16em] mb-4 bg-transparent border border-white/40 text-[#FFFFFF] shadow-sm"
              style={{
                textShadow: "0 1px 4px rgba(0, 0, 0, 0.8)",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
              }}
            >
              <Calendar size={12} className="text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
              <span style={{ color: "#FFFFFF" }}>OUR FOUNDATION • COMPANY TIMELINE</span>
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="our-foundation-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] !text-[#FFFFFF]"
              style={{
                color: "#FFFFFF",
                textShadow: "0 2px 12px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.95)",
              }}
            >
              Milestones in Precision &amp; Code.
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4 bg-transparent">
            <StaggerText
              className="font-sans text-sm sm:text-base leading-relaxed font-normal !text-[#FFFFFF]"
              style={{
                color: "#FFFFFF",
                textShadow: "0 2px 8px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95)",
              }}
            >
              A verified journey from physical automotive machine tooling in 2016 to high-concurrency
              enterprise software suites today.
            </StaggerText>
          </div>
        </div>

        {/* ── Desktop & Tablet: Horizontal 3-Column Timeline with Animated Year Counters ── */}
        <div className="hidden md:block bg-transparent">
          {/* 3 Large Year Counters Row */}
          <div className="grid grid-cols-3 gap-8 lg:gap-14 items-end mb-6 bg-transparent">
            {HORIZONTAL_MILESTONES.map((milestone, idx) => (
              <div key={`year-${milestone.yearNumber}`} className="text-left bg-transparent">
                <div
                  className="font-display text-6xl lg:text-7xl xl:text-8xl font-extrabold !text-[#FFFFFF] tracking-tight leading-none"
                  style={{
                    color: "#FFFFFF",
                    textShadow: "0 4px 18px rgba(0, 0, 0, 0.85), 0 2px 6px rgba(0, 0, 0, 0.95)",
                  }}
                >
                  <AnimatedYearCounter
                    targetYear={milestone.yearNumber}
                    duration={2.0 + idx * 0.2}
                    delay={0.15 + idx * 0.18}
                    shouldAnimate={isInView}
                    reducedMotion={!!shouldReduceMotion}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Continuous Horizontal Connecting Line with Circular Markers */}
          <div className="relative w-full py-4 mb-8 bg-transparent">
            {/* The Connecting Line running across all 3 milestones */}
            <div
              className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/60 -translate-y-1/2 pointer-events-none"
              style={{ boxShadow: "0 1px 4px rgba(0, 0, 0, 0.8)" }}
            />

            {/* Grid matching the 3 columns to align markers precisely with year counters */}
            <div className="grid grid-cols-3 gap-8 lg:gap-14 bg-transparent">
              {HORIZONTAL_MILESTONES.map((milestone) => (
                <div key={`marker-${milestone.yearNumber}`} className="relative flex items-center bg-transparent">
                  {/* Circular Milestone Marker Node */}
                  <div
                    className="relative z-10 w-4 h-4 rounded-full bg-[#FFFFFF] border-2 border-white"
                    style={{
                      boxShadow: "0 0 14px rgba(255, 255, 255, 0.9), 0 2px 6px rgba(0, 0, 0, 0.9)",
                    }}
                  />
                  {/* Subtle active pulse halo */}
                  <div className="absolute left-0 w-4 h-4 rounded-full bg-white/40 animate-ping pointer-events-none" />
                </div>
              ))}
            </div>
          </div>

          {/* Milestone Content Row Underneath Each Year */}
          <div className="grid grid-cols-3 gap-8 lg:gap-14 items-start bg-transparent">
            {HORIZONTAL_MILESTONES.map((milestone, idx) => (
              <motion.div
                key={`content-${milestone.yearNumber}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : 0.2 + idx * 0.12,
                  ease: CALDIM_EASE,
                }}
                className="group bg-transparent"
              >
                {/* Phase & Label */}
                <div className="flex items-center justify-between gap-2 mb-3 bg-transparent">
                  <span
                    className="font-mono text-xs font-bold uppercase tracking-wider !text-[#FFFFFF]"
                    style={{
                      color: "#FFFFFF",
                      textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                    }}
                  >
                    {milestone.badge}
                  </span>
                  <span
                    className="font-mono text-[11px] font-semibold !text-[#FFFFFF]/90"
                    style={{
                      color: "rgba(255, 255, 255, 0.9)",
                      textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                    }}
                  >
                    Phase 0{idx + 1}
                  </span>
                </div>

                {/* Milestone Title */}
                <h3
                  className="font-display text-xl lg:text-2xl font-bold tracking-tight mb-3 !text-[#FFFFFF]"
                  style={{
                    color: "#FFFFFF",
                    textShadow: "0 2px 8px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95)",
                  }}
                >
                  {milestone.title}
                </h3>

                {/* Description */}
                <p
                  className="font-sans text-sm leading-relaxed mb-6 font-normal !text-[#FFFFFF]"
                  style={{
                    color: "#FFFFFF",
                    textShadow: "0 1px 6px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95)",
                  }}
                >
                  {milestone.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 pt-4 border-t border-white/25 bg-transparent">
                  {milestone.highlights.map((hl, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-center gap-2 text-xs font-medium !text-[#FFFFFF] bg-transparent"
                      style={{
                        color: "#FFFFFF",
                        textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                      }}
                    >
                      <CheckCircle2 size={13} className="text-white shrink-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Mobile Layout (< md): Clean Responsive Timeline with Large White Counters ── */}
        <div className="md:hidden space-y-12 bg-transparent">
          {HORIZONTAL_MILESTONES.map((milestone, idx) => (
            <div
              key={`mob-${milestone.yearNumber}`}
              className="relative pl-7 border-l-2 border-white/40 bg-transparent"
              style={{
                filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.8))",
              }}
            >
              {/* Circular Node */}
              <div
                className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#FFFFFF] border-2 border-white"
                style={{
                  boxShadow: "0 0 10px rgba(255, 255, 255, 0.9), 0 1px 4px rgba(0, 0, 0, 0.9)",
                }}
              />

              {/* Large Animated Year Counter */}
              <div
                className="font-display text-5xl font-extrabold !text-[#FFFFFF] tracking-tight leading-none mb-3 bg-transparent"
                style={{
                  color: "#FFFFFF",
                  textShadow: "0 3px 14px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.95)",
                }}
              >
                <AnimatedYearCounter
                  targetYear={milestone.yearNumber}
                  duration={1.8 + idx * 0.2}
                  delay={0.1 + idx * 0.15}
                  shouldAnimate={isInView}
                  reducedMotion={!!shouldReduceMotion}
                />
              </div>

              {/* Label & Phase */}
              <div className="flex items-center justify-between gap-2 mb-2 bg-transparent">
                <span
                  className="font-mono text-[11px] font-bold uppercase tracking-wider !text-[#FFFFFF]"
                  style={{
                    color: "#FFFFFF",
                    textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                  }}
                >
                  {milestone.badge}
                </span>
                <span
                  className="font-mono text-[10px] font-semibold !text-[#FFFFFF]/90"
                  style={{
                    color: "rgba(255, 255, 255, 0.9)",
                    textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                  }}
                >
                  Phase 0{idx + 1}
                </span>
              </div>

              {/* Title */}
              <h3
                className="font-display text-lg font-bold tracking-tight mb-2 !text-[#FFFFFF] bg-transparent"
                style={{
                  color: "#FFFFFF",
                  textShadow: "0 2px 8px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95)",
                }}
              >
                {milestone.title}
              </h3>

              {/* Description */}
              <p
                className="font-sans text-xs sm:text-sm leading-relaxed mb-4 !text-[#FFFFFF] bg-transparent"
                style={{
                  color: "#FFFFFF",
                  textShadow: "0 1px 6px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95)",
                }}
              >
                {milestone.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1.5 pt-3 border-t border-white/25 bg-transparent">
                {milestone.highlights.map((hl, hIdx) => (
                  <div
                    key={hIdx}
                    className="flex items-center gap-2 text-xs !text-[#FFFFFF] bg-transparent"
                    style={{
                      color: "#FFFFFF",
                      textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                    }}
                  >
                    <CheckCircle2 size={12} className="text-white shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
