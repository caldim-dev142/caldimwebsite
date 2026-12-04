"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ExactCloudBoundary } from "@/components/shared/ExactCloudBoundary";
import { Button } from "@/components/ui/Button";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";

export const ServicesHero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToServices = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const target = document.getElementById("our-services");
    if (target) {
      const navOffset = 80; // Account for fixed navbar height
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Coordinated entrance animations
  const imageRevealVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: 35,
          clipPath: "inset(100% 0% 0% 0%)", // Bottom-to-top unroll reveal
        },
    visible: {
      opacity: 1,
      y: 0,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.85,
        ease: CALDIM_EASE,
      },
    },
  };

  // Floating Learn More tag appears after the circular image
  const tagVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.5,
        delay: shouldReduceMotion ? 0 : 0.5,
        ease: CALDIM_EASE,
      },
    },
  };

  return (
    <section
      aria-label="Services Overview Hero"
      className="relative z-10 w-full pt-32 sm:pt-36 md:pt-36 lg:pt-32 pb-24 sm:pb-28 lg:pb-32 overflow-visible select-none"
      style={{
        background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          
          {/* ══════════════════════════════════════════════════════════════════
              LEFT SIDE – LARGE CIRCULAR IMAGE (~500–580px diameter on desktop)
              With Floating "Learn More →" Tag Overlapping Lower-Right Edge
              ══════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-start w-full">
            <div className="relative inline-flex items-center justify-center">
              
              {/* Circular Image Container with Bottom-to-Top Reveal */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={imageRevealVariants}
                className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[460px] md:h-[460px] lg:w-[490px] lg:h-[490px] xl:w-[540px] xl:h-[540px] 2xl:w-[570px] 2xl:h-[570px] rounded-full overflow-hidden border border-[#D9E2EE] bg-white shadow-[0_20px_50px_rgba(23,25,28,0.08),0_4px_16px_rgba(23,25,28,0.04)] shrink-0"
              >
                <Image
                  src="/images/our%20work/UI/bg_image.png"
                  alt="CALDIM Engineering - Technology, Intelligence & Solutions"
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 460px, 570px"
                  className="object-cover object-[55%_45%] select-none rounded-full"
                />
                {/* Subtle inner highlight rim */}
                <div
                  className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/5 pointer-events-none"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Exactly ONE Floating "Learn More →" Pill Tag Overlapping Lower-Right Edge with Global Circular Reveal */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={tagVariants}
                className="absolute right-2 sm:right-4 lg:right-6 bottom-4 sm:bottom-6 lg:bottom-8 z-20 pointer-events-auto"
              >
                <Button
                  href="#our-services"
                  onClick={handleScrollToServices}
                  variant="secondary"
                  size="sm"
                  icon="arrow"
                  className="rounded-full shadow-[0_8px_24px_rgba(23,25,28,0.12),0_2px_6px_rgba(23,25,28,0.04)]"
                  aria-label="Learn More - Scroll to Our Services section"
                >
                  Learn More
                </Button>
              </motion.div>

            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              RIGHT SIDE – CONTENT COMPOSITION
              1. Small introductory label: WHAT WE DO
              2. Prominent heading: Technology. Intelligence. Solutions.
              3. Concise description of IT, software development & AI capabilities
              (No duplicate CTA or extra floating tags)
              ══════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-6 flex flex-col items-start text-left lg:pl-4 xl:pl-8">
            
            {/* 1. Small introductory label */}
            <SectionEyebrow
              trigger="mount"
              className="inline-flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full mb-4 sm:mb-5 shadow-xs border bg-[#EDF4FF] border-[#D9E2EE] text-[#56616D]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span>WHAT WE DO</span>
            </SectionEyebrow>

            {/* 2. Prominent heading */}
            <MaskedHeading
              as="h1"
              trigger="mount"
              className="font-display text-[clamp(2.3rem,3.6vw,3.75rem)] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-5 sm:mb-6 text-left"
            >
              Technology. Intelligence. Solutions.
            </MaskedHeading>

            {/* 3. Concise description */}
            <StaggerText
              trigger="mount"
              delay={0.14}
              className="font-sans text-base sm:text-lg lg:text-[18px] text-[#56616D] leading-relaxed max-w-xl text-left font-normal"
            >
              CALDIM architects scalable IT infrastructure, mission-critical custom software, and specialized AI systems. We bridge complex enterprise workflows, industrial operations, and intelligent digital applications with deterministic precision.
            </StaggerText>

          </div>

        </div>
      </div>

      {/* ── Exact Reference Organic Cloud Boundary (Transitions into Our Services) ── */}
      <ExactCloudBoundary position="hero-bottom" />
    </section>
  );
};

export default ServicesHero;
