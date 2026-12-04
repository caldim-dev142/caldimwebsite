"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { CALDIM_EASE, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface ApproachStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    subtitle: "Operational Audit & Constraint Mapping",
    description:
      "We begin on the factory floor or active job site. We shadow operators, map legacy workflow bottlenecks, evaluate manual handoffs, and document physical tolerances before writing a line of code.",
    deliverables: [
      "Process flow bottleneck mapping",
      "Legacy data source inventory",
      "Operational constraint blueprint",
    ],
  },
  {
    number: "02",
    title: "Engineer",
    subtitle: "Architectural Rigor & Data Modeling",
    description:
      "Applying precision engineering principles to digital architecture: strict relational schemas, concurrency-safe locking mechanisms, distributed state machines, and modular API contracts.",
    deliverables: [
      "Strict relational schema definitions",
      "Concurrency-safe state machines",
      "API & micro-service contract specs",
    ],
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Deterministic Code & Applied AI",
    description:
      "Developing production code with strict TypeScript typing, sub-millisecond query optimization, and localized AI models trained on internal enterprise SOPs and engineering drawings.",
    deliverables: [
      "100% type-safe frontend & backend code",
      "Applied computer vision & OCR models",
      "Real-time WebSocket telemetry channels",
    ],
  },
  {
    number: "04",
    title: "Validate",
    subtitle: "Edge Simulation & Stress Testing",
    description:
      "Rigorous pre-deployment verification: automated end-to-end regression suites, high-concurrency load simulations, edge telemetry packet-loss testing, and user acceptance walkthroughs.",
    deliverables: [
      "High-throughput concurrency stress tests",
      "Simulated intermittent edge network tests",
      "Zero-downtime staging deployment audit",
    ],
  },
  {
    number: "05",
    title: "Evolve",
    subtitle: "Continuous APM & Telemetry Optimization",
    description:
      "Post-launch telemetry monitoring: real-time application performance metrics, proactive dependency and security patching, and ongoing feature iterations based on real operator telemetry.",
    deliverables: [
      "Real-time APM telemetry monitoring",
      "Continuous CI/CD deployment pipelines",
      "Dedicated senior engineering support",
    ],
  },
];

export const OurApproach: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-approach"
      aria-labelledby="our-approach-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-24 sm:py-28 lg:py-36 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Header with Oversized Number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#DCEAFF] tracking-tighter leading-none select-none block mb-2">
              04
            </span>
            <SectionEyebrow className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#56616D] mb-3">
              OUR APPROACH • METHODOLOGY
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="our-approach-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              How We Turn Challenges into Solutions.
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4">
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal">
              A five-stage sequential engineering methodology designed to deliver deterministic,
              zero-drift enterprise systems.
            </StaggerText>
          </div>
        </div>

        {/* Clean Editorial Numbered Sequence with Thin Dividers */}
        <div className="border-t border-[#D9E2EE]">
          {APPROACH_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: CALDIM_EASE,
              }}
              className="group py-8 sm:py-10 border-b border-[#D9E2EE] hover:bg-[#F8FAFC]/50 transition-colors px-2 sm:px-4"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
                {/* Large Sequence Number (2 cols) */}
                <div className="lg:col-span-2">
                  <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#56616D] group-hover:text-[#27313A] transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Stage Title and Subtitle (4 cols) */}
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold text-[#27313A] tracking-tight mb-1 group-hover:text-[#17191C] transition-colors">
                    {step.title}
                  </h3>
                  <div className="font-mono text-xs font-semibold text-[#56616D] uppercase tracking-wider">
                    {step.subtitle}
                  </div>
                </div>

                {/* Concise Description (4 cols) */}
                <div className="lg:col-span-4">
                  <p className="font-sans text-sm sm:text-[15px] text-[#56616D] leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables Tags (2 cols) */}
                <div className="lg:col-span-2 space-y-1">
                  {step.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="text-[11px] font-mono text-[#56616D] flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#2563EB]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
