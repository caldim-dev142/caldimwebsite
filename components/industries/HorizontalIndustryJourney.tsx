"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Package,
  HeartPulse,
  ShoppingBag,
  Briefcase,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import { CALDIM_EASE } from "@/components/animations/Animations";

export interface IndustryScene {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  domainName: string;
  imageSrc: string;
  icon: React.ElementType;
  description: string;
  keyCapabilities: string[];
  metrics: { label: string; value: string }[];
  associatedProducts: string[];
}

export const INDUSTRY_SCENES: IndustryScene[] = [
  {
    id: "engineering-infrastructure",
    number: "01",
    title: "Engineering & Infrastructure",
    subtitle: "Heavy Industrial BIM, Fabrication & Raw Material Tracking",
    domainName: "Heavy Engineering & Mega-Project Sites",
    imageSrc: "/images/our work/UI/Engineering & Infrastructure.png",
    icon: Building2,
    description:
      "Bridging structural engineering, heavy fabrication sites, and supply chains through centralized 3D BIM data integration, automated material procurement tracking, and instant digital compliance sign-offs.",
    keyCapabilities: [
      "Centralized Structural BIM Integrations",
      "Automated Raw Material PO Sync",
      "Heavy Equipment GPS Radar & Safety Ledgers",
    ],
    metrics: [
      { label: "Material Waste Reduction", value: "-45%" },
      { label: "Contractor Log Accuracy", value: "100%" },
      { label: "Project Delay Mitigation", value: "+30%" },
    ],
    associatedProducts: ["CALBUY", "CALMISC", "Project Management"],
  },
  {
    id: "logistics-warehousing",
    number: "02",
    title: "Logistics & Warehousing",
    subtitle: "Autonomous Distribution Hubs & Fleet Telematics",
    domainName: "International Distribution Hubs & High-Speed Dock Bays",
    imageSrc: "/images/our work/UI/Logistics & Warehousing.png",
    icon: Package,
    description:
      "Modernizing international fulfillment centers and long-haul shipping corridors with high-precision 3D spatial bin allocation, real-time IoT fleet GPS geofencing, and sub-second barcode intake.",
    keyCapabilities: [
      "IoT Fleet Telematics & GPS Geofencing",
      "3D Spatial Bin & Pallet Coordinate Indexing",
      "Sub-Second Scanner Inbound QR Verification",
    ],
    metrics: [
      { label: "Dock Bay Congestion", value: "-55%" },
      { label: "Tracking Sensor Uptime", value: "99.99%" },
      { label: "Logistics Labor Gain", value: "+40%" },
    ],
    associatedProducts: ["CALTRACK", "Warehouse Management"],
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare",
    subtitle: "Clinical Data Management & Biometric Diagnostics",
    domainName: "Medical Facilities & Advanced Diagnostics Networks",
    imageSrc: "/images/our work/UI/Healthcare.png",
    icon: HeartPulse,
    description:
      "Empowering medical diagnostics, clinical appointment scheduling, and patient health record platforms with secure HIPAA-aligned data processing, automated intake telemetry, and biometric workflow routing.",
    keyCapabilities: [
      "Biometric Diagnostic & Derm Analysis",
      "Automated Clinical Intake & Scheduling",
      "Encrypted Patient Data Ledger Verification",
    ],
    metrics: [
      { label: "Compliance & Safety Gate", value: "100%" },
      { label: "Intake Automation Velocity", value: "+65%" },
      { label: "Diagnostic Processing Latency", value: "<12ms" },
    ],
    associatedProducts: ["AI Beauty Consultant", "CALEMS"],
  },
  {
    id: "retail-ecommerce",
    number: "04",
    title: "Retail & E-commerce",
    subtitle: "Omnichannel SKU Synchronization & Neural Stock Forecasting",
    domainName: "High-Volume SKU Catalogs & Multichannel Fulfillment Centers",
    imageSrc: "/images/our work/UI/Retail & E-commerce.png",
    icon: ShoppingBag,
    description:
      "Harmonizing online e-commerce storefronts with physical fulfillment warehouses through real-time multichannel inventory synchronization, AI-powered sales velocity forecasting, and rapid pick-and-pack routing.",
    keyCapabilities: [
      "Multichannel Storefront & POS Ingestion",
      "Neural AI Trend & Sales Velocity Forecasting",
      "High-Speed Barcode Picking & Replenishment",
    ],
    metrics: [
      { label: "Stockout & Backorder Rate", value: "-76%" },
      { label: "Warehouse Picking Velocity", value: "+3x" },
      { label: "Forecast Model Accuracy", value: "94.8%" },
    ],
    associatedProducts: ["CALBUY", "Warehouse Management"],
  },
  {
    id: "enterprise-corporate",
    number: "05",
    title: "Enterprise & Corporate",
    subtitle: "Workforce Intelligence, Automated Payroll & Financial Ledgers",
    domainName: "Global Corporate Treasuries & Multi-Entity Ledger Networks",
    imageSrc: "/images/our work/UI/Business Applications.png",
    icon: Briefcase,
    description:
      "Unifying human capital management, automated timesheet-to-payroll calculations, and enterprise resource governance into zero-drift, audit-ready operational systems across multi-entity corporations.",
    keyCapabilities: [
      "Automated Biometric Timesheet & Payroll Ledger",
      "AI Resume Parsing & Candidate Scoring (>85%)",
      "Multi-Entity Statutory Audit Governance",
    ],
    metrics: [
      { label: "Payroll Calculation Accuracy", value: "100%" },
      { label: "Statutory Audit Prep Time", value: "-90%" },
      { label: "Zero-Drift System Uptime", value: "99.99%" },
    ],
    associatedProducts: ["CALTIMS", "CALRIMS", "CALEMS"],
  },
];

