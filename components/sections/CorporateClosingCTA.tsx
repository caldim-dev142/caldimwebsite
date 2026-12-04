"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Clock,
} from "lucide-react";
import { CircularRevealButton } from "../shared/CircularRevealButton";

const CALDIM_EASE = [0.16, 1, 0.3, 1] as const;

const ASSURANCES = [
  {
    icon: ShieldCheck,
    title: "Direct Architect Scoping",
    desc: "Collaborate directly with senior engineering architects—no sales middlemen.",
  },
  {
    icon: Clock,
    title: "Fixed Milestone Sprints",
    desc: "Rigorous 2-week sprint releases with demonstrable production builds.",
  },
  {
    icon: Lock,
    title: "Strict Mutual NDA Protection",
    desc: "Your proprietary schemas, IP, and drawings remain 100% confidential.",
  },
];

export const CorporateClosingCTA: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="stage-pinned-white relative z-10 w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-center bg-[#FFFFFF] select-none text-[#17191C] py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center flex flex-col items-center">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-4 bg-[#EDF4FF] border border-[#D9E2EE] px-3.5 py-1.5 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#17191C]" />
            <span className="font-mono text-xs font-semibold tracking-wider text-[#17191C] uppercase">
              [ 07 • CORPORATE COLLABORATION ]
            </span>
          </div>

          {/* Heading */}
          <h2
            id="cta-heading"
            className="font-display text-[clamp(2.35rem,4.2vw,4rem)] font-bold text-[#17191C] tracking-tight leading-[1.12] mb-5 max-w-3xl"
          >
            Ready to Build Your{" "}
            <span className="text-[#27313A] block sm:inline">
              Enterprise Platform?
            </span>
          </h2>

          {/* Body */}
          <p className="font-body text-base sm:text-lg text-[#56616D] max-w-2xl leading-relaxed mb-8 sm:mb-10 font-normal">
            Have an operational challenge, a legacy software bottleneck, or an industrial automation initiative?
            Connect directly with our lead software architects to evaluate technical feasibility, review system requirements,
            and establish your delivery roadmap.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12 sm:mb-14">
            <CircularRevealButton
              href="/contact"
              id="closing-cta-primary"
              variant="primary"
              icon="arrow"
              size="lg"
              className="w-full sm:w-auto bg-[#17191C] hover:bg-[#27313A] text-white font-semibold border-none shadow-[0_4px_20px_rgba(23,25,28,0.20)]"
              aria-label="Book a technical consultation with CALDIM Engineering"
            >
              BOOK TECHNICAL CONSULTATION
            </CircularRevealButton>

            <CircularRevealButton
              href="/services"
              id="closing-cta-secondary"
              variant="white"
              icon="chevron"
              size="lg"
              className="w-full sm:w-auto border border-[#D9E2EE] bg-white text-[#17191C] hover:border-[#17191C]"
              aria-label="Explore full engineering services"
            >
              EXPLORE FULL SERVICES
            </CircularRevealButton>
          </div>

          {/* 3 Executive Trust Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full pt-8 border-t border-[#D9E2EE]">
            {ASSURANCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.40,
                    delay: 0.20 + idx * 0.08,
                    ease: CALDIM_EASE,
                  }}
                  className="p-5 rounded-2xl bg-[#EDF4FF]/50 border border-[#D9E2EE] text-left shadow-xs hover:bg-[#EDF4FF] hover:border-[#17191C]/30 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={16} className="text-[#17191C]" />
                    <h3 className="font-display text-sm font-bold text-[#17191C]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-[#56616D] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CorporateClosingCTA;
