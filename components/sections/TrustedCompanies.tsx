"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Clock,
  Zap,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

export interface TrustedCompaniesProps {
  className?: string;
}

interface CompanyItem {
  name: string;
  logo: string;
  category: string;
  width: number;
  height: number;
  alt: string;
}

const COMPANIES: CompanyItem[] = [
  {
    name: "Steel Fab Enterprises",
    logo: "/clients/steel%20fab%20img.png",
    category: "Industrial Fabrication",
    width: 180,
    height: 70,
    alt: "Steel Fab Enterprises logo",
  },
  {
    name: "Servotech",
    logo: "/clients/servotech%20img.png",
    category: "Engineering Systems",
    width: 180,
    height: 70,
    alt: "Servotech logo",
  },
  {
    name: "Shangrila Engineers",
    logo: "/clients/shangrillaimg.png",
    category: "Precision Manufacturing",
    width: 180,
    height: 70,
    alt: "Shangrila Engineers logo",
  },
  {
    name: "Voomet",
    logo: "/clients/voomet.png",
    category: "Mobility & Fleet Tech",
    width: 180,
    height: 70,
    alt: "Voomet logo",
  },
  {
    name: "TVS",
    logo: "/clients/tvs.jpg",
    category: "Automotive & Mobility",
    width: 200,
    height: 80,
    alt: "TVS brand emblem",
  },
];

const CREDENTIALS = [
  {
    icon: Zap,
    metric: "100+",
    label: "Production Deployments",
    desc: "Mission-critical systems & telemetry workflows live in production",
  },
  {
    icon: ShieldCheck,
    metric: "ISO Aligned",
    label: "Quality & Security",
    desc: "Rigorous standards governing software architecture and confidential IP",
  },
  {
    icon: Clock,
    metric: "99.98%",
    label: "Platform SLA Uptime",
    desc: "High-availability multi-region cloud uptime and active monitoring",
  },
  {
    icon: Building2,
    metric: "D-U-N-S®",
    label: "86-039-9952 Verified",
    desc: "Officially registered global enterprise entity for institutional engagements",
  },
];

export const TrustedCompanies: React.FC<TrustedCompaniesProps> = ({
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleImageError = (name: string) => {
    setFailedImages((prev) => new Set(prev).add(name));
  };

  return (
    <section
      id="trusted-companies"
      aria-labelledby="trusted-companies-heading"
      className={`relative z-30 w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] text-[#17191C] overflow-hidden select-none ${className}`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E2E8F0] mb-12 sm:mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-xs font-mono text-[#17191C] font-semibold uppercase tracking-wider mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              INDUSTRY PARTNERS &amp; COLLABORATIONS
            </div>

            <h2
              id="trusted-companies-heading"
              style={{ color: "#17191C" }}
              className="font-display text-[clamp(2.1rem,3.4vw,3.2rem)] font-extrabold tracking-tight leading-[1.14] mb-3"
            >
              Trusted by Industry Leaders
            </h2>

            <p className="font-sans text-sm sm:text-[15px] text-[#56616D] leading-relaxed max-w-xl font-normal">
              From precision manufacturing to automotive platforms, forward-thinking enterprises rely on CALDIM for mission-critical software, applied AI, and deterministic engineering.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 font-mono text-xs text-[#64748B] shrink-0 pb-1">
            <CheckCircle2 size={15} className="text-emerald-600" />
            <span>VERIFIED ENTERPRISE ENGAGEMENTS</span>
          </div>
        </div>

        {/* ── 5-Column Grid: Verified Client Logos ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 mb-12 sm:mb-14">
          {COMPANIES.map((company, idx) => (
            <motion.div
              key={company.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative rounded-2xl p-5 sm:p-6 bg-[#F8FAFC] border border-[#E2E8F0] shadow-2xs hover:border-[#17191C]/30 hover:bg-white hover:shadow-md transition-all duration-200 flex flex-col justify-between items-center text-center min-h-[140px] sm:min-h-[155px]"
            >
              <div className="w-full flex-1 flex items-center justify-center p-2">
                {failedImages.has(company.name) ? (
                  <span className="font-display font-bold text-sm sm:text-base text-[#17191C]">
                    {company.name}
                  </span>
                ) : (
                  <img
                    src={company.logo}
                    alt={company.alt}
                    className="max-h-12 sm:max-h-14 w-auto object-contain transition-all duration-300 filter-none opacity-100 group-hover:scale-105"
                    onError={() => handleImageError(company.name)}
                  />
                )}
              </div>

              <div className="w-full pt-3 border-t border-[#E2E8F0]/80 flex items-center justify-between">
                <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold text-[#64748B] truncate">
                  {company.category}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── 4 Enterprise Credentials Strip ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-8 border-t border-[#E2E8F0]">
          {CREDENTIALS.map((cred) => {
            const Icon = cred.icon;
            return (
              <div
                key={cred.label}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-2xs hover:border-[#17191C]/20 hover:bg-white transition-all duration-200 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#17191C] shrink-0 shadow-2xs">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="font-display text-base font-extrabold text-[#17191C]">
                      {cred.metric}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#64748B] uppercase">
                      {cred.label}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-[#56616D] leading-relaxed">
                    {cred.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default TrustedCompanies;
