"use client";

import React, { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { 
  Code2, Smartphone, Brain, Settings2, GitMerge, Cpu, 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";

export interface ServiceCardData {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  gradient: string;
  glowColor: string;
  icon: React.ElementType;
  deliverablesSummary: string;
}

export const SERVICES_DATA: ServiceCardData[] = [
  {
    id: "enterprise",
    number: "01",
    title: "Enterprise Web Applications",
    tagline: "High-speed, secure web portals engineered for scale.",
    description:
      "We architect high-concurrency web platforms with strict type safety and sub-second load times to handle your mission-critical operations.",
    category: "Web Engineering",
    imageSrc: "/images/our%20work/UI/Web%20&%20Digital%20Solutions.png",
    imageAlt: "Enterprise Web Applications and High-Concurrency Client Portals",
    gradient:
      "linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.96) 50%, rgba(15, 23, 42, 0.98) 100%)",
    glowColor: "rgba(56, 189, 248, 0.40)",
    icon: Code2,
    deliverablesSummary: "Custom Executive Dashboards • Secure Portals • High-Throughput APIs",
  },
  {
    id: "mobile",
    number: "02",
    title: "Industrial & Field Mobile Apps",
    tagline: "Offline-first cross-platform apps for field teams.",
    description:
      "Native and cross-platform apps designed for rugged field environments, featuring automatic offline synchronization and hardware integration.",
    category: "Field Operations",
    imageSrc: "/images/our%20work/UI/Automation%20&%20Integration.png",
    imageAlt: "Industrial and Field Mobile Applications in Plant Environment",
    gradient:
      "linear-gradient(180deg, rgba(6, 78, 59, 0.95) 0%, rgba(4, 120, 87, 0.96) 50%, rgba(2, 44, 34, 0.98) 100%)",
    glowColor: "rgba(16, 185, 129, 0.40)",
    icon: Smartphone,
    deliverablesSummary: "Offline Sync Engine • Barcode & RFID • Rugged Tablet Deployments",
  },
  {
    id: "ai",
    number: "03",
    title: "AI & Machine Learning Solutions",
    tagline: "Automated decision engines trained on your data.",
    description:
      "We build custom AI and machine learning models to predict equipment failures, automate document extraction, and query internal SOPs.",
    category: "Intelligence Engine",
    imageSrc: "/images/our%20work/UI/AI%20&%20Intelligent%20Solutions.png",
    imageAlt: "AI and Machine Learning Solutions Analytics Dashboard",
    gradient:
      "linear-gradient(180deg, rgba(49, 46, 129, 0.95) 0%, rgba(67, 56, 202, 0.96) 50%, rgba(30, 27, 75, 0.98) 100%)",
    glowColor: "rgba(139, 92, 246, 0.40)",
    icon: Brain,
    deliverablesSummary: "Predictive Equipment Maintenance • Enterprise LLMs • OCR Ingestion",
  },
  {
    id: "erp",
    number: "04",
    title: "ERP Customization & System Bridges",
    tagline: "Unify your disconnected legacy software systems.",
    description:
      "We engineer custom API bridges and tailored ERP modules to synchronize procurement, inventory, HR, and finance into one unified workflow.",
    category: "System Integration",
    imageSrc: "/images/our%20work/UI/Business%20Applications.png",
    imageAlt: "ERP Customization and Enterprise Business Applications",
    gradient:
      "linear-gradient(180deg, rgba(39, 49, 58, 0.95) 0%, rgba(23, 25, 28, 0.96) 50%, rgba(15, 23, 42, 0.98) 100%)",
    glowColor: "rgba(148, 163, 184, 0.40)",
    icon: Settings2,
    deliverablesSummary: "Custom ERP Modules • Legacy SQL Sync • Automated Reconciliation",
  },
  {
    id: "automation",
    number: "05",
    title: "Workflow & Process Automation",
    tagline: "Turn manual spreadsheets into automated pipelines.",
    description:
      "We replace slow email chains and spreadsheet tracking with automated workflows that manage approvals, trigger alerts, and auto-generate reports.",
    category: "Process Efficiency",
    imageSrc: "/images/our%20work/UI/AI%20Solutions%20&%20Automation.png",
    imageAlt: "Workflow and Process Automation Solutions Interface",
    gradient:
      "linear-gradient(180deg, rgba(14, 116, 144, 0.95) 0%, rgba(8, 145, 178, 0.96) 50%, rgba(8, 51, 68, 0.98) 100%)",
    glowColor: "rgba(6, 182, 212, 0.40)",
    icon: GitMerge,
    deliverablesSummary: "Multi-Tier Approvals • Real-time Alerts • Compliance Reporting",
  },
  {
    id: "engineering",
    number: "06",
    title: "Precision Engineering & Tooling Systems",
    tagline: "Bridging mechanical engineering & software telemetry.",
    description:
      "Special-purpose machinery design, precision tooling fixtures, and shop-floor hardware telemetry integration for automotive and manufacturing plants.",
    category: "Industrial Engineering",
    imageSrc: "/images/our%20work/UI/Engineering%20Solutions.png",
    imageAlt: "Precision Engineering Solutions and Tooling Hardware Integration",
    gradient:
      "linear-gradient(180deg, rgba(120, 53, 15, 0.95) 0%, rgba(180, 83, 9, 0.96) 50%, rgba(69, 26, 3, 0.98) 100%)",
    glowColor: "rgba(245, 158, 11, 0.40)",
    icon: Cpu,
    deliverablesSummary: "Special Purpose Tooling • Machine Telemetry • CAD/CAM Integration",
  },
];

const SHUTTER_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

interface ServiceCardProps {
  service: ServiceCardData;
  index: number;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  shouldReduceMotion: boolean | null;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  isActive,
  onActivate,
  onDeactivate,
  shouldReduceMotion,
}) => {
  const Icon = service.icon;

  // Bottom-to-Top Scroll-triggered reveal variants for the card interior
  const cardInnerRevealVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: 44, // Begins below final visible position
          clipPath: "inset(100% 0% 0% 0%)", // Revealing progressively from bottom to top
        },
    visible: (i: number) => ({
      opacity: 1,
      y: 0, // Smoothly moves upward into position
      clipPath: "inset(0% 0% 0% 0%)", // Unrolls from bottom to top
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.85,
        delay: shouldReduceMotion ? 0 : (i % 3) * 0.12, // Subtle column stagger
        ease: SHUTTER_EASE,
      },
    }),
  };

  // Coordinated text reveal variant
  const textScrollVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.65,
        delay: shouldReduceMotion ? 0 : (i % 3) * 0.12 + 0.18,
        ease: SHUTTER_EASE,
      },
    }),
  };

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="w-full aspect-[16/11]"
    >
      <motion.div
        custom={index}
        variants={cardInnerRevealVariants}
        data-service-card-id={service.id}
        role="button"
        tabIndex={0}
        aria-label={`${service.number} - ${service.title}`}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onClick={() => {
          if (isActive) onDeactivate();
          else onActivate();
        }}
        onFocus={onActivate}
        onBlur={onDeactivate}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (isActive) onDeactivate();
            else onActivate();
          }
        }}
        className="group relative w-full h-full rounded-[14px] overflow-hidden bg-[#0A0D12] border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C] focus-visible:ring-offset-2 transition-shadow duration-300"
      >
        {/* ── 1. Base Service Image (Our Work Layout & Proportions) ── */}
        <Image
          src={service.imageSrc}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="eager"
          className="object-cover object-center select-none"
        />

        {/* ── 2. Resting State Overlay (Visible when shutter is retracted) ── */}
        <div 
          aria-hidden={isActive}
          className={`absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-5 transition-opacity duration-300 pointer-events-none ${
            isActive ? "opacity-0" : "opacity-100"
          }`}
        >
          {/* Top Badges */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-white tracking-widest px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/20 shadow-xs">
              {service.number}
            </span>
            <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold text-[#DCEAFF] uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/15 shadow-xs">
              {service.category}
            </span>
          </div>

          {/* Bottom Scrim & Coordinated Crisp Title and Tagline */}
          <motion.div 
            custom={index}
            variants={textScrollVariants}
            className="relative -mx-4 -mb-4 sm:-mx-5 sm:-mb-5 p-4 sm:p-5 bg-gradient-to-t from-black/95 via-black/75 to-transparent pt-10"
          >
            <h3 
              style={{ color: "#FFFFFF" }}
              className="font-display font-extrabold text-white text-[18px] sm:text-[20px] lg:text-[21px] leading-tight tracking-tight mb-1 drop-shadow-md"
            >
              {service.title}
            </h3>
            <p 
              style={{ color: "rgba(226, 232, 240, 0.95)" }}
              className="font-sans text-xs sm:text-[13px] text-slate-200/90 line-clamp-1 font-normal drop-shadow-sm"
            >
              {service.tagline}
            </p>
          </motion.div>
        </div>

        {/* ── 3. Bottom-to-Top Shutter Reveal Overlay on Hover/Tap ──
            - Smooth vertical shutter unrolling upward from bottom to top
            - Cubic-bezier easing curve (duration: 0.75s)
            - Reverse animation smoothly retracts back down to the bottom
        ── */}
        <div
          aria-hidden={!isActive}
          style={{
            background: service.gradient,
            clipPath: shouldReduceMotion
              ? "none"
              : isActive
              ? "inset(0% 0% 0% 0%)"
              : "inset(100% 0% 0% 0%)", // Reveals upward from bottom
            opacity: shouldReduceMotion ? (isActive ? 1 : 0) : 1,
            transition: shouldReduceMotion
              ? "opacity 0.35s ease"
              : "clip-path 0.75s cubic-bezier(0.25, 1, 0.5, 1)",
            willChange: "clip-path",
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-5 sm:p-6 md:p-7 pointer-events-none"
        >
          {/* Ambient Top Glow Accent matching card color */}
          <div
            aria-hidden="true"
            style={{ background: service.glowColor }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 rounded-full blur-2xl pointer-events-none opacity-60"
          />

          {/* Icon in Rounded Badge */}
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-2.5 sm:mb-3 shadow-sm shrink-0">
            <Icon size={19} className="text-[#FFAD42]" aria-hidden="true" />
          </div>

          {/* Service Title */}
          <h3
            style={{ color: "#FFFFFF" }}
            className="font-display font-bold text-white text-[19px] sm:text-[21px] lg:text-[23px] leading-[1.2] tracking-tight mb-2 max-w-[320px]"
          >
            {service.title}
          </h3>

          {/* Crisp Description */}
          <p
            style={{ color: "rgba(255, 255, 255, 0.92)" }}
            className="font-sans text-[12px] sm:text-[13px] lg:text-[13.5px] text-slate-100/95 leading-[1.52] max-w-[320px] mb-3 font-normal"
          >
            {service.description}
          </p>

          {/* Deliverables Summary Pill */}
          <div className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white/90 font-mono text-[10.5px] sm:text-[11px] leading-tight max-w-[320px] mb-3.5 backdrop-blur-xs">
            {service.deliverablesSummary}
          </div>

          {/* Roadmap Consultation Button with Global Button System */}
          <Button
            href={`/contact?service=${service.id}`}
            variant="light"
            size="sm"
            icon="arrow"
            className="pointer-events-auto"
            aria-label={`Request technical roadmap for ${service.title}`}
          >
            Request Technical Roadmap
          </Button>
        </div>

      </motion.div>
    </motion.div>
  );
};

export const OurServices: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const handleActivate = useCallback((id: string) => {
    setActiveCardId(id);
  }, []);

  const handleDeactivate = useCallback((id: string) => {
    setActiveCardId((current) => (current === id ? null : current));
  }, []);

  // On touch / outside click, reset any active card smoothly
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent | TouchEvent) => {
      const container = document.getElementById("services-grid");
      if (container && !container.contains(e.target as Node)) {
        setActiveCardId(null);
      }
    };
    document.addEventListener("pointerdown", handleGlobalClick);
    return () => {
      document.removeEventListener("pointerdown", handleGlobalClick);
    };
  }, []);

  return (
    <section 
      id="our-services" 
      aria-labelledby="our-services-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12 sm:mb-14 lg:mb-16">
          <SectionEyebrow className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#56616D] bg-[#EDF4FF] border border-[#D9E2EE] px-3.5 py-1.5 rounded-full mb-3.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span>CORE ENGINEERING DISCIPLINES</span>
          </SectionEyebrow>

          <MaskedHeading
            as="h2"
            id="our-services-heading"
            style={{ color: "#27313A" }}
            className="font-display text-[clamp(2.2rem,3.8vw,3.6rem)] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-4"
          >
            Enterprise Engineering Services
          </MaskedHeading>

          <StaggerText className="font-sans text-base sm:text-lg text-[#56616D] leading-relaxed max-w-2xl font-normal">
            Explore our core software disciplines and industrial digital solutions. Every engagement provides full source code ownership, strict type safety, and direct senior architect execution.
          </StaggerText>
        </div>

        {/* ── 3-Column Service Cards Grid (Desktop 3, Tablet 2, Mobile 1) ── */}
        <div
          id="services-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          {SERVICES_DATA.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isActive={activeCardId === service.id}
              onActivate={() => handleActivate(service.id)}
              onDeactivate={() => handleDeactivate(service.id)}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurServices;
