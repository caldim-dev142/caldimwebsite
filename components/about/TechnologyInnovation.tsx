"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Cpu, ShieldCheck } from "lucide-react";
import { CALDIM_EASE, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface TechSpec {
  category: string;
  headline: string;
  summary: string;
  technologies: string[];
  metrics: string;
}

export const TECH_SPECS: TechSpec[] = [
  {
    category: "DISTRIBUTED DATABASE & CLOUD",
    headline: "Relational Schemas & Concurrency Safety",
    summary:
      "Enterprise multi-tenant data platforms engineered with strict PostgreSQL schemas, row-level tenant security, and distributed connection pooling for zero race conditions.",
    technologies: [
      "Distributed PostgreSQL with RLS",
      "Sub-millisecond query indexing",
      "Automated offsite replication pipelines",
    ],
    metrics: "99.99% Availability",
  },
  {
    category: "APPLIED MACHINE LEARNING",
    headline: "Engineering OCR & Algorithmic Scoring",
    summary:
      "Localized machine learning models trained specifically to parse complex CAD blueprints, extract bill-of-materials from PDFs, and score multi-vendor RFQ bidding matrices.",
    technologies: [
      "Convolutional OCR for drawing parsing",
      "Algorithmic multi-vendor RFQ scoring",
      "Predictive telemetry anomaly detection",
    ],
    metrics: ">94% OCR Accuracy",
  },
  {
    category: "EDGE TELEMETRY & HARDWARE",
    headline: "CANBus & Machine Ingestion Gateways",
    summary:
      "Reliable physical hardware bridges connecting factory-floor CNC machines, biometric turnstiles, and GPS trackers to cloud ledgers in real time.",
    technologies: [
      "Direct CANBus and PLC hardware ingestion",
      "Biometric hardware sync with encrypted ledgers",
      "Low-latency edge caching for intermittent connectivity",
    ],
    metrics: "<10ms Edge Latency",
  },
  {
    category: "DETERMINISTIC STATE MACHINES",
    headline: "Zero-Drift Business Logic",
    summary:
      "Finite state machines governing enterprise workflows: multi-level procurement approvals, timesheet-to-payroll calculations, and automated statutory tax compliance.",
    technologies: [
      "Strict state machine validation",
      "Tamper-proof audit trails",
      "Automated statutory compliance rules",
    ],
    metrics: "100% Audit Ready",
  },
];

export const TechnologyInnovation: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-24 sm:py-28 lg:py-36 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Header with Oversized Number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#DCEAFF] tracking-tighter leading-none select-none block mb-2">
              06
            </span>
            <SectionEyebrow className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#56616D] mb-3">
              TECHNOLOGY &amp; INNOVATION • ARCHITECTURAL STACK
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="technology-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Technology That Solves Real Problems.
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4">
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal">
              Organized into clean architectural domains built for high concurrency, deterministic logic,
              and physical machine interoperability.
            </StaggerText>
          </div>
        </div>

        {/* Clean Architectural Layout: Left Specifications Matrix + Right Product Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column (7 cols): Clean Structured Technical Matrix */}
          <div className="lg:col-span-7 space-y-6">
            {TECH_SPECS.map((spec, idx) => (
              <motion.div
                key={spec.category}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: CALDIM_EASE,
                }}
                className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE] hover:bg-white hover:border-[#CBD5E1] transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-bold text-[#56616D] uppercase tracking-wider">
                    {spec.category}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#27313A]">
                    {spec.metrics}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#27313A] mb-2">
                  {spec.headline}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed mb-4">
                  {spec.summary}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-3 border-t border-[#D9E2EE]/60">
                  {spec.technologies.map((tech, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-1.5 text-xs text-[#56616D]">
                      <CheckCircle2 size={12} className="text-[#56616D] shrink-0" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column (5 cols): Product Architecture Dashboard Visual */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: CALDIM_EASE }}
              className="p-3 sm:p-4 rounded-3xl bg-[#F8FAFC] border border-[#D9E2EE] shadow-xs"
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#D9E2EE]">
                <Image
                  src="/images/our work/UI/product_screen.png"
                  alt="CALDIM Architecture Engine and Telemetry Dashboard"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />

                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#D9E2EE] shadow-xs flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-bold text-[#56616D] uppercase">
                      SYSTEM STATUS
                    </div>
                    <div className="font-sans text-xs font-bold text-[#27313A]">
                      Deterministic Architecture
                    </div>
                  </div>
                  <div className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Live Telemetry
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
