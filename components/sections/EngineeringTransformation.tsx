"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Cog,
  Layers,
  Cpu,
  MapPin,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const CALDIM_EASE = [0.16, 1, 0.3, 1] as const;

interface ApproachPillar {
  code: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
}

const APPROACH_PILLARS: ApproachPillar[] = [
  {
    code: "01",
    icon: Cog,
    title: "Engineering-Led Thinking",
    subtitle: "Deterministic Logic & Zero-Tolerance Specifications",
    description:
      "Rooted in precision manufacturing since 2016. We apply deterministic logic, strict type safety, and rigorous architectural blueprints before writing a single line of production code.",
  },
  {
    code: "02",
    icon: Layers,
    title: "Practical Digital Transformation",
    subtitle: "Eliminating Real Operational Bottlenecks",
    description:
      "Transforming messy operational realities into clean digital workflows. We replace paper travelers, spreadsheet chaos, and disconnected tools with purpose-built systems that deliver verified operational ROI.",
  },
  {
    code: "03",
    icon: ShieldCheck,
    title: "Reliable Enterprise Systems",
    subtitle: "High Concurrency & SLA-Backed Stability",
    description:
      "Architected for mission-critical industrial scale. Our cloud platforms deliver sub-second data synchronization, high-throughput microservices, automated regression gates, and strict compliance security.",
  },
  {
    code: "04",
    icon: Cpu,
    title: "Industrial & Process Fluency",
    subtitle: "Shop-Floor Pedigree to Cloud Architecture",
    description:
      "We speak the language of physical production. Our engineering heritage means we understand machining tolerances, sensor telemetry, multi-tier procurement, and field compliance from day one.",
  },
];

export interface EngineeringTransformationProps {
  className?: string;
}

export const EngineeringTransformation: React.FC<EngineeringTransformationProps> = ({
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="transformation-heading"
      className={`relative z-20 w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-center bg-[#FFFFFF] border-b border-[#D9E2EE] select-none text-[#17191C] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 ${className}`}
    >
      <div className="w-full max-w-[1780px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative z-10">
        
        {/* ── Top Header: Storytelling & Transition Narrative ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#D9E2EE]">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#17191C] bg-[#EDF4FF] border border-[#D9E2EE] px-3.5 py-1 rounded-full uppercase">
                [ 01 • ENGINEERING TO DIGITAL TRANSFORMATION ]
              </span>
              <span className="hidden sm:inline-block h-px bg-[#D9E2EE] w-8" />
              <span className="font-mono text-[11px] font-bold text-[#27313A] bg-[#DCEAFF] px-2.5 py-0.5 rounded-md">
                EST. 2016 • SOFTWARE DIVISION 2025
              </span>
            </div>

            <h2
              id="transformation-heading"
              className="font-display text-[clamp(2.1rem,3.4vw,3.5rem)] font-bold text-[#17191C] tracking-tight leading-[1.14]"
            >
              From Machine Precision to{" "}
              <span className="text-[#27313A] block sm:inline">
                Enterprise Software
              </span>
            </h2>
          </div>

          <p className="font-body text-sm sm:text-[15px] text-[#56616D] max-w-xl leading-relaxed font-normal">
            Founded in 2016 as a precision engineering company delivering tooling and industrial machinery,
            CALDIM expanded in 2025 with its dedicated Software Division (CALDIM-DAS).
            We bridge physical engineering discipline with high-concurrency enterprise software, applied AI workflows,
            and reliable cloud architectures.
          </p>
        </div>

        {/* ── Our Approach: 4 Structured Enterprise Pillars ── */}
        <div className="mb-12">
          <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#D9E2EE]">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-[#17191C]" />
              <span className="font-display text-sm font-bold uppercase tracking-wider text-[#17191C]">
                Our Engineering Approach
              </span>
            </div>
            <span className="font-mono text-xs text-[#56616D] font-semibold">
              [ 4 Core Disciplines ]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: CALDIM_EASE,
                  }}
                  className="bg-[#EDF4FF]/50 border border-[#D9E2EE] rounded-2xl p-6 shadow-xs hover:bg-[#EDF4FF] hover:border-[#17191C]/30 hover:shadow-[0_8px_24px_rgba(23,25,28,0.06)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Icon & Code Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#D9E2EE] text-[#17191C] group-hover:bg-[#17191C] group-hover:text-white group-hover:border-[#17191C] transition-colors flex items-center justify-center shrink-0">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#17191C] bg-white border border-[#D9E2EE] px-2 py-0.5 rounded-md">
                        {pillar.code}
                      </span>
                    </div>

                    {/* Pillar Title & Subtitle */}
                    <h3 className="font-display text-base sm:text-[17px] font-bold text-[#17191C] tracking-tight mb-1">
                      {pillar.title}
                    </h3>
                    <div className="font-mono text-[10.5px] font-semibold text-[#56616D] uppercase tracking-wider mb-3">
                      {pillar.subtitle}
                    </div>

                    {/* Description */}
                    <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Micro indicator */}
                  <div className="mt-5 pt-3.5 border-t border-[#D9E2EE] flex items-center gap-1.5 text-[11px] font-mono text-[#17191C]">
                    <CheckCircle2 size={12} className="shrink-0" />
                    <span>Verified Production Standard</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Bottom Corporate Verification Bar ── */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#EDF4FF] border border-[#D9E2EE] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#56616D] shadow-xs">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#17191C]" />
              <span><strong className="text-[#17191C]">D-U-N-S®:</strong> 86-039-9952</span>
            </span>
            <span className="hidden sm:inline text-[#D9E2EE]">•</span>
            <span>
              <strong className="text-[#17191C]">GSTIN:</strong> 33AAGCC4916J1ZP
            </span>
            <span className="hidden sm:inline text-[#D9E2EE]">•</span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-[#17191C]" />
              <span><strong className="text-[#17191C]">Hubs:</strong> Chennai HQ &amp; Hosur Engineering Center</span>
            </span>
          </div>

          <Link
            href="/about"
            id="transformation-learn-more"
            className="inline-flex items-center gap-1 text-[#17191C] hover:text-[#27313A] font-semibold transition-colors ml-auto sm:ml-0"
          >
            <span>Explore Company Heritage</span>
            <ArrowRight size={12} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default EngineeringTransformation;
