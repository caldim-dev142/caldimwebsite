"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Shield,
  Lightbulb,
  Cog,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { CALDIM_EASE, FadeUp } from "@/components/animations/Animations";

export const WhyCaldim: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const differentiators = [
    {
      icon: Target,
      title: "Engineering-Led Precision",
      tag: "ARCHITECTURAL RIGOR",
      desc: "Our machine shop background taught us that minor physical deviations ruin assemblies. In software, we apply identical rigor: strict TypeScript typing, sub-millisecond database indexing, and verified schemas.",
    },
    {
      icon: Shield,
      title: "Deterministic & Concurrency-Safe",
      tag: "ZERO-DRIFT SYSTEMS",
      desc: "Industrial plants cannot afford server crashes or race-condition inventory errors during peak operations. We engineer distributed failover pipelines with continuous 99.99% availability targets.",
    },
    {
      icon: Lightbulb,
      title: "Pragmatic AI, Not Buzzwords",
      tag: "REAL OPERATIONAL ROI",
      desc: "We don't chase AI hype—we deploy applied machine learning where it drives measurable ROI: extracting CAD drawings via OCR, predicting maintenance intervals, and automating RFQ bid comparisons.",
    },
    {
      icon: Users,
      title: "Direct Senior Engineering Ownership",
      tag: "NO OUTSOURCING",
      desc: "You collaborate directly with senior software architects and mechanical engineers. We challenge flawed assumptions, suggest cost-saving alternatives, and stand behind our systems post-deployment.",
    },
  ];

  return (
    <section
      id="why-caldim"
      aria-labelledby="why-caldim-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-b border-[#E2EAF4] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-14 sm:mb-18 text-left">
          <FadeUp>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold uppercase tracking-[0.14em] mb-4 bg-[#F3F7FC] border border-[#E2EAF4] text-[#76675F] shadow-xs">
              <Sparkles size={13} className="text-[#76675F]" />
              <span>06 • WHY CALDIM</span>
            </div>
            <h2
              id="why-caldim-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#29272B] tracking-tight leading-tight mb-3"
            >
              What Makes Our Approach Different.
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#625D63] font-normal">
              Most software agencies have never set foot on a factory floor. We built our reputation on one.
            </p>
          </FadeUp>
        </div>

        {/* Asymmetric Composition: Large Anchor Card Left + 4-Box Matrix Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Anchor Feature Card (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: CALDIM_EASE }}
            className="lg:col-span-5 bg-gradient-to-br from-[#F8FAFC] to-[#EEF4FB] rounded-3xl p-8 sm:p-10 border border-[#CBD5E1] shadow-[0_8px_30px_-6px_rgba(0,0,0,0.06)] flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#29272B] text-white flex items-center justify-center mb-6 shadow-md">
                <Cog size={24} />
              </div>

              <div className="font-mono text-xs font-bold text-[#76675F] uppercase tracking-wider mb-2">
                FOUNDATIONAL PHILOSOPHY
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#29272B] tracking-tight mb-4">
                The Physical &amp; Digital Bridge
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#625D63] leading-relaxed mb-6 font-normal">
                Generic corporate software is built on abstract assumptions. Industrial operations are
                bound by real-world physics, statutory deadlines, machine cycle times, and scrap
                tolerances.
              </p>

              <div className="space-y-3 pt-6 border-t border-[#CBD5E1]">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#29272B]">
                  <CheckCircle2 size={16} className="text-[#29272B]" />
                  <span>Physical-to-Cloud Architectural Fluency</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#29272B]">
                  <CheckCircle2 size={16} className="text-[#29272B]" />
                  <span>Zero-Drift Statutory Compliance Ledgers</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#29272B]">
                  <CheckCircle2 size={16} className="text-[#29272B]" />
                  <span>Sub-Millisecond Concurrency Safety</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#CBD5E1] mt-8 flex items-center justify-between">
              <div>
                <div className="font-display text-3xl font-extrabold text-[#29272B]">100%</div>
                <div className="font-mono text-[10px] text-[#76675F] uppercase">
                  Verified Type-Safe Codebases
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl font-extrabold text-[#29272B]">99.99%</div>
                <div className="font-mono text-[10px] text-[#76675F] uppercase">
                  High-Availability Target
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 4-Box Matrix (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {differentiators.map((diff, idx) => {
              const Icon = diff.icon;
              return (
                <motion.div
                  key={diff.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : idx * 0.08,
                    ease: CALDIM_EASE,
                  }}
                  className="group bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-[#E2EAF4] hover:border-[#CBD5E1] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#F3F7FC] border border-[#E2EAF4] text-[#29272B] flex items-center justify-center shrink-0 group-hover:bg-[#29272B] group-hover:text-white transition-colors">
                        <Icon size={18} />
                      </div>
                      <span className="font-mono text-[9px] font-bold text-[#76675F] px-2 py-0.5 rounded-full bg-[#F3F7FC] border border-[#E2EAF4]">
                        {diff.tag}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-bold text-[#29272B] tracking-tight mb-2">
                      {diff.title}
                    </h4>

                    <p className="font-sans text-xs sm:text-sm text-[#625D63] leading-relaxed font-normal">
                      {diff.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
