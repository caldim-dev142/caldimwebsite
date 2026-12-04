"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";
import { ExactCloudBoundary } from "@/components/shared/ExactCloudBoundary";
import { Button } from "@/components/ui/Button";

export const IndustriesHero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="industries-hero"
      aria-labelledby="industries-hero-heading"
      className="relative z-10 w-full pt-32 sm:pt-36 lg:pt-44 pb-28 sm:pb-32 lg:pb-36 overflow-visible select-none"
      style={{
        background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          
          {/* ── LEFT COLUMN: Editorial Introduction (7 cols) ── */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Eyebrow */}
            <SectionEyebrow
              trigger="mount"
              className="inline-flex items-center gap-2.5 mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D]">
                INDUSTRIES WE SERVE
              </span>
            </SectionEyebrow>

            {/* Primary Heading */}
            <MaskedHeading
              as="h1"
              id="industries-hero-heading"
              trigger="mount"
              className="font-display text-[clamp(2.35rem,4.4vw,4.15rem)] font-extrabold text-[#27313A] tracking-[-0.03em] leading-[1.08] mb-6"
            >
              Technology Solutions{" "}
              <span className="text-[#27313A]">Across Industries.</span>
            </MaskedHeading>

            {/* Supporting Text */}
            <StaggerText
              trigger="mount"
              delay={0.14}
              className="font-sans text-base sm:text-lg lg:text-[19px] text-[#56616D] max-w-2xl leading-[1.65] font-normal mb-9"
            >
              From enterprise software and intelligent automation to AI-powered applications, CALDIM helps businesses modernize operations, connect systems and build smarter digital workflows.
            </StaggerText>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: CALDIM_EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                href="#industries-supported"
                variant="primary"
                size="lg"
                icon="arrow-down"
                aria-label="Explore industry solutions"
              >
                Explore Industries
              </Button>

              <Button
                href="/contact"
                variant="secondary"
                size="lg"
                icon="arrow"
                aria-label="Discuss your requirements with CALDIM"
              >
                Discuss Your Requirements
              </Button>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: Restrained Editorial Visual (5 cols) ── */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: CALDIM_EASE }}
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/80 bg-[#FFFFFF] shadow-[0_18px_45px_-15px_rgba(23,25,28,0.14)]"
            >
              <Image
                src="/images/our%20work/UI/Software%20Development.png"
                alt="CALDIM enterprise software architecture and digital workflow engineering"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </motion.div>
          </div>

        </div>
      </div>

      {/* ── Signature Organic Cloud Transition ── */}
      <ExactCloudBoundary position="hero-bottom" />
    </section>
  );
};

export default IndustriesHero;
