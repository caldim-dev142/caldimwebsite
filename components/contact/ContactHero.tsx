"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ExactCloudBoundary } from "@/components/shared/ExactCloudBoundary";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";

export const ContactHero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="relative pt-32 sm:pt-36 lg:pt-44 pb-28 sm:pb-32 lg:pb-36 overflow-visible select-none z-10"
      style={{
        background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-end">
          
          {/* ── LEFT COLUMN: Editorial Introduction (8 cols) ── */}
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            
            {/* Eyebrow */}
            <SectionEyebrow
              trigger="mount"
              className="inline-flex items-center gap-2.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D]">
                CONTACT CALDIM
              </span>
            </SectionEyebrow>

            {/* Primary Display Heading */}
            <MaskedHeading
              as="h1"
              id="contact-hero-heading"
              trigger="mount"
              className="font-display text-[clamp(2.35rem,4.4vw,4.25rem)] font-extrabold text-[#27313A] tracking-[-0.03em] leading-[1.06] mb-6 max-w-4xl"
            >
              Let&apos;s Start a Meaningful{" "}
              <span className="text-[#27313A]">
                Engineering Conversation.
              </span>
            </MaskedHeading>

            {/* Supporting Editorial Narrative */}
            <StaggerText
              trigger="mount"
              delay={0.14}
              className="font-sans text-base sm:text-lg lg:text-[19px] text-[#56616D] leading-[1.65] max-w-2xl font-normal mb-9"
            >
              Connect directly with CALDIM&apos;s senior architects and engineering practitioners
              to discuss your engineering, enterprise software, IT infrastructure, and applied AI
              requirements. We evaluate operational bottlenecks and establish clear technical roadmaps.
            </StaggerText>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: CALDIM_EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                href="#inquiry-form"
                variant="primary"
                size="lg"
                icon="arrow-down"
                aria-label="Start scoping inquiry"
              >
                Start Scoping Inquiry
              </Button>

              <Button
                href="#contact-channels"
                variant="secondary"
                size="lg"
                aria-label="Jump to direct contact channels"
              >
                Direct Contact Channels
              </Button>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: Compact Unboxed Editorial Metadata Index (4 cols) ── */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: CALDIM_EASE }}
            aria-label="Direct engineering desk summary"
            className="lg:col-span-4 w-full border-t lg:border-t-0 lg:border-l border-[#17191C]/12 pt-6 lg:pt-0 lg:pl-8 xl:pl-10"
          >
            <div className="divide-y divide-[#17191C]/10">
              <div className="py-3.5 first:pt-0">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D] block mb-1">
                  Technical Desk Email
                </span>
                <a
                  href="mailto:support@caldimengg.in"
                  className="inline-flex items-center gap-1.5 font-display text-base font-bold text-[#27313A] hover:text-[#2563EB] transition-colors group"
                >
                  <span>support@caldimengg.in</span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#2563EB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>

              <div className="py-3.5">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D] block mb-1">
                  Consultation Line
                </span>
                <a
                  href="tel:+918925862845"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#27313A] hover:text-[#2563EB] transition-colors"
                >
                  <span>+91 8925862845</span>
                </a>
              </div>

              <div className="py-3.5">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D] block mb-1">
                  Operating Hours
                </span>
                <p className="font-sans text-sm font-medium text-[#27313A]">
                  Mon – Sat, 9:00 AM – 7:00 PM IST
                </p>
              </div>

              <div className="pt-3.5">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D] block mb-1">
                  Engineering Centers
                </span>
                <a
                  href="#office-location"
                  className="font-sans text-sm font-medium text-[#27313A] hover:text-[#2563EB] transition-colors"
                >
                  Chennai &amp; Hosur, Tamil Nadu, India
                </a>
              </div>
            </div>
          </motion.aside>

        </div>
      </div>

      {/* ── Signature Organic Cloud Transition ── */}
      <ExactCloudBoundary position="hero-bottom" />
    </section>
  );
};