export const HorizontalIndustryJourney: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollDistance, setScrollDistance] = useState<number>(0);
  const totalScenes = INDUSTRY_SCENES.length;

  // Measure exact center-to-center shift distance to align each scene perfectly
  useEffect(() => {
    const updateMetrics = () => {
      if (trackRef.current && trackRef.current.children.length >= 2) {
        const card1 = trackRef.current.children[0] as HTMLElement;
        const card2 = trackRef.current.children[1] as HTMLElement;
        const step = card2.offsetLeft - card1.offsetLeft;
        setScrollDistance(step * (totalScenes - 1));
      }
    };
    updateMetrics();
    const timer = setTimeout(updateMetrics, 400);
    window.addEventListener("resize", updateMetrics);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateMetrics);
    };
  }, [totalScenes]);

  // Scroll Progress across the 400vh track on desktop
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  // Transform 0 to 1 scroll progress into pixel shift across all 5 scenes
  const xTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -scrollDistance]
  );

  // Smooth progress bar calculation
  const progressWidth = useTransform(
    scrollYProgress,
    [0, 1],
    ["20%", "100%"]
  );

  // Sync active index for navigation indicator to match the currently centered scene
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const rawIndex = Math.min(totalScenes - 1, Math.round(latest * (totalScenes - 1)));
    setActiveIndex(rawIndex);
  });

  // Smooth programmatic scroll when clicking Prev/Next buttons
  const scrollToScene = useCallback((index: number) => {
    if (!scrollContainerRef.current) return;
    const containerTop = scrollContainerRef.current.offsetTop;
    const containerHeight = scrollContainerRef.current.offsetHeight;
    const windowHeight = window.innerHeight;
    const scrollableRange = containerHeight - windowHeight;

    const targetFraction = index / (totalScenes - 1);
    const targetY = containerTop + targetFraction * scrollableRange;

    window.scrollTo({
      top: targetY,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [totalScenes, shouldReduceMotion]);

  // Keyboard navigation when user presses ArrowLeft / ArrowRight
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (activeIndex < totalScenes - 1) scrollToScene(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (activeIndex > 0) scrollToScene(activeIndex - 1);
    }
  }, [activeIndex, totalScenes, scrollToScene]);

  return (
    <section
      id="horizontal-journey"
      ref={scrollContainerRef}
      aria-label="Horizontal Industry Journey"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative w-full overflow-x-clip bg-[#FFFFFF] border-b border-[#D9E2EE] md:h-[400vh] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
    >
      {/* ────────────────────────────────────────────────────────── */}
      {/* DESKTOP & TABLET: Pinned Sticky Horizontal Track            */}
      {/* ────────────────────────────────────────────────────────── */}
      <div className="hidden md:block sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle Brand Background Glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#EDF4FF]/60 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#DCEAFF]/40 rounded-full blur-[120px] pointer-events-none" />

        {/* ── Top Journey Control & Status Bar (Positioned beneath floating navbar) ── */}
        <div className="absolute top-20 sm:top-24 inset-x-0 z-30 px-6 sm:px-10 lg:px-16 flex items-center justify-between pointer-events-none">
          {/* Section Indicator */}
          <div className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#D9E2EE] text-xs font-mono font-bold text-[#17191C] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span>HORIZONTAL INDUSTRY JOURNEY</span>
          </div>

          {/* Interactive Progress Bar & Pagination Controls */}
          <div className="pointer-events-auto flex items-center gap-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-[#D9E2EE] shadow-sm">
            {/* Numeric Progress Counter */}
            <div className="font-mono text-xs font-bold text-[#29272B] flex items-center gap-1.5 min-w-[70px]">
              <span className="text-[#29272B]">0{activeIndex + 1}</span>
              <span className="text-[#94A3B8]">/</span>
              <span>0{totalScenes}</span>
            </div>

            {/* Progress Track Line */}
            <div className="w-24 sm:w-32 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
              <motion.div
                style={{ width: shouldReduceMotion ? `${(activeIndex + 1) * 20}%` : progressWidth }}
                className="h-full bg-[#2563EB] rounded-full"
              />
            </div>

            {/* Step Jump Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollToScene(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous Industry"
                className="w-8 h-8 rounded-lg border border-[#D9E2EE] bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[#17191C] transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
              </button>
              <button
                type="button"
                onClick={() => scrollToScene(Math.min(totalScenes - 1, activeIndex + 1))}
                disabled={activeIndex === totalScenes - 1}
                aria-label="Next Industry"
                className="w-8 h-8 rounded-lg border border-[#D9E2EE] bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[#17191C] transition-colors cursor-pointer"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Main Horizontal Sliding Track ── */}
        <div className="h-full flex items-center pt-16">
          <motion.div
            ref={trackRef}
            style={
              shouldReduceMotion
                ? {
                    paddingLeft: "max(24px, calc((100vw - min(82vw, 1240px)) / 2))",
                    paddingRight: "max(24px, calc((100vw - min(82vw, 1240px)) / 2))",
                  }
                : {
                    x: xTranslate,
                    paddingLeft: "max(24px, calc((100vw - min(82vw, 1240px)) / 2))",
                    paddingRight: "max(24px, calc((100vw - min(82vw, 1240px)) / 2))",
                  }
            }
            className="flex items-center gap-8 lg:gap-12 will-change-transform"
          >
            {INDUSTRY_SCENES.map((scene, idx) => {
              const Icon = scene.icon;
              const isCurrent = idx === activeIndex;

              return (
                <div
                  key={scene.id}
                  id={`scene-${scene.id}`}
                  className="w-[84vw] lg:w-[82vw] max-w-[1240px] shrink-0"
                >
                  {/* Large Photographic Industry Panel */}
                  <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#D9E2EE] shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10 transition-all duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      
                      {/* Left Side: Large Industry Photography (6 cols) */}
                      <div className="lg:col-span-6 relative">
                        <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-[#D9E2EE] shadow-md group">
                          <Image
                            src={scene.imageSrc}
                            alt={scene.title}
                            fill
                            priority
                            unoptimized
                            sizes="(max-width: 1024px) 80vw, 42vw"
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                          {/* Soft Vignette Overlay */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none"
                          />

                          {/* Scene Order Badge */}
                          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#D9E2EE] text-xs font-mono font-bold text-[#17191C] shadow-sm flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                            <span>SECTOR {scene.number}</span>
                          </div>

                          {/* Domain Pill on Image Bottom */}
                          <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between text-xs font-mono text-white/90">
                            <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 truncate">
                              {scene.domainName}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Side: Editorial Content & Typography (6 cols) */}
                      <div className="lg:col-span-6 flex flex-col justify-between">
                        <div>
                          {/* Top Meta: Icon + Subtitle */}
                          <div className="flex items-center gap-2.5 mb-2.5">
                            <div className="w-9 h-9 rounded-xl bg-[#F3F7FC] border border-[#E2EAF4] flex items-center justify-center text-[#49434B] shrink-0">
                              <Icon size={18} aria-hidden="true" />
                            </div>
                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#76675F]">
                              {scene.subtitle}
                            </span>
                          </div>

                          {/* Main Industry Title */}
                          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#29272B] tracking-tight leading-tight mb-4">
                            {scene.title}
                          </h3>

                          {/* Description */}
                          <p className="font-sans text-xs sm:text-sm text-[#625D63] leading-relaxed mb-6 font-normal">
                            {scene.description}
                          </p>

                          {/* Key Capabilities List */}
                          <div className="space-y-2 mb-6">
                            <span className="font-mono text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                              Verified Architecture Capabilities
                            </span>
                            {scene.keyCapabilities.map((cap, cIdx) => (
                              <div
                                key={cIdx}
                                className="flex items-center gap-2 text-xs sm:text-[13px] font-sans font-medium text-[#29272B]"
                              >
                                <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                                <span>{cap}</span>
                              </div>
                            ))}
                          </div>

                          {/* Key Metrics Chips */}
                          <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-[#F1F5F9] mb-6">
                            {scene.metrics.map((m, mIdx) => (
                              <div
                                key={mIdx}
                                className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] text-center"
                              >
                                <div className="font-mono text-base sm:text-lg font-bold text-[#29272B]">
                                  {m.value}
                                </div>
                                <div className="font-mono text-[9px] text-[#76675F] uppercase tracking-tight truncate mt-0.5">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Action Strip: Associated Products & Contact Link */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D9E2EE]">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-mono text-[10px] text-slate-400 uppercase font-semibold">
                              Engines:
                            </span>
                            {scene.associatedProducts.map((p, pIdx) => (
                              <span
                                key={pIdx}
                                className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#F3F7FC] border border-[#E2EAF4] text-[#49434B] font-semibold"
                              >
                                {p}
                              </span>
                            ))}
                          </div>

                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#49434B] hover:text-[#29272B] font-mono group/link cursor-pointer"
                          >
                            <span>Consult on {scene.title.split("&")[0].trim()}</span>
                            <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────── */}
      {/* MOBILE ONLY: Touch-Friendly Responsive Card Sequence       */}
      {/* ────────────────────────────────────────────────────────── */}
      <div className="block md:hidden px-4 py-12 space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D9E2EE] text-xs font-mono font-bold text-[#17191C] shadow-2xs mb-2">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          <span>5 INDUSTRY VERTICALS</span>
        </div>

        {INDUSTRY_SCENES.map((scene) => {
          const Icon = scene.icon;
          return (
            <div
              key={scene.id}
              className="rounded-2xl bg-[#FFFFFF] border border-[#D9E2EE] shadow-md overflow-hidden p-5"
            >
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-[#D9E2EE] mb-4">
                <Image
                  src={scene.imageSrc}
                  alt={scene.title}
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 font-mono text-[10px] font-bold text-[#17191C]">
                  0{scene.number}
                </div>
              </div>

              <div className="flex items-center gap-2 mb-1.5">
                <Icon size={16} className="text-[#49434B]" />
                <span className="font-mono text-[10px] font-bold uppercase text-[#76675F]">
                  {scene.subtitle}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#29272B] mb-2">
                {scene.title}
              </h3>

              <p className="font-sans text-xs text-[#625D63] leading-relaxed mb-4">
                {scene.description}
              </p>

              <div className="space-y-1.5 mb-4">
                {scene.keyCapabilities.map((cap, cIdx) => (
                  <div key={cIdx} className="flex items-center gap-2 text-xs text-[#29272B]">
                    <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#F1F5F9] mb-4">
                {scene.metrics.map((m, mIdx) => (
                  <div key={mIdx} className="p-2 rounded-lg bg-[#F8FAFC] border border-[#D9E2EE] text-center">
                    <div className="font-mono text-sm font-bold text-[#29272B]">{m.value}</div>
                    <div className="font-mono text-[8px] text-[#76675F] truncate mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold"
              >
                <span>Request Consultation</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HorizontalIndustryJourney;
