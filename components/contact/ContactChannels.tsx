"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";

export const ContactChannels: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-heading"
      className="relative z-10 w-full bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── Concise Section Introduction (Left-Aligned) ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-[#D9E2EE]">
          <div className="max-w-2xl text-left">
            <SectionEyebrow className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D] block mb-2.5">
              DIRECT CHANNELS
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="contact-channels-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Direct Senior Staff Engagement
            </MaskedHeading>
          </div>

          <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-md font-normal">
            Every inquiry routes directly to senior systems architects and engineering leads—bypassing generic sales queues.
          </StaggerText>
        </div>

        {/* ── Three-Column Horizontal Information Rail with Thin Vertical Dividers ── */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08, ease: CALDIM_EASE }}
          className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#D9E2EE] border-b border-[#D9E2EE]"
        >
          
          {/* Column 1: Technical Inquiry Email */}
          <div className="py-8 sm:py-10 lg:pr-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#56616D]">
                  Technical Inquiry Email
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#27313A] tracking-tight mb-2">
                Written Technical Inquiries
              </h3>

              <p className="font-sans text-sm text-[#56616D] leading-relaxed font-normal">
                Direct inbox for technical RFQs, system specifications, and project documentation.
              </p>
            </div>

            <div>
              <a
                href="mailto:support@caldimengg.in"
                className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors group"
              >
                <span>support@caldimengg.in</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <p className="font-mono text-xs text-[#56616D] mt-1.5">
                Response within 4 business hours
              </p>
            </div>
          </div>

          {/* Column 2: Technical Consultation Telephone Numbers */}
          <div className="py-8 sm:py-10 lg:px-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#56616D]">
                  Consultation Telephone
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#27313A] tracking-tight mb-2">
                Technical Consultation Line
              </h3>

              <p className="font-sans text-sm text-[#56616D] leading-relaxed font-normal">
                Direct telephone lines for immediate project scoping, system audits, and engineering inquiries.
              </p>
            </div>

            <div>
              <div className="flex flex-col gap-1.5">
                <a
                  href="tel:+918925862845"
                  className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-[#27313A] hover:text-[#2563EB] transition-colors group w-fit"
                >
                  <span>+91 8925862845</span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href="tel:+914344610637"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#56616D] hover:text-[#2563EB] transition-colors group w-fit"
                >
                  <span>+91 4344-610637 (Hosur Facility)</span>
                  <ArrowUpRight
                    size={13}
                    className="text-[#56616D] group-hover:text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
              <p className="font-mono text-xs text-[#56616D] mt-2">
                Monday – Saturday, 9:00 AM – 7:00 PM IST
              </p>
            </div>
          </div>

          {/* Column 3: Corporate Headquarters Address */}
          <div className="py-8 sm:py-10 lg:pl-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#56616D]">
                  Corporate Headquarters
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#27313A] tracking-tight mb-2">
                Chennai &amp; Hosur, India
              </h3>

              <p className="font-sans text-sm text-[#56616D] leading-relaxed font-normal">
                Minimac Business Centre #118, First Floor, Arcot Road, Ramapuram, Chennai – 600087, Tamil Nadu, India.
              </p>
            </div>

            <div>
              <a
                href="#office-location"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors group"
              >
                <span>View on Interactive Map</span>
                <ArrowDownRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <p className="font-mono text-xs text-[#56616D] mt-1.5">
                APAC (IST/SGT) · EMEA (GST/CET) · Americas (EST/PST)
              </p>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
