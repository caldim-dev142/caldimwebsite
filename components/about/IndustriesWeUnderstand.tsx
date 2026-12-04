"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CALDIM_EASE, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface IndustryServedItem {
  tag: string;
  name: string;
  role: string;
  description: string;
  imageSrc: string;
}

export const INDUSTRIES_SERVED: IndustryServedItem[] = [
  {
    tag: "IND-01",
    name: "Automotive & Heavy Manufacturing",
    role: "Production Scheduling & Machine Telemetry",
    description:
      "Ensuring zero-loss scrap tracking, assembly-line synchronization, and predictive maintenance schedules across active shop floors.",
    imageSrc: "/images/our work/UI/Engineering & Infrastructure.png",
  },
  {
    tag: "IND-02",
    name: "Construction & Steel Fabrication",
    role: "Project Control & Field Operations",
    description:
      "Connecting structural engineering blueprints with job-site progress tracking, timesheets, and equipment logs in real time.",
    imageSrc: "/images/our work/UI/Engineering Solutions.png",
  },
  {
    tag: "IND-03",
    name: "Procurement & Warehousing Logistics",
    role: "Supply Chain & Multi-Vendor RFQs",
    description:
      "Automating RFQ bid comparison, purchase order execution, spatial bin coordinate allocation, and real-time fleet asset tracking.",
    imageSrc: "/images/our work/UI/Logistics & Warehousing.png",
  },
  {
    tag: "IND-04",
    name: "Specialized Enterprise Commerce",
    role: "Modular Multi-Store Management",
    description:
      "Delivering concurrency-safe checkout, multi-warehouse inventory allocation, and GST-compliant automated invoicing.",
    imageSrc: "/images/our work/UI/Retail & E-commerce.png",
  },
  {
    tag: "IND-05",
    name: "Corporate Operations & Workforce",
    role: "Biometric Timesheets & Audit Ledgers",
    description:
      "Unifying multi-entity corporate treasuries, automated biometric payroll calculations, and statutory governance into audit-ready systems.",
    imageSrc: "/images/our work/UI/Business Applications.png",
  },
];

export const IndustriesWeUnderstand: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-24 sm:py-28 lg:py-36 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Header with Oversized Number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#DCEAFF] tracking-tighter leading-none select-none block mb-2">
              05
            </span>
            <SectionEyebrow className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#56616D] mb-3">
              INDUSTRIES &amp; APPLICATIONS • SECTOR REACH
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="industries-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Industries We Understand.
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between">
            <StaggerText as="div">
              <p className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal mb-4">
                Enterprise software tailored to the real physical constraints of core global sectors.
              </p>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#27313A] hover:text-[#2563EB] transition-colors group"
              >
                <span>View Dedicated Industries Page</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </StaggerText>
          </div>
        </div>

        {/* Editorial Image & Text Split Composition */}
        <div className="space-y-6 sm:space-y-8">
          {INDUSTRIES_SERVED.map((ind, idx) => (
            <motion.div
              key={ind.tag}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: CALDIM_EASE,
              }}
              className="group p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-[#D9E2EE] hover:bg-white hover:border-[#CBD5E1] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Visual Thumbnail (4 cols) */}
                <div className="lg:col-span-4">
                  <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-white border border-[#D9E2EE]">
                    <Image
                      src={ind.imageSrc}
                      alt={ind.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 font-mono text-[10px] font-bold text-[#56616D] border border-[#D9E2EE]">
                      {ind.tag}
                    </div>
                  </div>
                </div>

                {/* Content Narrative (8 cols) */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#56616D] uppercase tracking-wider mb-2">
                      {ind.role}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#27313A] tracking-tight mb-3 group-hover:text-[#17191C] transition-colors">
                      {ind.name}
                    </h3>

                    <p className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal mb-6">
                      {ind.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#D9E2EE]">
                    <span className="font-mono text-xs text-[#56616D]">
                      Mission-Critical Operational Scope
                    </span>
                    <Link
                      href="/industries"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#27313A] hover:text-[#2563EB] transition-colors"
                    >
                      <span>Explore Sector</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
