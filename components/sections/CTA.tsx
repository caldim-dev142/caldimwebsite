"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import { FadeUp } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

export const CTASection: React.FC = () => {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="bg-[#071B34] text-white min-h-[100vh] min-h-[100svh] flex flex-col justify-center py-12 sm:py-16 lg:py-20 relative select-none"
    >
      {/* Subtle Ambient Background Gradient Lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] bg-gradient-to-r from-[#2563EB]/15 via-[#6366F1]/10 to-[#8B5CF6]/15 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-caldim relative z-10 w-full flex flex-col justify-between gap-6 sm:gap-8">
        {/* ══════════════════════════════════════════════════════════════════════
            PART 1: PHENOMENON-INSPIRED INTERACTIVE "GET IN TOUCH" CTA BANNER
            Large full-width interactive banner with prominent hover arrow
        ══════════════════════════════════════════════════════════════════════ */}
        <FadeUp>
          <Link
            href="/contact"
            id="cta-get-in-touch-banner"
            className="group block w-full py-6 sm:py-8 lg:py-10 px-6 sm:px-10 lg:px-14 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/25 hover:bg-white/[0.06] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            aria-label="Get in touch — Initiate Engineering Collaboration"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] font-semibold tracking-[0.2em] text-[#38BDF8] uppercase mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
                  [ 08 • GET IN TOUCH ]
                </span>
                <h2
                  id="cta-heading"
                  className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-[350] tracking-[-0.03em] leading-[1.05] text-white transition-colors duration-300"
                >
                  Get in touch
                </h2>
                <p className="font-body text-sm sm:text-base text-slate-300 mt-2 max-w-xl leading-relaxed">
                  Connect directly with our senior software architects to scope requirements, evaluate feasibility, and plan your system roadmap.
                </p>
              </div>

              {/* Interactive Arrow Button */}
              <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center shrink-0 transition-all duration-300 ease-out group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:scale-105 shadow-md">
                <ArrowUpRight
                  className="w-7 h-7 sm:w-9 sm:h-9 text-white transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
            </div>
          </Link>
        </FadeUp>

        {/* ══════════════════════════════════════════════════════════════════════
            PART 2: CONSULTATION ACTIONS & 3-STEP SCOPING FRAMEWORK
        ══════════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Column: Direct CTA Actions */}
          <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                Ready to Build Your Industrial Platform?
              </h3>
              <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                Tell us about your operational challenges. Our software engineering team will analyze your workflow requirements, evaluate system feasibility, and propose an architecture plan aligned with your business objectives.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <CircularRevealButton
                href="/contact"
                id="cta-consultation-btn"
                variant="primary"
                icon="arrow"
                size="md"
                className="w-full sm:w-auto"
                aria-label="Book technical consultation"
              >
                Book Technical Consultation
              </CircularRevealButton>

              <CircularRevealButton
                href="/services"
                id="cta-solutions-btn"
                variant="secondary"
                icon="chevron"
                size="md"
                className="w-full sm:w-auto"
                aria-label="Explore engineering capabilities"
              >
                Explore Capabilities
              </CircularRevealButton>
            </div>
          </div>

          {/* Right Column: Structured 3-Step Consultation Framework */}
          <div className="lg:col-span-5 rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#93C5FD]">
                Scoping Framework
              </span>
              <span className="font-mono text-[10px] text-slate-400">3-Step Process</span>
            </div>

            <div className="space-y-2.5">
              {[
                { step: "01", title: "Requirements Assessment", desc: "System bottleneck and compliance analysis" },
                { step: "02", title: "Architecture Blueprint", desc: "API schema, microservices map, and roadmap" },
                { step: "03", title: "Targeted Demo", desc: "Live walkthrough across CALBUY, CALTIMS, or custom" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/5"
                >
                  <span className="w-5 h-5 rounded-full bg-[#2563EB]/30 border border-[#2563EB]/50 flex items-center justify-center font-mono text-[10px] font-bold text-[#93C5FD] shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <span className="font-display text-xs font-semibold text-white block">
                      {item.title}
                    </span>
                    <span className="font-sans text-[11px] text-slate-400 leading-snug block">
                      {item.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
