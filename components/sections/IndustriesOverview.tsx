"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Factory,
  Car,
  ShoppingBag,
  ArrowRight,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { CircularRevealButton } from "../shared/CircularRevealButton";

const CALDIM_EASE = [0.16, 1, 0.3, 1] as const;

interface IndustryCard {
  id: string;
  code: string;
  icon: React.ElementType;
  title: string;
  domain: string;
  description: string;
  keyCapability: string;
  href: string;
}

const SECTOR_CARDS: IndustryCard[] = [
  {
    id: "construction",
    code: "01",
    icon: Building2,
    title: "Construction & Heavy Fabrication",
    domain: "BIM Coordination & Material Tracking",
    description:
      "Automating structural steel estimation, heavy material supply chain routing, and timestamped digital job-site compliance ledgers.",
    keyCapability: "BIM Extraction & Material Waste Reduction",
    href: "/industries#construction",
  },
  {
    id: "manufacturing",
    code: "02",
    icon: Factory,
    title: "Plant Manufacturing & Discrete Assembly",
    domain: "Floor Telemetry & OEE Synchronization",
    description:
      "Direct PLC IoT sensor ingestion, live overall equipment effectiveness monitors, and automated shift-to-shift handover verification.",
    keyCapability: "Machine Telemetry & Downtime Mitigation",
    href: "/industries#manufacturing",
  },
  {
    id: "automotive",
    code: "03",
    icon: Car,
    title: "Automotive & Tier-1 Suppliers",
    domain: "Just-In-Time Assembly & Parts Radar",
    description:
      "Multi-tier supplier PO governance, transit fleet GPS radar, and synchronized barcode parts indexing across high-speed assembly bays.",
    keyCapability: "Supply Chain Radar & Assembly Yield Sync",
    href: "/industries#automotive",
  },
  {
    id: "commerce",
    code: "04",
    icon: ShoppingBag,
    title: "Enterprise Commerce & Logistics",
    domain: "Multi-Store Ledgers & Tax Invoicing",
    description:
      "Concurrency-safe stock allocation, multi-warehouse fulfillment, automated Indian GST invoicing, and real-time transit SLA verification.",
    keyCapability: "Atomic Inventory & GST Compliance Ledgers",
    href: "/industries",
  },
];

export const IndustriesOverview: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-[#FFFFFF] border-b border-[#D9E2EE] min-h-[90vh] flex flex-col justify-center py-20 sm:py-24 lg:py-28 relative z-40 select-none text-[#17191C]"
    >
      <div className="w-full max-w-[1780px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative z-10">
        
        {/* ── Section Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#D9E2EE]">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#17191C] bg-[#EDF4FF] border border-[#D9E2EE] px-3.5 py-1 rounded-full uppercase">
                [ 05 • INDUSTRIES WE UNDERSTAND ]
              </span>
              <span className="hidden sm:inline-block h-px bg-[#D9E2EE] w-8" />
              <span className="font-mono text-[11px] font-bold text-[#27313A] bg-[#DCEAFF] px-2.5 py-0.5 rounded-md">
                MISSION-CRITICAL VERTICALS
              </span>
            </div>

            <h2
              id="industries-heading"
              className="font-display text-[clamp(2.1rem,3.4vw,3.5rem)] font-bold text-[#17191C] tracking-tight leading-[1.14]"
            >
              Engineered For Real-World{" "}
              <span className="text-[#27313A] block sm:inline">
                Industrial Operations
              </span>
            </h2>
          </div>

          <p className="font-body text-sm sm:text-[15px] text-[#56616D] max-w-xl leading-relaxed font-normal">
            We don&apos;t build generic software for hypothetical scenarios. Our platforms are purpose-built
            around the physical operational realities of modern factory floors, multi-tier supply chains,
            and high-precision engineering environments.
          </p>
        </div>

        {/* ── 4 Distinct Industry Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {SECTOR_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: CALDIM_EASE,
                }}
                className="bg-[#EDF4FF]/50 border border-[#D9E2EE] rounded-2xl p-6 shadow-xs hover:bg-[#EDF4FF] hover:border-[#17191C]/30 hover:shadow-[0_8px_24px_rgba(23,25,28,0.06)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar with Icon & Code */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#D9E2EE] text-[#17191C] group-hover:bg-[#17191C] group-hover:text-white group-hover:border-[#17191C] transition-colors flex items-center justify-center shrink-0">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#17191C] bg-white border border-[#D9E2EE] px-2 py-0.5 rounded-md">
                      {card.code}
                    </span>
                  </div>

                  {/* Title & Domain Tag */}
                  <h3 className="font-display text-base sm:text-[17px] font-bold text-[#17191C] tracking-tight mb-1">
                    {card.title}
                  </h3>
                  <div className="font-mono text-[10.5px] font-semibold text-[#56616D] uppercase tracking-wider mb-3">
                    {card.domain}
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed mb-4">
                    {card.description}
                  </p>
                </div>

                {/* Micro Key Capability Tag & Direct Link */}
                <div className="pt-3.5 border-t border-[#D9E2EE]">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#56616D] mb-3">
                    <CheckCircle2 size={12} className="text-[#17191C] shrink-0" />
                    <span className="truncate">{card.keyCapability}</span>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 font-sans text-xs font-bold text-[#17191C] hover:text-[#27313A] transition-colors"
                    aria-label={`Explore ${card.title} solutions`}
                  >
                    <span>View Architecture</span>
                    <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Global Bottom Cross-Link Bar ── */}
        <div className="p-5 rounded-2xl bg-[#EDF4FF] border border-[#D9E2EE] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <p className="font-body text-xs sm:text-[13px] text-[#56616D] text-center sm:text-left">
            Need an enterprise system tailored to your specific plant setup, machine protocols, or regulatory framework?
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <CircularRevealButton
              href="/industries"
              id="industries-view-all"
              variant="primary"
              icon="arrow"
              size="md"
              className="bg-[#17191C] hover:bg-[#27313A] text-white font-semibold border-none shadow-[0_4px_16px_rgba(23,25,28,0.20)]"
              aria-label="View full industries catalogue"
            >
              VIEW FULL INDUSTRIES CATALOGUE
            </CircularRevealButton>
          </div>
        </div>

      </div>
    </section>
  );
};

export default IndustriesOverview;
