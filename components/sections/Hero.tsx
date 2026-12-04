"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Rocket,
  Calendar,
  Cloud,
} from "lucide-react";
import { CircularRevealButton } from "@/components/shared/CircularRevealButton";
import { ExactCloudBoundary } from "@/components/shared/ExactCloudBoundary";
import { CALDIM_EASE, MaskedHeading, StaggerText } from "@/components/animations/Animations";

const CORE_CAPABILITIES = [
  "Custom Enterprise Software",
  "Deterministic Process Automation",
  "Applied AI & Computer Vision",
  "Industrial Machine Telemetry",
  "High-Concurrency Cloud Systems",
  "Hardware-Firmware Integration",
] as const;

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative z-10 w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-between text-[#17191C] overflow-visible select-none pt-32 sm:pt-32 md:pt-32 lg:pt-28 pb-6 sm:pb-8 lg:pb-10"
      style={{
        background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
      }}
    >
      {/* ══════════════════════════════════════════════════════════════════
          1. MAIN EDITORIAL CONTENT (Spacious Full-Width Corporate Grid)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center w-full">
          
          {/* ── LEFT COLUMN: Authority Headlines, Narrative & CTAs (7 cols) ── */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Monumental Hero Headline with Plus Jakarta Sans */}
            <div className="mb-3.5 sm:mb-4 w-full">
              <MaskedHeading
                as="h1"
                id="hero-heading"
                trigger="mount"
                className="font-display text-[clamp(2.1rem,3.2vw,3.8rem)] font-extrabold text-[#27313A] tracking-tight leading-[1.08] max-w-2xl text-left"
              >
                Engineering, Software &amp; AI Solutions{" "}
                <span className="text-[#27313A] font-bold block sm:inline">
                  for Modern Enterprises.
                </span>
              </MaskedHeading>
            </div>

            {/* Editorial Lead Narrative in Inter */}
            <StaggerText
              trigger="mount"
              delay={0.12}
              className="font-body text-[clamp(0.92rem,0.15vw+0.9rem,1.05rem)] text-[#56616D] font-normal leading-[1.60] max-w-xl mb-5 sm:mb-6"
            >
              CALDIM Engineering Private Limited delivers integrated Engineering, IT, and Artificial Intelligence solutions.
              From manufacturing process automation and industrial machine telemetry to custom enterprise web platforms and
              applied AI workflows, we engineer purpose-built systems that solve operational complexity with deterministic precision.
            </StaggerText>

            {/* Dual Action CTA Buttons Row with Circular Reveal */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: CALDIM_EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mb-5 sm:mb-6 w-full sm:w-auto shrink-0"
            >
              <CircularRevealButton
                href="/contact"
                id="hero-cta-primary"
                variant="primary"
                icon="arrow"
                size="lg"
                className="w-full sm:w-auto font-semibold shrink-0"
                aria-label="Discuss your requirements with CALDIM Engineering"
              >
                DISCUSS YOUR REQUIREMENTS
              </CircularRevealButton>

              <CircularRevealButton
                href="/services"
                id="hero-cta-secondary"
                variant="secondary"
                icon="chevron"
                size="lg"
                className="w-full sm:w-auto shrink-0"
                aria-label="Explore our solutions - View CALDIM Services"
              >
                EXPLORE OUR SOLUTIONS
              </CircularRevealButton>
            </motion.div>

            {/* Core Capabilities Chips */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.20, ease: CALDIM_EASE }}
              className="w-full"
            >
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#56616D] uppercase mb-2">
                Core Domains &amp; Capabilities:
              </div>
              <div className="flex flex-wrap gap-2">
                {CORE_CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-[#D9E2EE] font-sans text-[11px] sm:text-[11.5px] font-medium text-[#56616D] shadow-xs transition-colors hover:border-[#27313A]/40 hover:text-[#27313A]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: Centered Circular Keyboard Image with 3 Colourful Floating Process Tags (Closer to Text) ── */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-start lg:pl-3 xl:pl-6 mt-6 lg:mt-0 w-full shrink-0">
            <div className="relative inline-flex items-center justify-center">
              
              {/* ── Floating Tag 1: Discover & Strategize (Vibrant Orange Tag, White Text, Rocket Icon on Right) ── */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -3, 0],
                        transition: {
                          opacity: { duration: 0.45, delay: 0.25 },
                          scale: { duration: 0.45, delay: 0.25 },
                          y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                        },
                      }
                }
                className="absolute -left-2 sm:-left-6 lg:-left-10 top-[14%] sm:top-[16%] z-30 select-none pointer-events-auto"
              >
                <div className="bg-[#FC9202] text-white shadow-[0_10px_25px_rgba(252,146,2,0.35)] rounded-2xl px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2.5 sm:gap-3">
                  <div className="flex flex-col text-left leading-[1.12]">
                    <span className="font-sans text-[11px] sm:text-[12px] font-bold text-white tracking-tight">
                      Discover &amp;
                    </span>
                    <span className="font-sans text-[11px] sm:text-[12px] font-bold text-white tracking-tight">
                      Strategize
                    </span>
                  </div>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0">
                    <Rocket size={13} className="stroke-[2.4] text-[#FC9202]" />
                  </div>
                </div>
              </motion.div>

              {/* ── Floating Tag 2: Wireframe & Design (Vibrant Purple Tag, White Text, Calendar/Design Icon on Left) ── */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, 3, 0],
                        transition: {
                          opacity: { duration: 0.45, delay: 0.35 },
                          scale: { duration: 0.45, delay: 0.35 },
                          y: { duration: 6.0, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                        },
                      }
                }
                className="absolute -right-2 sm:-right-4 lg:-right-6 top-[20%] sm:top-[22%] z-30 select-none pointer-events-auto"
              >
                <div className="bg-[#A94EB7] text-white shadow-[0_10px_25px_rgba(169,78,183,0.35)] rounded-2xl px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2.5 sm:gap-3">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0">
                    <Calendar size={13} className="stroke-[2.4] text-[#A94EB7]" />
                  </div>
                  <div className="flex flex-col text-left leading-[1.12]">
                    <span className="font-sans text-[11px] sm:text-[12px] font-bold text-white tracking-tight">
                      Wireframe &amp;
                    </span>
                    <span className="font-sans text-[11px] sm:text-[12px] font-bold text-white tracking-tight">
                      Design
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* ── Floating Tag 3: Develop & Test (Vibrant Emerald Tag, White Text, Cloud Icon on Left) ── */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -3, 0],
                        transition: {
                          opacity: { duration: 0.45, delay: 0.45 },
                          scale: { duration: 0.45, delay: 0.45 },
                          y: { duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
                        },
                      }
                }
                className="absolute right-[12%] sm:right-[18%] bottom-[22%] sm:bottom-[26%] z-30 select-none pointer-events-auto"
              >
                <div className="bg-[#0BA26D] text-white shadow-[0_10px_25px_rgba(11,162,109,0.35)] rounded-2xl px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2.5 sm:gap-3">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0">
                    <Cloud size={13} className="stroke-[2.4] text-[#0BA26D]" />
                  </div>
                  <div className="flex flex-col text-left leading-[1.12]">
                    <span className="font-sans text-[11px] sm:text-[12px] font-bold text-white tracking-tight">
                      Develop &amp;
                    </span>
                    <span className="font-sans text-[11px] sm:text-[12px] font-bold text-white tracking-tight">
                      Test
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* ── Circular Crop of Keyboard Image (Clean circular crop with border-radius: 50% and zero black frame) ── */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: CALDIM_EASE }}
                className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] md:w-[400px] md:h-[400px] lg:w-[430px] lg:h-[430px] xl:w-[470px] xl:h-[470px] 2xl:w-[500px] 2xl:h-[500px] rounded-full overflow-hidden shadow-[0_18px_44px_rgba(23,25,28,0.12)] flex items-center justify-center shrink-0"
              >
                <Image
                  src="/logo/Neon-lit%20Laptop%20Typing%20Close-Up.png"
                  alt="CALDIM Engineering - Software Innovation & Hands-On Engineering"
                  fill
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 430px, 500px"
                  priority
                  className="object-cover object-center rounded-full transition-transform duration-700 ease-out"
                />
              </motion.div>
            </div>
          </div>

        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          3. EXACT REFERENCE ORGANIC CLOUD BOUNDARY (Overlaps Section 02)
          ══════════════════════════════════════════════════════════════════ */}
      <ExactCloudBoundary position="hero-bottom" />
    </section>
  );
};

export default HeroSection;
