"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Target,
  Eye,
  Award,
  Layers,
  Cpu,
  Cog,
  Zap,
  Clock,
  CheckCircle2,
  Building2,
  MapPin,
} from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";

interface Differentiator {
  code: string;
  icon: React.ElementType;
  title: string;
  description: string;
}

// 5 Consolidated authentic differentiators (Why Enterprises Partner with CALDIM)
const DIFFERENTIATORS: Differentiator[] = [
  {
    code: "01",
    icon: Cog,
    title: "Engineering-First Discipline",
    description:
      "Rooted in manufacturing precision since 2016—deterministic logic, zero-tolerance architectural specifications, and strict typing before execution.",
  },
  {
    code: "02",
    icon: Layers,
    title: "Custom IT & Enterprise Software",
    description:
      "Tailor-made web applications, mobile platforms, and high-concurrency cloud systems designed around actual business workflows rather than generic templates.",
  },
  {
    code: "03",
    icon: Cpu,
    title: "Applied AI & Drawing Automation",
    description:
      "Pragmatic software intelligence for automated engineering drawing OCR (CALMISC), multi-vendor RFQ bidding comparisons (CALBUY), and operational threshold alerting.",
  },
  {
    code: "04",
    icon: Zap,
    title: "Bridging Shop-Floor & Cloud",
    description:
      "Connecting physical machines, sensors, and biometric devices directly to live enterprise cloud databases—eliminating paper logs and spreadsheet chaos.",
  },
  {
    code: "05",
    icon: Clock,
    title: "SLA-Backed Long-Term Reliability",
    description:
      "Agile 2-week delivery sprints, transparent progress reporting, automated CI/CD pipelines, and long-term enterprise maintenance agreements.",
  },
];

const CORE_VALUES = [
  "Precision",
  "Reliability",
  "Technical Excellence",
  "Pragmatic Innovation",
  "Long-Term Partnership",
];

