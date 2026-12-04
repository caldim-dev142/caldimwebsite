"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CALDIM_EASE, FadeUp, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";
import { ExactCloudBoundary } from "@/components/shared/ExactCloudBoundary";
import { Button } from "@/components/ui/Button";

export const AboutHero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="relative pt-36 pb-28 sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-40 overflow-visible z-10 select-none"
      style={{
        background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        <div>
          {/* Small Eyebrow Label */}
          <SectionEyebrow trigger="mount" className="flex items-center gap-2 mb-6 sm:mb-8">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] px-3.5 py-1.5 rounded-full uppercase border shadow-2xs bg-white/80 backdrop-blur-xs border-[#D9E2EE] text-[#56616D] inline-flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#2563EB]" />
              <span>ABOUT CALDIM</span>
            </span>
            <span className="h-px bg-[#27313A]/10 flex-1 max-w-[140px]" />
          </SectionEyebrow>

          {/* Large Authoritative Editorial Headline */}
          <MaskedHeading
            as="h1"
            id="about-hero-heading"
            trigger="mount"
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold text-[#27313A] tracking-[-0.035em] leading-[1.04] mb-8 max-w-5xl"
          >
            Engineering Discipline.{" "}
            <span className="block sm:inline text-[#27313A]">
              Enterprise Software.
            </span>
          </MaskedHeading>
        </div>

        {/* Spacious Asymmetrical Content Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-12 sm:mb-16">
          {/* Left Column (7 cols): Supporting Editorial Introduction & CTAs */}
          <div className="lg:col-span-7">
            <StaggerText
              trigger="mount"
              delay={0.12}
              className="font-sans text-lg sm:text-xl lg:text-2xl text-[#56616D] leading-relaxed font-normal mb-8 max-w-2xl"
            >
              CALDIM-DAS is an engineering-rooted software organization. Built on precision machine
              tooling and structural tolerances since 2016 and expanded with our dedicated Software
              Division in 2025, we deliver deterministic digital architectures for complex industrial
              enterprises.
            </StaggerText>

            <FadeUp delay={0.16}>
              <div className="flex flex-wrap items-center gap-4">
                <Button
                  href="#who-we-are"
                  variant="primary"
                  size="lg"
                  icon="arrow"
                  aria-label="Explore Our Profile"
                >
                  Explore Our Profile
                </Button>
                <Button
                  href="/contact"
                  variant="secondary"
                  size="lg"
                  aria-label="Contact Us"
                >
                  Contact Us
                </Button>
              </div>
            </FadeUp>
          </div>

          {/* Right Column (5 cols): Prominent Typographic Identity Treatment */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.14}>
              <div className="p-7 sm:p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-white/80 shadow-[0_15px_40px_-15px_rgba(20,50,90,0.08)]">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#56616D] mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[#27313A]" />
                  <span>CORPORATE IDENTITY</span>
                </div>

                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight mb-1">
                  CALDIM ENGINEERING PVT. LTD.
                </div>

                <div className="font-mono text-xs text-[#56616D] mb-6">
                  Software &amp; Automation Division • D-U-N-S® 86-039-9952
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#D9E2EE]">
                  <div>
                    <div className="font-display text-3xl font-extrabold text-[#27313A]">2016</div>
                    <div className="font-mono text-[10px] text-[#56616D] uppercase tracking-wider mt-0.5">
                      Precision Roots
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-[#27313A]">2025</div>
                    <div className="font-mono text-[10px] text-[#56616D] uppercase tracking-wider mt-0.5">
                      Software Division
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#D9E2EE] flex items-center justify-between text-xs font-mono text-[#56616D]">
                  <span>Industrial Machine Tolerances</span>
                  <span className="text-[#27313A] font-bold">Micron Level</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Small Elegant Scroll Indicator */}
        <FadeUp delay={0.2}>
          <div className="pt-4 flex items-center gap-3 text-[#56616D] font-mono text-xs font-semibold uppercase tracking-wider">
            <span className="w-10 h-px bg-[#56616D]/30" />
            <span>Scroll to Discover</span>
            <ArrowDown size={13} className="animate-bounce text-[#27313A]" />
          </div>
        </FadeUp>
      </div>

      {/* Signature Cloud Boundary Transition */}
      <ExactCloudBoundary position="hero-bottom" />
    </section>
  );
};
