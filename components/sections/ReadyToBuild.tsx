"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { FadeUp } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

export const ReadyToBuildSection: React.FC = () => {
  return (
    <section
      id="ready-to-build"
      aria-labelledby="ready-to-build-heading"
      className="bg-[#071B34] text-white min-h-[100vh] min-h-[100svh] flex flex-col justify-center items-center py-16 sm:py-20 lg:py-24 relative select-none"
    >
      {/* Subtle Ambient Background Gradient Lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] bg-gradient-to-r from-[#2563EB]/15 via-[#6366F1]/10 to-[#8B5CF6]/15 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-caldim relative z-10 w-full flex flex-col items-center text-center max-w-4xl mx-auto px-5 sm:px-8">
        {/* Kinetic Eyebrow Badge */}
        <KineticEyebrow
          delay={0.02}
          className="inline-flex items-center gap-2 font-display text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD] mb-4 sm:mb-6"
        >
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse"
          />
          <span>07 • READY TO BUILD</span>
        </KineticEyebrow>

        {/* Headline */}
        <KineticHeading
          as="h2"
          id="ready-to-build-heading"
          className="font-display text-[clamp(2.2rem,4.5vw+0.5rem,4.25rem)] font-[420] text-white tracking-[-0.025em] leading-[1.12] mb-6 text-center max-w-3xl"
          lines={[
            "Ready to build something",
            <span key="rtb-extraordinary">
              {" "}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#818CF8] to-[#C084FC] bg-clip-text text-transparent">
                extraordinary?
              </span>
            </span>,
          ]}
          baseDelay={0.06}
          staggerDelay={0.09}
        />

        {/* Supporting Message */}
        <KineticBody
          delay={0.20}
          className="font-body text-[clamp(1rem,1.25vw+0.3rem,1.25rem)] text-slate-300 max-w-2xl leading-[1.55] font-normal tracking-[-0.01em] mb-8 sm:mb-10 text-center"
        >
          Have an idea, a business challenge, or a technology vision? Let&apos;s turn it into a practical digital solution.
        </KineticBody>

        {/* Action Buttons */}
        <FadeUp delay={0.28}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <CircularRevealButton
              href="/contact"
              id="ready-to-build-primary-btn"
              variant="primary"
              icon="arrow"
              size="lg"
              className="w-full sm:w-auto shadow-md"
              aria-label="Start a Project — Connect with CALDIM Engineering"
            >
              Start a Project
            </CircularRevealButton>

            <CircularRevealButton
              href="/services"
              id="ready-to-build-secondary-btn"
              variant="secondary"
              icon="chevron"
              size="lg"
              className="w-full sm:w-auto"
              aria-label="Explore Our Capabilities"
            >
              Explore Our Capabilities
            </CircularRevealButton>
          </div>
        </FadeUp>

        {/* Editorial Value Assurance Indicators */}
        <FadeUp delay={0.36}>
          <div className="mt-10 sm:mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-[13px] text-slate-400 font-mono">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#38BDF8]" aria-hidden="true" />
              <span>Direct Architect Scoping</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#38BDF8]" aria-hidden="true" />
              <span>Fixed Milestone Sprints</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#38BDF8]" aria-hidden="true" />
              <span>Production-Grade Delivery</span>
            </span>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default ReadyToBuildSection;

