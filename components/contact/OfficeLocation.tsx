"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
} from "lucide-react";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";

// ── Verified CALDIM Location Coordinates & Links ──────────────────────────────
const VERIFIED_OFFICE_ADDRESS =
  "Minimac Business Centre #118, First Floor, Arcot Road, Ramapuram, Chennai – 600087, Tamil Nadu, India.";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Minimac+Business+Centre+118+Arcot+Road+Ramapuram+Chennai+600087&t=&z=15&ie=UTF8&iwloc=&output=embed";

const GOOGLE_MAPS_SEARCH_URL =
  "https://maps.google.com/?q=Minimac+Business+Centre+118+Arcot+Road+Ramapuram+Chennai+600087";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Minimac+Business+Centre+118+Arcot+Road+Ramapuram+Chennai+600087";

export const OfficeLocation: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="office-location"
      aria-labelledby="find-our-office-heading"
      className="relative z-10 w-full bg-[#FFFFFF] py-16 sm:py-24 lg:py-28 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── 1. Section Introduction (Left-Aligned) ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#D9E2EE] mb-8 sm:mb-10">
          <div className="max-w-2xl text-left">
            <SectionEyebrow className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D] block mb-2.5">
              CORPORATE HEADQUARTERS
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="find-our-office-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Find Our Engineering Headquarters.
            </MaskedHeading>
          </div>

          <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-md font-normal">
            Visit CALDIM Engineering Private Limited in Chennai or coordinate in-person technical architecture workshops.
          </StaggerText>
        </div>

        {/* ── 2. Full-Width Split Headquarters Workspace: Landscape Map + Adjacent Details ── */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08, ease: CALDIM_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-stretch"
        >
          
          {/* ── LEFT / TOP: Large Landscape Interactive Google Map (8 cols) ── */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[480px] rounded-2xl overflow-hidden border border-[#D9E2EE] bg-[#F3F7FC]">
              <iframe
                title="CALDIM Engineering Headquarters - Minimac Business Centre, Chennai"
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Subtle Map Telemetry Caption */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 text-xs font-mono text-[#56616D]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>Minimac Business Centre · Ramapuram, Chennai</span>
              </div>
              <div className="flex items-center gap-2">
                <span>13.0315° N, 80.1818° E</span>
                <span className="text-[#D9E2EE]" aria-hidden="true">|</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 size={12} aria-hidden="true" />
                  <span>Verified Google Marker</span>
                </span>
              </div>
            </div>
          </div>

          {/* ── RIGHT / BOTTOM: Clean Adjacent Information Area (4 cols) ── */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Company Title */}
              <div className="pb-4 border-b border-[#D9E2EE]">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] block mb-1">
                  TAMIL NADU, INDIA
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#27313A] tracking-tight leading-snug">
                  CALDIM Engineering Private Limited
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#56616D] mt-0.5 font-normal">
                  Software &amp; Industrial Automation Division
                </p>
              </div>

              {/* Clean Divided Information List */}
              <div className="divide-y divide-[#D9E2EE]">
                
                {/* Address */}
                <div className="py-3.5 sm:py-4 flex items-start gap-3">
                  <MapPin size={16} className="text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] block mb-0.5">
                      Office Address
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-[#27313A] leading-relaxed font-medium">
                      {VERIFIED_OFFICE_ADDRESS}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="py-3.5 sm:py-4 flex items-start gap-3">
                  <Phone size={16} className="text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] block mb-0.5">
                      Telephone Desks
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <a
                        href="tel:+918925862845"
                        className="font-mono text-sm font-bold text-[#27313A] hover:text-[#2563EB] transition-colors w-fit"
                      >
                        +91 8925862845
                      </a>
                      <a
                        href="tel:+914344610637"
                        className="font-mono text-xs font-semibold text-[#56616D] hover:text-[#2563EB] transition-colors w-fit"
                      >
                        +91 4344-610637 (Hosur Facility)
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="py-3.5 sm:py-4 flex items-start gap-3">
                  <Mail size={16} className="text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] block mb-0.5">
                      Direct Email
                    </span>
                    <a
                      href="mailto:support@caldimengg.in"
                      className="font-display text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                    >
                      support@caldimengg.in
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="py-3.5 sm:py-4 flex items-start gap-3">
                  <Clock size={16} className="text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#56616D] block mb-0.5">
                      Working Hours
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-[#27313A] font-medium">
                      Monday – Saturday: 9:00 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Prominent Action Links */}
            <div className="pt-5 border-t border-[#D9E2EE] flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <Button
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                icon="navigation"
                className="flex-1"
                aria-label="Get driving directions to CALDIM Engineering Headquarters"
              >
                Get Directions
              </Button>

              <Button
                href={GOOGLE_MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
                icon="external-link"
                className="flex-1"
                aria-label="View CALDIM Engineering Headquarters on Google Maps"
              >
                View on Google Maps
              </Button>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
