"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { CALDIM_EASE, FadeUp, SectionEyebrow, MaskedHeading } from "@/components/animations/Animations";

export const WhoWeAre: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-24 sm:py-28 lg:py-36 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Column (5 cols): Oversized Section Number & Prominent Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div>
              {/* Oversized Section Number */}
              <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#DCEAFF] tracking-tighter leading-none select-none block mb-3">
                01
              </span>

              <SectionEyebrow className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#56616D] mb-3">
                WHO WE ARE • COMPANY INTRODUCTION
              </SectionEyebrow>

              <MaskedHeading
                as="h2"
                id="who-we-are-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-6"
              >
                Closing the Divide Between Machines and Code.
              </MaskedHeading>

              <div className="w-16 h-1 bg-[#27313A] rounded-full mb-8" />

              {/* Verified Identity Footnote */}
              <FadeUp delay={0.14}>
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#D9E2EE]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#56616D] mb-1">
                    OFFICIALLY REGISTERED ENTITY
                  </div>
                  <div className="font-sans text-sm font-bold text-[#27313A]">
                    CALDIM ENGINEERING PRIVATE LIMITED
                  </div>
                  <div className="font-mono text-xs text-[#56616D] mt-1">
                    D-U-N-S® 86-039-9952 • GST: 33AAGCC4916J1ZP
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>

          {/* Right Column (7 cols): Editorial Narrative with Typographic Highlights */}
          <div className="lg:col-span-7 space-y-8">
            <FadeUp delay={0.08}>
              <p className="font-sans text-lg sm:text-xl text-[#27313A] font-medium leading-relaxed">
                CALDIM began as a precision engineering company delivering machine tooling, mechanical
                fixtures, and CNC fabrication assemblies for automotive and heavy manufacturing plants.
                On the factory floor, physical tolerances are measured in fractions of a millimeter;
                a minor deviation compromises an entire assembly.
              </p>
            </FadeUp>

            <FadeUp delay={0.12}>
              {/* Typographic Highlight Callout */}
              <div className="border-l-4 border-[#27313A] pl-6 py-2 my-8">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#27313A] leading-snug">
                  While factory-floor machines, robotic arms, and physical equipment reached micron-level
                  precision, the operational workflows connecting them remained managed through
                  fragmented spreadsheets, paper logs, and isolated legacy software.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.16}>
              <p className="font-sans text-base sm:text-lg text-[#56616D] leading-relaxed font-normal">
                CALDIM-DAS (Software Division) was founded to resolve that operational chasm — bringing the
                exact same deterministic discipline, architectural rigor, and structural tolerance
                mindset of physical engineering into modern enterprise cloud software and applied AI.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              {/* Three Disciplinary Cornerstones — Editorial Typographic Rows */}
              <div className="pt-8 border-t border-[#D9E2EE] space-y-6">
                <div className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#56616D]">
                  THREE CORE DISCIPLINES
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 pb-4 border-b border-[#D9E2EE]/60">
                    <span className="font-mono text-sm font-bold text-[#27313A] mt-0.5">01</span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#27313A]">
                        Precision Physical Engineering
                      </h3>
                      <p className="font-sans text-sm text-[#56616D] mt-0.5">
                        Rooted in mechanical tooling, CNC operations, and automotive manufacturing since 2016.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pb-4 border-b border-[#D9E2EE]/60">
                    <span className="font-mono text-sm font-bold text-[#27313A] mt-0.5">02</span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#27313A]">
                        Deterministic Enterprise Software
                      </h3>
                      <p className="font-sans text-sm text-[#56616D] mt-0.5">
                        High-concurrency cloud platforms with strict relational schemas and zero-drift pipelines.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="font-mono text-sm font-bold text-[#27313A] mt-0.5">03</span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#27313A]">
                        Pragmatic Applied Intelligence
                      </h3>
                      <p className="font-sans text-sm text-[#56616D] mt-0.5">
                        Engineering drawing OCR extraction, RFQ pricing models, and predictive telemetry.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
};
