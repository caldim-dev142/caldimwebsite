"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cog,
  ShieldCheck,
  Zap,
  BarChart3,
  Clock,
} from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";

interface Differentiator {
  category: string;
  icon: React.ElementType;
  title: string;
  description: string;
  colSpanDesktop: string;
  colSpanTablet: string;
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    category: "Architecture",
    icon: Cog,
    title: "Engineering-First Approach",
    description:
      "Every solution is designed with architectural discipline — scalable, maintainable, and built for mission-critical reliability.",
    colSpanDesktop: "lg:col-span-2",
    colSpanTablet: "md:col-span-3",
  },
  {
    category: "Security & QA",
    icon: ShieldCheck,
    title: "Embedded Security & QA",
    description:
      "Security is engineered into development from day zero, backed by automated unit, integration, and security scans on every release.",
    colSpanDesktop: "lg:col-span-2",
    colSpanTablet: "md:col-span-3",
  },
  {
    category: "Agile Delivery",
    icon: Zap,
    title: "Agile, Transparent Delivery",
    description:
      "Iterative two-week sprints with transparent burndown reporting, regular builds, and continuous client alignment.",
    colSpanDesktop: "lg:col-span-2",
    colSpanTablet: "md:col-span-3",
  },
  {
    category: "Industrial Domain",
    icon: BarChart3,
    title: "Industrial Domain Expertise",
    description:
      "Deep operational fluency across manufacturing plants, structural steel estimation, automotive supply chains, and ERP workflows.",
    colSpanDesktop: "lg:col-span-3",
    colSpanTablet: "md:col-span-3",
  },
  {
    category: "SLA Partnership",
    icon: Clock,
    title: "SLA-Backed Long-term Partnership",
    description:
      "We build, maintain, and continuously optimize your systems under transparent service level agreements with rapid response targets.",
    colSpanDesktop: "lg:col-span-3",
    colSpanTablet: "md:col-span-6",
  },
];

export const WhyCALDIM: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-caldim"
      aria-labelledby="why-heading"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-16 sm:py-20 lg:py-24 relative overflow-hidden select-none"
    >
      {/* ── Soft Ambient Enterprise Background Glows ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      >
        <div
          className="absolute top-1/3 -right-20 w-[460px] h-[460px] rounded-full opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(37, 99, 235, 0.03) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[420px] h-[420px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, rgba(99, 102, 241, 0.02) 50%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* ── Section Header ── */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0] mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-display text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#2563EB] mb-3">
                <span
                  aria-hidden="true"
                  className="w-4 h-0.5 bg-[#2563EB] shrink-0"
                />
                <span>Value Proposition</span>
              </div>
              <h2
                id="why-heading"
                className="font-display text-[clamp(1.85rem,3.2vw+0.5rem,3rem)] font-[440] text-[#102A43] tracking-[-0.01em] leading-[1.18]"
              >
                Why Enterprises Partner With{" "}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
                  CALDIM
                </span>
              </h2>
            </div>

            <p className="font-body text-[clamp(1rem,1.2vw+0.3rem,1.15rem)] font-normal text-[#475569] max-w-md leading-[1.4] tracking-[-0.01em]">
              We bridge industrial discipline with modern cloud technology,
              delivering systems engineered for operational reliability and long-term partnership.
            </p>
          </div>
        </FadeUp>

        {/* ── 5 Differentiators Grid (6-column balanced matrix on desktop) ── */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-6 gap-6">
          {DIFFERENTIATORS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.35,
                        delay: index * 0.05,
                        ease: CALDIM_EASE,
                      }
                }
                className={`group bg-[#FFFFFF] border border-[#CBD5E1] rounded-2xl p-6 sm:p-7 shadow-[0_2px_12px_rgba(16,42,67,0.03)] hover:border-[#2563EB] hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between ${item.colSpanTablet} ${item.colSpanDesktop}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]/60 flex items-center justify-center text-[#2563EB] group-hover:bg-gradient-to-br group-hover:from-[#2563EB] group-hover:to-[#6366F1] group-hover:text-white transition-all duration-200 shadow-xs">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE]/60 px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-[#102A43] tracking-tight mb-2 group-hover:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyCALDIM;
