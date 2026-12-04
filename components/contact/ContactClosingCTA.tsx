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
import { Button } from "@/components/ui/Button";

export interface ContactClosingCTAProps {
  className?: string;
}

export const ContactClosingCTA: React.FC<ContactClosingCTAProps> = ({ className = "" }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact-closing-cta"
      aria-labelledby="contact-closing-heading"
      className={`relative w-full py-20 sm:py-24 lg:py-28 xl:py-32 bg-[#27313A] select-none overflow-hidden ${className}`}
    >
      {/* ══════════════════════════════════════════════════════════════════
          1. FULL-WIDTH PHOTOGRAPHIC BANNER BACKGROUND
          Asset: public/images/our work/UI/contact_image.png
          Exclusive single placement on the entire Contact page.
          ══════════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.75, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: CALDIM_EASE }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/our%20work/UI/contact_image.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover object-[70%_center] sm:object-[64%_center] lg:object-center"
          />

          {/* Midnight Slate Translucent Overlay + Restrained Corporate-Blue Accent Tint */}
          <div
            className="absolute inset-0 bg-[#17191C]/80 md:bg-transparent"
            aria-hidden="true"
          />
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(23, 25, 28, 0.92) 0%, rgba(39, 49, 58, 0.84) 44%, rgba(39, 49, 58, 0.56) 72%, rgba(37, 99, 235, 0.22) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Subtle Top & Bottom Atmospheric Vignettes */}
          <div
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#17191C]/45 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#17191C]/50 to-transparent"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. EDITORIAL CONTENT OVERLAY: High Contrast White Typography
          ══════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="max-w-3xl text-left">
          {/* Eyebrow */}
          <SectionEyebrow className="inline-flex items-center gap-2.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#60A5FA]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#DCEAFF]">
              LET&apos;S WORK TOGETHER
            </span>
          </SectionEyebrow>

          {/* Main Heading */}
          <MaskedHeading
            as="h2"
            id="contact-closing-heading"
            style={{ color: "#FFFFFF" }}
            className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.08] mb-3"
          >
            Start an Architecture Scoping Inquiry.
          </MaskedHeading>

          {/* Supporting Heading */}
          <StaggerText
            delay={0.12}
            style={{ color: "#DCEAFF" }}
            className="font-sans text-xl sm:text-2xl lg:text-[26px] font-bold text-[#DCEAFF] tracking-tight mb-4"
          >
            Let&apos;s engineer your next business solution.
          </StaggerText>

          {/* Description */}
          <StaggerText
            delay={0.16}
            style={{ color: "#D6D6D6" }}
            className="font-sans text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-normal max-w-2xl mb-9"
          >
            Connect with our engineering team to discuss your requirements, technical challenges and project objectives.
          </StaggerText>

          {/* Primary & Secondary CTAs Using Global Button Component */}
          <StaggerText as="div" delay={0.22} className="flex flex-wrap items-center gap-4">
            <Button
              href="#inquiry-form"
              variant="light"
              size="lg"
              icon="arrow-down"
              aria-label="Discuss your requirements"
            >
              Discuss Your Requirements
            </Button>

            <Button
              href="#contact-channels"
              variant="outline-dark"
              size="lg"
              icon="phone"
              aria-label="Contact our team"
            >
              Contact Our Team
            </Button>
          </StaggerText>
        </div>
      </div>
    </section>
  );
};
