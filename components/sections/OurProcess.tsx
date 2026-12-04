"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Layers,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

interface ProcessStage {
  step: string;
  name: string;
  badge: string;
  icon: React.ElementType;
  description: string;
  deliverables: string[];
}

// Exactly 7 approved stages for delivery lifecycle
const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    name: "Discovery",
    badge: "Stage 01",
    icon: Search,
    description: "Requirements gathering, stakeholder interviews, and technical scoping.",
    deliverables: ["Scope Definition", "Architecture Audit"],
  },
  {
    step: "02",
    name: "Planning",
    badge: "Stage 02",
    icon: Layers,
    description: "System architecture, database schemas, and milestone roadmap creation.",
    deliverables: ["System Design", "API Contracts"],
  },
  {
    step: "03",
    name: "UI/UX Design",
    badge: "Stage 03",
    icon: Palette,
    description: "Wireframes, user flows, interactive prototypes, and design systems.",
    deliverables: ["Figma Prototypes", "Design System"],
  },
  {
    step: "04",
    name: "Development",
    badge: "Stage 04",
    icon: Code2,
    description: "Agile 2-week sprints with automated CI/CD and continuous integration.",
    deliverables: ["Sprint Builds", "Code Reviews"],
  },
  {
    step: "05",
    name: "QA & Testing",
    badge: "Stage 05",
    icon: ShieldCheck,
    description: "Automated regression testing, performance profiling, and security scans.",
    deliverables: ["Automated Tests", "Security Scans"],
  },
  {
    step: "06",
    name: "Deployment",
    badge: "Stage 06",
    icon: Rocket,
    description: "Staged zero-downtime cutover, telemetry alerting, and production go-live.",
    deliverables: ["Staged Cutover", "Telemetry Alerting"],
  },
  {
    step: "07",
    name: "Ongoing Support",
    badge: "Stage 07",
    icon: Clock,
    description: "Post-launch monitoring, feature iterations, and SLA-backed maintenance.",
    deliverables: ["SLA Maintenance", "Feature Sprints"],
  },
];

export interface OurProcessProps {
  variant?: "light" | "dark";
}

