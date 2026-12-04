"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight, ChevronRight, Phone, Mail, Clock } from "lucide-react";

export interface LetsDiscussYourProjectProps {
  className?: string;
}

export const LetsDiscussYourProject: React.FC<LetsDiscussYourProjectProps> = ({ className = "" }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section 
      aria-labelledby="discuss-project-heading"
      className={`min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] text-[#17191C] border-b border-[#D9E2EE] relative overflow-hidden select-none ${className}`}
    >
      {/* Ambient background light */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#DCEAFF]/60 rounded-full blur-[100px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <motion.div 
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D9E2EE] text-xs font-mono text-[#17191C] font-semibold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles size={13} className="text-[#17191C]" aria-hidden="true" />
            <span>ARCHITECTURAL CONSULTATION</span>
          </div>

          {/* Heading */}
          <h2 
            id="discuss-project-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#17191C] tracking-tight mb-4 leading-tight"
          >
            Let&apos;s Discuss Your Project
          </h2>

          {/* Short, Professional Message */}
          <p className="font-sans text-base sm:text-lg text-[#56616D] leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
            Ready to engineer high-throughput web applications, automate operational workflows, or bridge legacy systems with modern AI? Speak directly with our senior software architects. We analyze your requirements and deliver a comprehensive architectural blueprint before writing code.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 h-[50px] rounded-xl text-sm font-semibold text-white bg-[#17191C] hover:bg-[#27313A] shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C]"
            >
              <span>Schedule Architecture Consultation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 h-[50px] rounded-xl text-sm font-semibold text-[#17191C] bg-white hover:bg-slate-50 border border-[#D9E2EE] shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C]"
            >
              <span>Explore Product Suite</span>
              <ChevronRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Direct Communication Channels */}
          <div className="pt-8 border-t border-[#D9E2EE]/80 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-mono text-[#56616D]">
            <a 
              href="tel:+918925862845" 
              className="inline-flex items-center gap-2 hover:text-[#17191C] transition-colors"
            >
              <Phone size={14} className="text-[#17191C]" aria-hidden="true" />
              <span>+91 8925862845</span>
            </a>
            <a 
              href="mailto:support@caldimengg.in" 
              className="inline-flex items-center gap-2 hover:text-[#17191C] transition-colors"
            >
              <Mail size={14} className="text-[#17191C]" aria-hidden="true" />
              <span>support@caldimengg.in</span>
            </a>
            <div className="inline-flex items-center gap-2">
              <Clock size={14} className="text-emerald-600" aria-hidden="true" />
              <span>Response within 24 business hours</span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default LetsDiscussYourProject;
