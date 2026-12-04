"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cog,
  Layers,
  Cpu,
  ShieldCheck,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

interface Differentiator {
  code: string;
  icon: React.ElementType;
  title: string;
  description: string;
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    code: "01",
    icon: Cog,
    title: "Engineering-First Discipline",
    description:
      "Rooted in precision engineering since 2016. We apply deterministic logic, zero-tolerance specifications, and architectural blueprints before code execution.",
  },
  {
    code: "02",
    icon: Layers,
    title: "Custom Enterprise Software",
    description:
      "Tailor-made web applications, mobile platforms, and high-concurrency cloud systems designed around actual business workflows rather than generic templates.",
  },
  {
    code: "03",
    icon: Cpu,
    title: "Applied AI & Automation",
    description:
      "Pragmatic software intelligence for automated document OCR, engineering drawing analysis, and predictive operational workflow pipelines.",
  },
  {
    code: "04",
    icon: ShieldCheck,
    title: "Embedded Security & Quality",
    description:
      "Security engineered from day zero with automated regression gates, unit and integration tests, strict access controls, and compliance audits.",
  },
  {
    code: "05",
    icon: Clock,
    title: "SLA-Backed Partnership",
    description:
      "Agile two-week delivery sprints, transparent progress reporting, production builds, and long-term enterprise maintenance agreements.",
  },
];

const CORE_VALUES = [
  "Precision Engineering",
  "Architectural Rigor",
  "Pragmatic AI",
  "Deterministic Stability",
  "Long-Term Partnership",
];

export const AboutWhyChooseUs: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about-why-us"
      aria-labelledby="about-why-heading"
      className="relative z-30 w-full py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] text-[#17191C] overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── Section Header ── */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-xs font-mono text-[#17191C] font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            ABOUT US &amp; WHY CHOOSE US
          </div>

          <h2
            id="about-why-heading"
            className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] font-extrabold text-[#17191C] tracking-tight leading-[1.14] mb-4"
          >
            Engineering Rigor Meets{" "}
            <span className="text-blue-600 block sm:inline">
              Digital Innovation
            </span>
          </h2>

          <p className="font-sans text-base sm:text-[17px] text-[#56616D] leading-relaxed font-normal">
            Founded in 2016 as a precision engineering company delivering industrial machinery and tooling,
            CALDIM expanded with its dedicated Software Division to bring architectural rigor, deterministic logic,
            and enterprise reliability into modern software, web platforms, and applied AI solutions.
          </p>
        </div>

        {/* ── Core Values Bar ── */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-12 pb-6 border-b border-[#E2E8F0]">
          <span className="font-mono text-xs font-semibold text-[#17191C] uppercase mr-2 tracking-wider">
            Core Principles:
          </span>
          {CORE_VALUES.map((val) => (
            <span
              key={val}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]"
            >
              <CheckCircle2 size={13} className="text-blue-600" />
              <span>{val}</span>
            </span>
          ))}
        </div>

        {/* ── 5 Differentiator Pillars Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {DIFFERENTIATORS.map((diff, idx) => {
            const Icon = diff.icon;
            return (
              <div
                key={diff.code}
                className={`rounded-2xl p-7 border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-blue-400/60 hover:shadow-[0_12px_30px_rgba(23,25,28,0.06)] transition-all duration-300 flex flex-col justify-between ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center text-blue-600 shadow-2xs">
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#64748B]">
                      {diff.code}
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] sm:text-[18px] font-bold text-[#17191C] mb-2 leading-snug">
                    {diff.title}
                  </h3>

                  <p className="font-sans text-[13.5px] text-[#56616D] leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Quick Direct CTA Card filling the 6th slot in 3x2 grid */}
          <div className="rounded-2xl p-7 border border-blue-200 bg-gradient-to-br from-blue-50 to-[#EDF4FF] flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold text-blue-700 tracking-wider uppercase mb-2 block">
                [ COLLABORATION ]
              </span>
              <h3 className="font-display text-[18px] font-bold text-[#17191C] mb-2">
                Have a Complex Technical Challenge?
              </h3>
              <p className="font-sans text-[13.5px] text-[#56616D] leading-relaxed mb-6">
                Consult with our senior technical architects to evaluate feasibility, architectural options, and project milestones.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#17191C] text-white font-sans text-xs sm:text-sm font-semibold hover:bg-blue-600 transition-colors shadow-sm"
            >
              <span>Speak With An Architect</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutWhyChooseUs;
