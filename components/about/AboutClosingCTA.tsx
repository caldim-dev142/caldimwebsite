"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { FadeUp, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";

export interface AboutClosingCTAProps {
  className?: string;
}

export const AboutClosingCTA: React.FC<AboutClosingCTAProps> = ({ className = "" }) => {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-heading"
      className={`relative w-full py-16 sm:py-20 lg:py-24 text-center select-none ${className}`}
    >
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div>
          {/* Section Number & Eyebrow Pill */}
          <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#E2EAF4] tracking-tighter leading-none select-none block mb-2">
            08
          </span>

          <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold uppercase tracking-[0.16em] mb-6 bg-white/80 backdrop-blur-xs border border-[#D9E2EE] text-[#56616D] shadow-2xs">
            <Sparkles size={13} className="text-[#2563EB]" />
            <span>COLLABORATE WITH CALDIM • NEXT STEPS</span>
          </SectionEyebrow>

          {/* Heading */}
          <MaskedHeading
            as="h2"
            id="about-cta-heading"
            className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-5"
          >
            Let&apos;s Engineer{" "}
            <span className="text-[#27313A]">
              What&apos;s Next.
            </span>
          </MaskedHeading>

          <StaggerText className="font-sans text-base sm:text-lg text-[#56616D] leading-relaxed font-normal max-w-2xl mx-auto mb-10">
            Whether you need deterministic enterprise cloud architectures, factory-floor IoT telemetry,
            or custom AI drawing extraction, our engineering team is ready to collaborate.
          </StaggerText>

          <FadeUp delay={0.2}>

          {/* CTA Action Buttons with Global Button System */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              icon="arrow"
              aria-label="Discuss your project"
            >
              Discuss Your Project
            </Button>
            <Button
              href="/products"
              variant="secondary"
              size="lg"
              aria-label="Explore our solutions"
            >
              Explore Our Solutions
            </Button>
          </div>

          {/* Trust Footnotes */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-[#D9E2EE] font-mono text-xs text-[#56616D]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#27313A]" />
              <span>D-U-N-S® 86-039-9952 Verified</span>
            </div>
            <span className="hidden sm:inline text-[#CBD5E1]">•</span>
            <div>Deterministic Industrial Architecture</div>
            <span className="hidden sm:inline text-[#CBD5E1]">•</span>
            <div>Zero-Drift SLA Guarantees</div>
          </div>
        </FadeUp>
        </div>
      </div>
    </section>
  );
};
