"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CALDIM_EASE, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export const CapabilitiesShowcase: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-24 sm:py-28 lg:py-36 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Header with Oversized Number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#DCEAFF] tracking-tighter leading-none select-none block mb-2">
              03
            </span>
            <SectionEyebrow className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#56616D] mb-3">
              OUR EXPERTISE • CORE CAPABILITIES
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="expertise-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Engineering &amp; Technology Architecture.
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4">
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal">
              Structured into asymmetric engineering disciplines built for high concurrency, deterministic
              logic, and physical machine interoperability.
            </StaggerText>
          </div>
        </div>

        {/* Asymmetrical Editorial Composition: Varied Block Sizes */}
        <div className="space-y-8">
          
          {/* Row 1: Large Anchor Block (7 cols) + Two Stacked Blocks (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Block 1: High-Concurrency Cloud Architecture (Large Anchor Block, 7 cols) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: CALDIM_EASE }}
              className="lg:col-span-7 bg-[#F8FAFC] rounded-3xl p-8 sm:p-10 border border-[#D9E2EE] flex flex-col justify-between group hover:border-[#CBD5E1] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[#56616D] uppercase">
                    PILLAR 01 • DISTRIBUTED CLOUD
                  </span>
                  <span className="font-mono text-xs font-bold text-[#27313A] px-3 py-1 rounded-full bg-white border border-[#D9E2EE]">
                    99.99% Availability Target
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#27313A] tracking-tight mb-3">
                  High-Concurrency Cloud Architecture
                </h3>

                <p className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed mb-6 font-normal">
                  Enterprise software platforms engineered with strict transactional safety, distributed
                  PostgreSQL schemas, and sub-millisecond database indexing to ensure zero race conditions
                  during peak business operations.
                </p>

                {/* Inline Visual Preview */}
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-white border border-[#D9E2EE]">
                  <Image
                    src="/images/our work/UI/Software Development.png"
                    alt="CALDIM Cloud Architecture"
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#D9E2EE]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#56616D]">
                  <CheckCircle2 size={13} className="text-[#56616D]" />
                  <span>Concurrency-safe transactional ledgers</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#56616D]">
                  <CheckCircle2 size={13} className="text-[#56616D]" />
                  <span>Sub-millisecond query indexing</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column (5 cols): Two Distinct Stacked Blocks */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              
              {/* Block 2: Industrial Digitalization & IoT Telemetry */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: CALDIM_EASE }}
                className="flex-1 bg-white rounded-3xl p-7 sm:p-8 border border-[#D9E2EE] hover:border-[#CBD5E1] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] font-bold text-[#56616D] uppercase">
                      PILLAR 02 • EDGE TELEMETRY
                    </span>
                    <span className="font-mono text-xs font-bold text-[#27313A] px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-[#D9E2EE]">
                      &lt;10ms Latency
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#27313A] tracking-tight mb-2">
                    Industrial Digitalization &amp; Telemetry
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed mb-4">
                    Reliable edge gateways, machine sensor telemetry, and low-latency CANBus data
                    ingestion designed to operate continuously under harsh factory-floor conditions.
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#D9E2EE]/60">
                  <div className="flex items-center gap-2 text-xs text-[#56616D]">
                    <CheckCircle2 size={13} className="text-[#56616D]" />
                    <span>Hardware PLC &amp; CANBus telemetry</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#56616D]">
                    <CheckCircle2 size={13} className="text-[#56616D]" />
                    <span>Real-time vibration anomaly alerts</span>
                  </div>
                </div>
              </motion.div>

              {/* Block 3: Applied AI & Computer Vision */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.2, ease: CALDIM_EASE }}
                className="flex-1 bg-white rounded-3xl p-7 sm:p-8 border border-[#D9E2EE] hover:border-[#CBD5E1] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] font-bold text-[#56616D] uppercase">
                      PILLAR 03 • MACHINE LEARNING
                    </span>
                    <span className="font-mono text-xs font-bold text-[#27313A] px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-[#D9E2EE]">
                      &gt;94% Accuracy
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#27313A] tracking-tight mb-2">
                    Applied AI &amp; Computer Vision
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed mb-4">
                    Pragmatic ML models that extract CAD and PDF engineering drawings via OCR, automate
                    multi-vendor RFQ bidding comparisons, and predict equipment maintenance.
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#D9E2EE]/60">
                  <div className="flex items-center gap-2 text-xs text-[#56616D]">
                    <CheckCircle2 size={13} className="text-[#56616D]" />
                    <span>Automated CAD blueprint OCR parsing</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#56616D]">
                    <CheckCircle2 size={13} className="text-[#56616D]" />
                    <span>Multi-variable RFQ vendor scoring</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Row 2: Full-Width Spanning Foundation Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: CALDIM_EASE }}
            className="w-full bg-[#F8FAFC] rounded-3xl p-8 sm:p-10 border border-[#D9E2EE] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold text-[#56616D] uppercase block mb-1.5">
                PILLAR 04 • COMPLIANCE AUTOMATION
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#27313A] tracking-tight mb-2">
                Workforce &amp; Statutory Compliance Automation
              </h3>
              <p className="font-sans text-sm text-[#56616D] leading-relaxed font-normal">
                Eliminating timesheet errors through biometric attendance sync, multi-tier shift
                scheduling, and automated statutory payroll engines with 100% calculation accuracy.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-4">
              <div className="text-right">
                <div className="font-display text-3xl font-extrabold text-[#27313A]">100%</div>
                <div className="font-mono text-[10px] text-[#56616D] uppercase">Statutory Audit Ready</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