export const OurProcess: React.FC<OurProcessProps> = ({ variant = "dark" }) => {
  const shouldReduceMotion = useReducedMotion();
  const isDark = variant === "dark";
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className={`${
        isDark ? "bg-[#27313A] text-white" : "bg-[#F8F7F3] text-[#27313A]"
      } min-h-[100vh] min-h-[100svh] flex flex-col justify-center py-12 sm:py-16 lg:py-20 relative select-none`}
    >
      {/* Soft Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-40"
      >
        <div
          className="absolute top-1/4 -right-20 w-[460px] h-[460px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(179, 154, 117, 0.20) 0%, rgba(32, 39, 45, 0.08) 50%, transparent 70%)"
              : "radial-gradient(circle, rgba(179, 154, 117, 0.10) 0%, rgba(39, 49, 58, 0.03) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[420px] h-[420px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(179, 154, 117, 0.15) 0%, rgba(32, 39, 45, 0.05) 50%, transparent 70%)"
              : "radial-gradient(circle, rgba(179, 154, 117, 0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* Section Header with Kinetic Typography */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b ${
            isDark ? "border-white/10" : "border-[#D5D7D7]"
          } mb-7 sm:mb-8`}
        >
          <div>
            <KineticEyebrow
              delay={0.02}
              className={`inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider ${
                isDark ? "text-[#D0B995]" : "text-[#B39A75]"
              } mb-2.5`}
            >
              <span
                aria-hidden="true"
                className={`w-4 h-0.5 ${isDark ? "bg-[#B39A75]" : "bg-[#B39A75]"} shrink-0`}
              />
              <span>04 • DELIVERY LIFECYCLE &amp; RIGOR</span>
            </KineticEyebrow>

            <KineticHeading
              as="h2"
              id="process-heading"
              className={`font-display text-[clamp(2rem,3.2vw,3.25rem)] font-bold ${
                isDark ? "text-white" : "text-[#27313A]"
              } tracking-tight leading-[1.18]`}
              lines={[
                "7-Stage Engineering",
                <span key="op-l2">
                  <span className={`bg-gradient-to-r ${
                    isDark ? "from-white to-[#D0B995]" : "from-[#27313A] to-[#B39A75]"
                  } bg-clip-text text-transparent`}>
                    Delivery Process
                  </span>
                </span>,
              ]}
              baseDelay={0.06}
              staggerDelay={0.09}
            />
          </div>

          <KineticBody
            delay={0.20}
            className={`font-body text-[clamp(1rem,0.3vw+0.925rem,1.125rem)] font-normal ${
              isDark ? "text-[#D5D7D7]" : "text-[#46515A]"
            } max-w-md leading-[1.5] tracking-normal`}
          >
            A transparent, seven-stage methodology engineered for deterministic execution,
            zero technical debt, and continuous enterprise reliability.
          </KineticBody>
        </div>

        {/* 7-Stage Panoramic Grid (Desktop 7 columns, Tablet 4 cols, Mobile 2 cols) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-3.5 mb-8">
          {PROCESS_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isHighlighted = activeStep === idx;
            return (
              <motion.div
                key={stage.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.3,
                        delay: idx * 0.04,
                        ease: CALDIM_EASE,
                      }
                }
                onClick={() => setActiveStep(idx)}
                className={`rounded-2xl p-3.5 sm:p-4 border transition-all duration-150 flex flex-col justify-between cursor-pointer group ${
                  isDark
                    ? isHighlighted
                      ? "bg-[#20272D] border-[#B39A75] shadow-[0_4px_20px_rgba(179,154,117,0.25)]"
                      : "bg-[#20272D]/75 border-white/10 hover:border-[#B39A75]/50 hover:bg-[#20272D]"
                    : isHighlighted
                    ? "bg-white border-[#27313A] shadow-xs"
                    : "bg-white border-[#D5D7D7] hover:border-[#B39A75]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isDark
                          ? "bg-[#27313A] border border-white/15 text-[#B39A75]"
                          : "bg-[#F8F7F3] border border-[#D5D7D7] text-[#B39A75]"
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isDark ? "text-[#B39A75]" : "text-[#B39A75]"
                      }`}
                    >
                      {stage.step}
                    </span>
                  </div>

                  <span
                    className={`block font-mono text-[9px] font-bold uppercase tracking-wider mb-1 ${
                      isDark ? "text-[#D5D7D7]/70" : "text-[#46515A]"
                    }`}
                  >
                    {stage.badge}
                  </span>
                  <h3
                    className={`font-display text-[13.5px] font-bold mb-1.5 leading-snug ${
                      isDark ? "text-white" : "text-[#27313A]"
                    }`}
                  >
                    {stage.name}
                  </h3>
                  <p
                    className={`font-sans text-[11px] leading-relaxed mb-3 ${
                      isDark ? "text-[#D5D7D7]/75" : "text-[#46515A]"
                    }`}
                  >
                    {stage.description}
                  </p>
                </div>

                {/* Key Deliverables */}
                <div className={`pt-2 border-t ${isDark ? "border-white/10" : "border-[#D5D7D7]/40"} space-y-1`}>
                  {stage.deliverables.map((del) => (
                    <div
                      key={del}
                      className={`flex items-center gap-1 text-[10px] font-mono ${
                        isDark ? "text-[#D5D7D7]/80" : "text-[#46515A]"
                      }`}
                    >
                      <CheckCircle2
                        size={10}
                        className="text-[#B39A75] shrink-0"
                      />
                      <span className="truncate">{del}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Bottom Milestone Assurance Row */}
        <div
          className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isDark
              ? "bg-[#20272D] border-white/10 text-[#D5D7D7]"
              : "bg-white border-[#D5D7D7] text-[#46515A]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-[#B39A75]" />
              <span>Sprint-by-Sprint Burndown Demos</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-[#B39A75]" />
              <span>Automated Regression Gates</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-[#B39A75]" />
              <span>SLA Production Support</span>
            </span>
          </div>

          <CircularRevealButton
            href="/contact"
            id="process-scope-btn"
            variant="primary"
            icon="arrow"
            size="sm"
            className="bg-[#B39A75] hover:bg-[#D0B995] text-[#27313A] font-semibold border-none"
            aria-label="Scope Your Engineering Project"
          >
            START PROJECT SCOPING
          </CircularRevealButton>
        </div>
      </div>
    </section>
  );
};

export default OurProcess;
