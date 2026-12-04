"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Lightbulb,
  Target,
  Rocket,
  Trophy,
} from "lucide-react";
import {
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
  CALDIM_EASE,
  CALDIM_VIEWPORT,
} from "@/components/animations/Animations";

interface ProcessStage {
  step: string;
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  glowColor: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    id: "discover-strategize",
    title: "Discover & Strategize",
    description:
      "We immerse ourselves in understanding your business nuances, aspirations, and target audience to formulate a strategic project roadmap.",
    icon: Lightbulb,
    color: "#FC9202",
    glowColor: "rgba(252, 146, 2, 0.20)",
  },
  {
    step: "02",
    id: "wireframe-design",
    title: "Wireframe & Design",
    description:
      "Our designers produce sleek, intuitive mockups that reflect your brand's vision, ensuring they meet your feedback at every stage.",
    icon: Target,
    color: "#A94EB7",
    glowColor: "rgba(169, 78, 183, 0.20)",
  },
  {
    step: "03",
    id: "develop-test",
    title: "Develop & Test",
    description:
      "We turn designs into reality with robust coding practices, conducting thorough testing for quality across all devices.",
    icon: Rocket,
    color: "#0BA26D",
    glowColor: "rgba(11, 162, 109, 0.20)",
  },
  {
    step: "04",
    id: "launch-grow",
    title: "Launch & Grow",
    description:
      "After a successful launch, we provide continuous support and insights to help your business thrive in the digital world.",
    icon: Trophy,
    color: "#F59E0B",
    glowColor: "rgba(245, 158, 11, 0.20)",
  },
];

export const WorkingFlowProcess: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  
  // Default to null so that when user removes from that area, all cards are plain white canvas (matching reference)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  // Active item is hovered (desktop), focused (keyboard), or selected (touch/click)
  const activeIdx =
    focusedIdx !== null
      ? focusedIdx
      : hoveredIdx !== null
      ? hoveredIdx
      : selectedIdx;

  // When clicking or tapping outside the workflow cards grid, reset back to plain white
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent | TouchEvent) => {
      const container = document.getElementById("process-workflow-grid");
      if (container && !container.contains(e.target as Node)) {
        setSelectedIdx(null);
        setHoveredIdx(null);
      }
    };
    document.addEventListener("pointerdown", handleGlobalClick);
    return () => {
      document.removeEventListener("pointerdown", handleGlobalClick);
    };
  }, []);

  return (
    <section
      id="process-workflow"
      aria-labelledby="workflow-heading"
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] text-[#27313A] overflow-hidden"
      onMouseLeave={() => {
        setHoveredIdx(null);
        setSelectedIdx(null);
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        
        {/* ── Compact Editorial Header (Reduced Content) ── */}
        <div className="max-w-2xl mb-10 sm:mb-12 text-left">
          <SectionEyebrow className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-[11.5px] font-mono text-[#56616D] font-semibold uppercase tracking-[0.16em] mb-3 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            DEVELOPMENT PROCESS
          </SectionEyebrow>

          <MaskedHeading
            as="h2"
            id="workflow-heading"
            className="font-display text-[clamp(1.9rem,3vw,2.8rem)] font-extrabold text-[#27313A] tracking-tight leading-[1.12] mb-2.5"
          >
            How We Work
          </MaskedHeading>

          <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
            A proven four-stage engineering methodology turning strategic ideas into high-performing digital systems.
          </StaggerText>
        </div>

        {/* ── 4-Stage Process Cards Grid (Exact Visual Reference: Plain White Canvas with Shadow Highlight Card on Touch/Hover) ── */}
        <div
          id="process-workflow-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 items-stretch"
          onMouseLeave={() => {
            setHoveredIdx(null);
            setSelectedIdx(null);
          }}
        >
          {PROCESS_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeIdx === idx;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={CALDIM_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: CALDIM_EASE }}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                aria-label={`Stage ${stage.step}: ${stage.title}`}
                onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setFocusedIdx(idx)}
                onBlur={() => setFocusedIdx(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIdx((prev) => (prev === idx ? null : idx));
                  }
                }}
                className={`cursor-pointer rounded-3xl p-7 sm:p-8 flex flex-col justify-start transition-[box-shadow,border-color,background-color] duration-250 border select-none focus:outline-none ${
                  isActive
                    ? "bg-white border-slate-200/80 shadow-[0_12px_36px_rgba(0,0,0,0.08),0_2px_10px_rgba(0,0,0,0.03)]"
                    : "bg-transparent border-transparent shadow-none"
                }`}
              >
                {/* Stage Circular Icon Badge & Step Number */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center shrink-0 border transition-all duration-200 ${
                      isActive 
                        ? "bg-white border-slate-200/90 shadow-2xs" 
                        : "bg-white border-slate-200/60"
                    }`}
                  >
                    <Icon
                      size={22}
                      style={{ color: stage.color }}
                      className="stroke-[2.2]"
                    />
                  </div>

                  <span className="font-mono text-xs font-bold text-[#56616D] px-2.5 py-0.5 rounded-md bg-white border border-[#D9E2EE]">
                    {stage.step}
                  </span>
                </div>

                {/* Stage Title */}
                <h3 className="font-display text-[18px] sm:text-[19.5px] font-bold text-[#27313A] mb-3 leading-snug">
                  {stage.title}
                </h3>

                {/* Stage Description */}
                <p className="font-sans text-[13px] sm:text-[13.5px] text-[#56616D] leading-[1.65]">
                  {stage.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WorkingFlowProcess;
