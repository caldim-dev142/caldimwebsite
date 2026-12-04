"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Layers, Workflow, Cpu } from "lucide-react";
import { CALDIM_EASE, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

const CORE_CAPABILITY_GROUPS = [
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Custom web applications, mobile software, and structured API architectures designed for long-term maintainability and business reliability.",
    icon: Code2,
  },
  {
    id: "enterprise-applications",
    title: "Enterprise Applications",
    description:
      "Integrated business software connecting workforce administration, procurement, inventory tracking, and multi-entity operational reporting.",
    icon: Layers,
  },
  {
    id: "intelligent-automation",
    title: "Intelligent Automation",
    description:
      "Rule-based workflow orchestration, automated approval routing, and cross-system data synchronization that reduce manual bottlenecks.",
    icon: Workflow,
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Practical machine learning, computer vision, and intelligent document extraction integrated directly into day-to-day operational software.",
    icon: Cpu,
  },
];

export const TechnologyPoweringIndustries: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="technology-powering-industries"
      aria-labelledby="tech-powering-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── Section Introduction (Left-Aligned Global Enterprise Standard) ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-[#D9E2EE]">
          <div className="max-w-2xl text-left">
            <SectionEyebrow className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D] block mb-2.5">
              CORE IT CAPABILITIES
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="tech-powering-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Technology Powering Industries.
            </MaskedHeading>
          </div>

          <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg font-normal">
            Four core IT engineering disciplines applied consistently across business sectors to connect teams, automate processes, and support reliable operations.
          </StaggerText>
        </div>

        {/* ── Four Balanced Horizontal Columns with Hairline Dividers ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-y-0 lg:divide-x divide-[#D9E2EE] border-b border-[#D9E2EE]">
          {CORE_CAPABILITY_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: CALDIM_EASE,
                }}
                className="py-8 sm:py-10 sm:px-6 first:sm:pl-0 last:lg:pr-0 lg:px-8 flex flex-col items-start text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] text-[#27313A] flex items-center justify-center mb-5 shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#27313A] tracking-tight mb-2.5">
                  {group.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed font-normal">
                  {group.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default TechnologyPoweringIndustries;