export const AboutSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F8F7F3] border-b border-[#D5D7D7] min-h-[100vh] min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 relative select-none"
    >
      {/* Subtle Ambient Light Warm Ivory & Champagne Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none select-none opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(179, 154, 117, 0.18) 0%, rgba(234, 229, 219, 0.12) 50%, transparent 70%)",
        }}
      />

      <div className="container-caldim relative z-10">
        
        {/* Top Eyebrow & Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-[#D5D7D7]">
          <div>
            <KineticEyebrow delay={0.02} className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#B39A75] bg-[#B39A75]/10 border border-[#B39A75]/25 px-3.5 py-1 rounded-full uppercase">
                [ 01 • ABOUT CALDIM &amp; HERITAGE ]
              </span>
              <span className="hidden sm:inline-block h-px bg-[#D5D7D7] w-8" />
              <span className="font-mono text-[11px] font-bold text-[#27313A] bg-[#EAE5DB] px-2.5 py-0.5 rounded-md">
                FOUNDED 2016
              </span>
            </KineticEyebrow>

            <KineticHeading
              as="h2"
              id="about-heading"
              className="font-display text-[clamp(2.1rem,3.4vw,3.5rem)] font-bold text-[#27313A] tracking-tight leading-[1.14]"
              lines={[
                "Engineering Rigor",
                <span key="about-l2">
                  Meets{" "}
                  <span className="text-[#B39A75]">
                    Software Innovation
                  </span>
                </span>,
              ]}
              baseDelay={0.06}
              staggerDelay={0.09}
            />
          </div>

          <KineticBody
            delay={0.16}
            className="font-body text-sm sm:text-base text-[#46515A] max-w-xl leading-relaxed font-normal"
          >
            Founded in 2016 as a precision engineering company delivering tooling and machinery,
            CALDIM expanded in 2025 with its dedicated Software Division (CALDIM-DAS).
            We bring deterministic logic, architectural rigor, and zero-tolerance precision
            into custom enterprise platforms, applied AI workflows, and scalable cloud systems.
          </KineticBody>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            3-COLUMN EDITORIAL ARCHITECTURAL COMPOSITION
            - Left: Authentic Engineering Photographic Container + Champagne accents
            - Middle: Narrative, Mission, Vision & Core Values
            - Right: Company Statistics, Verified Credentials & 5 Differentiators
        ══════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start mb-10 sm:mb-12">
          
          {/* ── LEFT COLUMN: Authentic Engineering Photograph (~30% / 4 cols) ── */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: CALDIM_EASE }}
              className="relative rounded-2xl overflow-hidden border border-[#D5D7D7] bg-white shadow-xs group aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]"
            >
              <Image
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop"
                alt="CALDIM Precision Industrial Engineering & Digital Systems"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#27313A]/90 via-[#27313A]/30 to-transparent" />

              {/* Champagne Gold Corner Accent */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#27313A]/85 backdrop-blur-xs border border-[#B39A75]/50 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B39A75]" />
                <span className="font-mono text-[10px] font-semibold text-white uppercase tracking-wider">
                  PRECISION TOOLING
                </span>
              </div>

              {/* Photo Caption */}
              <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-xl bg-[#27313A]/90 backdrop-blur-md border border-white/10 text-white">
                <div className="font-display text-xs sm:text-[13px] font-bold text-white mb-0.5">
                  Physical Precision to Enterprise Cloud
                </div>
                <div className="font-mono text-[10.5px] text-[#D5D7D7]">
                  Automotive Lines • Machine Telemetry • AI Workflows
                </div>
              </div>
            </motion.div>

            {/* Hubs Summary Card */}
            <div className="p-4 rounded-xl bg-white border border-[#D5D7D7] flex items-center justify-between text-xs text-[#46515A]">
              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-[#B39A75]" />
                <span className="font-sans font-medium text-[#27313A]">Dual Regional Operations</span>
              </div>
              <span className="font-mono text-[10.5px] text-[#B39A75] font-semibold">Chennai &amp; Hosur</span>
            </div>
          </div>

          {/* ── MIDDLE COLUMN: Narrative, Mission, Vision & Core Values (~40% / 5 cols) ── */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            
            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mission Card */}
              <div className="rounded-xl border border-[#D5D7D7] bg-white p-4.5 shadow-2xs">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#B39A75] mb-1.5">
                  <Target size={14} className="text-[#B39A75]" />
                  <span>Our Mission</span>
                </div>
                <h4 className="font-display text-[15px] font-bold text-[#27313A] mb-1">
                  Operational Excellence
                </h4>
                <p className="font-body text-xs text-[#46515A] leading-relaxed">
                  To engineer deterministic, purpose-built systems that eliminate industrial friction and deliver verified operational ROI.
                </p>
              </div>

              {/* Vision Card */}
              <div className="rounded-xl border border-[#D5D7D7] bg-white p-4.5 shadow-2xs">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#B39A75] mb-1.5">
                  <Eye size={14} className="text-[#B39A75]" />
                  <span>Our Vision</span>
                </div>
                <h4 className="font-display text-[15px] font-bold text-[#27313A] mb-1">
                  Dependable Software
                </h4>
                <p className="font-body text-xs text-[#46515A] leading-relaxed">
                  To establish the benchmark for industrial technology—ensuring digital systems operate with machine-grade reliability.
                </p>
              </div>
            </div>

            {/* Core Values Strip */}
            <div className="p-4.5 rounded-xl bg-white border border-[#D5D7D7] shadow-2xs">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-[#46515A] uppercase mb-2.5">
                Guiding Principles &amp; Values:
              </div>
              <div className="flex flex-wrap gap-2">
                {CORE_VALUES.map((val) => (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F8F7F3] border border-[#D5D7D7] font-mono text-[11px] font-semibold text-[#27313A]"
                  >
                    <CheckCircle2 size={11} className="text-[#B39A75]" />
                    <span>{val}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering Narrative Callout */}
            <div className="p-4.5 rounded-xl bg-[#EAE5DB]/60 border border-[#B39A75]/30">
              <div className="font-mono text-[10.5px] font-bold text-[#B39A75] uppercase tracking-wider mb-1">
                Deterministic Execution
              </div>
              <p className="font-sans text-xs text-[#27313A] leading-relaxed">
                Unlike generic IT agencies, our engineering pedigree means we understand machining tolerances, sensor telemetry, and high-concurrency database integrity before writing a single line of production code.
              </p>
            </div>

          </div>

          {/* ── RIGHT COLUMN: Verified Credentials & 5 Differentiators (~30% / 3 cols) ── */}
          <div className="lg:col-span-3 flex flex-col space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-[#D5D7D7]">
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#27313A]">
                Why Enterprises Choose Us
              </span>
              <span className="font-mono text-[10.5px] text-[#B39A75] font-semibold">
                [ 5 Core Pillars ]
              </span>
            </div>

            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#D5D7D7] rounded-xl p-3 shadow-2xs hover:border-[#B39A75] transition-colors flex items-start gap-2.5 group"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#F8F7F3] border border-[#D5D7D7] text-[#B39A75] group-hover:bg-[#B39A75] group-hover:text-[#27313A] transition-colors flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={14} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <h4 className="font-display text-[12.5px] font-bold text-[#27313A] group-hover:text-[#B39A75] transition-colors tracking-tight truncate">
                        {item.title}
                      </h4>
                      <span className="font-mono text-[9.5px] font-bold text-[#B39A75]">
                        {item.code}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] text-[#46515A] leading-snug line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* ══════════════════════════════════════════════════════════════════
            BOTTOM CORPORATE VERIFICATION BAR
        ══════════════════════════════════════════════════════════════════ */}
        <div className="p-4 rounded-xl bg-white border border-[#D5D7D7] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#46515A] shadow-2xs">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-[#B39A75]" />
            <span><strong className="text-[#27313A]">D-U-N-S®:</strong> 86-039-9952</span>
          </span>
          <span className="hidden sm:inline text-[#D5D7D7]">•</span>
          <span>
            <strong className="text-[#27313A]">GST:</strong> 33AAGCC4916J1ZP
          </span>
          <span className="hidden sm:inline text-[#D5D7D7]">•</span>
          <span>
            <strong className="text-[#27313A]">Offices:</strong> Chennai HQ &amp; Hosur Engineering Center
          </span>
          <Link
            href="/about"
            id="about-learn-more"
            className="inline-flex items-center gap-1 text-[#B39A75] hover:text-[#27313A] font-semibold ml-auto transition-colors"
          >
            <span>Full Company Story</span>
            <ArrowRight size={12} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
