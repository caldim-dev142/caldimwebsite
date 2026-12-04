"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Brain,
  Settings2,
  GitMerge,
  Layers,
  BarChart,
  Palette,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Cog,
  Cpu,
} from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

interface ServiceItem {
  id: string;
  icon: React.ElementType;
  title: string;
  whatItDoes: string;
  problemSolved: string;
  businessApplication: string;
  href: string;
}

interface ServiceDomain {
  domain: string;
  subtitle: string;
  services: ServiceItem[];
}

const SERVICE_DOMAINS: ServiceDomain[] = [
  {
    domain: "Engineering & Industrial Services",
    subtitle: "Precision tooling, machine telemetry & plant-floor digitization",
    services: [
      {
        id: "telemetry",
        icon: Cpu,
        title: "Industrial Telemetry & Equipment Monitoring",
        whatItDoes: "Shop-floor equipment telemetry, machine runtime monitoring, and IoT data pipelines.",
        problemSolved: "Eliminates manual clipboard tracking and blind spots in operational equipment runtime.",
        businessApplication: "Demonstrated in CALTRACK: runtime logging, shift logs, and operational telemetry integration.",
        href: "/services",
      },
      {
        id: "tooling",
        icon: Cog,
        title: "Precision Tooling & Equipment Engineering",
        whatItDoes: "Special purpose machinery design, precision fixtures, and tooling integration.",
        problemSolved: "Resolves manufacturing tolerances and mechanical assembly bottlenecks.",
        businessApplication: "Automotive supplier lines, CNC tooling, and fabrication fixtures.",
        href: "/services",
      },
      {
        id: "plant",
        icon: Settings2,
        title: "Plant-Floor Digital Conversion",
        whatItDoes: "Digital workflow conversion replacing manual paper travelers with digital shop-floor consoles.",
        problemSolved: "Stops production delays caused by lost paperwork, manual routing, and stock mismatches.",
        businessApplication: "Operator work instruction terminals, digital travelers, and dispatch tracking.",
        href: "/services",
      },
    ],
  },
  {
    domain: "Enterprise IT & Custom Software",
    subtitle: "Full-stack web portals, mobile apps & cloud microservices",
    services: [
      {
        id: "web",
        icon: Code2,
        title: "Custom Enterprise Software & Portals",
        whatItDoes: "Mission-critical web applications, client portals, and responsive enterprise dashboards.",
        problemSolved: "Replaces slow, fragmented legacy tools with high-concurrency cloud systems.",
        businessApplication: "Executive command consoles, vendor portals, and real-time operational monitors.",
        href: "/services#enterprise",
      },
      {
        id: "mobile",
        icon: Smartphone,
        title: "Custom Mobile Application Development",
        whatItDoes: "Bespoke iOS and Android mobile applications engineered for field operations and enterprise integration.",
        problemSolved: "Eliminates field disconnects with offline-capable workflows and barcode scanner integration.",
        businessApplication: "Custom client projects: field service logs, mobile inventory inspection, and dispatch checklists.",
        href: "/services#mobile",
      },
      {
        id: "cloud",
        icon: Layers,
        title: "High-Throughput APIs & Cloud Architecture",
        whatItDoes: "RESTful microservices, event-driven pipelines, and relational database architecture.",
        problemSolved: "Prevents system latency and data lockouts during concurrent enterprise peaks.",
        businessApplication: "Central integration hubs connecting operational databases and third-party APIs.",
        href: "/services#api",
      },
    ],
  },
  {
    domain: "Applied AI & Intelligent Automation",
    subtitle: "Drawing OCR pipelines, procurement comparisons & rules-based alerting",
    services: [
      {
        id: "ocr",
        icon: Brain,
        title: "Engineering Drawing OCR & BOM Ingest (CALMISC)",
        whatItDoes: "AI-assisted extraction of dimensions, title blocks, and structural steel components from PDF blueprints.",
        problemSolved: "Eliminates hours of manual data entry from engineering drawings into estimation spreadsheets.",
        businessApplication: "Demonstrated in CALMISC: automated structural BOM takeoff and bid preparation.",
        href: "/services#ai",
      },
      {
        id: "rfq",
        icon: GitMerge,
        title: "Intelligent RFQ & Vendor Comparison (CALBUY)",
        whatItDoes: "Multi-vendor quote normalization, price variance analysis, and bidding comparison matrices.",
        problemSolved: "Removes weeks of manual quote comparison and identifies hidden supplier cost variances.",
        businessApplication: "Demonstrated in CALBUY: procurement quote evaluation and automated PO routing.",
        href: "/services#ai",
      },
      {
        id: "vision",
        icon: BarChart,
        title: "Rules-Based Telemetry & Operational Alerting",
        whatItDoes: "Threshold monitoring, automated maintenance alerts, and operational trend analytics.",
        problemSolved: "Prevents unexpected machine downtime through proactive threshold alerts and scheduled service logs.",
        businessApplication: "Demonstrated in CALTRACK: real-time telemetry threshold triggers and operational alerts.",
        href: "/services#ai",
      },
    ],
  },
];

export const ServicesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeDomain, setActiveDomain] = React.useState<string>("all");

  const filteredDomains =
    activeDomain === "all"
      ? SERVICE_DOMAINS
      : SERVICE_DOMAINS.filter((d) => d.domain === activeDomain);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-40 bg-[#FFFFFF] text-[#17191C] min-h-[90vh] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24 lg:pb-28 select-none shadow-[0_-20px_50px_rgba(23,25,28,0.06)]"
    >
      {/* Soft Ambient Precision Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      >
        <div
          className="absolute -top-32 right-1/4 w-[600px] h-[600px] rounded-full opacity-25 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(220, 234, 255, 0.4) 0%, rgba(39, 49, 58, 0.04) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-10 -left-32 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(220, 234, 255, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* Section Header with Kinetic Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D9E2EE] mb-7 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#17191C] mb-2.5 bg-[#EDF4FF] px-3.5 py-1.5 rounded-full border border-[#D9E2EE]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#17191C] shrink-0"
              />
              <span>03 • CORE SERVICES &amp; PRACTICES</span>
            </div>

            <h2
              id="services-heading"
              className="font-display text-[clamp(2rem,3.2vw,3.25rem)] font-bold text-[#17191C] tracking-[-0.015em] leading-[1.16]"
            >
              Full-Stack Digital{" "}
              <span className="text-[#27313A] block sm:inline">
                Capabilities
              </span>
            </h2>
          </div>

          <p className="font-body text-[clamp(1rem,0.3vw+0.925rem,1.125rem)] font-normal text-[#56616D] max-w-md leading-[1.5] tracking-normal">
            Engineering mission-critical digital systems from requirements through production
            with deterministic discipline, zero technical debt, and measurable business outcomes.
          </p>
        </div>

        {/* Domain Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter services by domain"
          className="flex flex-wrap items-center gap-2 mb-7 sm:mb-8"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeDomain === "all"}
            onClick={() => setActiveDomain("all")}
            className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold tracking-normal transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C] ${
              activeDomain === "all"
                ? "bg-[#17191C] border border-[#17191C] text-white shadow-xs"
                : "bg-white border border-[#D9E2EE] text-[#56616D] hover:text-[#17191C] hover:border-[#17191C]/40 hover:bg-[#EDF4FF]"
            }`}
          >
            All Practices (9)
          </button>
          {SERVICE_DOMAINS.map((domain) => {
            const isSelected = activeDomain === domain.domain;
            return (
              <button
                key={domain.domain}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveDomain(domain.domain)}
                className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold tracking-normal transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C] ${
                  isSelected
                    ? "bg-[#17191C] border border-[#17191C] text-white shadow-xs"
                    : "bg-white border border-[#D9E2EE] text-[#56616D] hover:text-[#17191C] hover:border-[#17191C]/40 hover:bg-[#EDF4FF]"
                }`}
              >
                {domain.domain.split(" ")[0]} ({domain.services.length})
              </button>
            );
          })}
        </div>

        {/* 3 Structured Enterprise Domains */}
        <div
          id="services-grid"
          className={`grid gap-5 sm:gap-6 items-stretch ${
            activeDomain === "all"
              ? "grid-cols-1 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {filteredDomains.map((domain, domainIndex) => (
            <motion.div
              key={domain.domain}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.35,
                      delay: domainIndex * 0.08,
                      ease: CALDIM_EASE,
                    }
              }
              className={`bg-white border border-[#D9E2EE] rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-[#17191C]/40 transition-all duration-200 ${
                activeDomain !== "all" ? "w-full" : ""
              }`}
            >
              <div>
                {/* Domain Header */}
                <div className="pb-3 mb-3.5 border-b border-[#D9E2EE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#17191C] tracking-tight">
                      {domain.domain}
                    </h3>
                    <p className="font-body text-[11.5px] text-[#56616D]">
                      {domain.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[9.5px] font-bold text-[#17191C] bg-[#EDF4FF] border border-[#D9E2EE] px-2 py-0.5 rounded-full shrink-0 self-start sm:self-auto">
                    {domain.services.length} Specialized Practices
                  </span>
                </div>

                {/* Services Cards */}
                <div
                  className={`gap-3.5 ${
                    activeDomain === "all"
                      ? "flex flex-col space-y-3.5"
                      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {domain.services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <div
                        key={service.id}
                        className="group/item rounded-xl p-3.5 bg-[#EDF4FF]/50 border border-[#D9E2EE] hover:border-[#17191C]/40 hover:bg-[#EDF4FF] hover:shadow-xs transition-all duration-150 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start gap-2.5 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-white border border-[#D9E2EE] flex items-center justify-center text-[#17191C] group-hover/item:bg-[#17191C] group-hover/item:text-white group-hover/item:border-transparent transition-all duration-150 shrink-0 mt-0.5 shadow-2xs">
                              <Icon size={16} aria-hidden="true" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-display text-[13.5px] font-bold text-[#17191C] group-hover/item:text-[#27313A] transition-colors leading-snug">
                                {service.title}
                              </h4>
                              <p className="font-body text-[11.5px] text-[#56616D] leading-relaxed mt-0.5 font-normal">
                                {service.whatItDoes}
                              </p>
                            </div>
                          </div>

                          {/* Problem Solved & Practical Application Breakdown */}
                          <div className="mt-2.5 pt-2 border-t border-[#D9E2EE] space-y-1.5 text-[11px] font-mono">
                            <div className="flex items-start gap-1.5">
                              <span className="text-[#17191C] font-bold uppercase shrink-0">Problem:</span>
                              <span className="text-[#56616D] font-sans leading-tight">{service.problemSolved}</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                              <span className="text-[#27313A] font-bold uppercase shrink-0">Impact:</span>
                              <span className="text-[#27313A] font-sans leading-tight font-medium">{service.businessApplication}</span>
                            </div>
                          </div>
                        </div>

                        {/* Deep Link to /services#... */}
                        <div className="pt-2 mt-2.5 border-t border-[#D9E2EE] flex items-center justify-between">
                          <span className="font-mono text-[9.5px] text-[#56616D] group-hover/item:text-[#17191C] transition-colors">
                            Explore Technical Specs
                          </span>
                          <Link
                            href={service.href}
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#17191C] hover:text-[#27313A] transition-colors"
                            aria-label={`View ${service.title} details`}
                          >
                            <span>Learn More</span>
                            <ChevronRight size={13} className="transition-transform group-hover/item:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Bottom Link to Full Services Catalog & Industry Solutions */}
        <div className="mt-8 pt-6 border-t border-[#D9E2EE] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs sm:text-[13px] text-[#56616D] text-center sm:text-left">
            Need a custom combination of engineering services, machine telemetry, or enterprise cloud migration?
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/industries"
              className="px-4 py-2 rounded-xl border border-[#D9E2EE] bg-[#EDF4FF] text-[#17191C] hover:border-[#17191C] hover:bg-[#DCEAFF] font-sans text-xs font-semibold transition-all shadow-2xs"
            >
              Industry Solutions
            </Link>
            <CircularRevealButton
              href="/services"
              id="services-view-all"
              variant="primary"
              icon="arrow"
              size="md"
              className="bg-[#17191C] hover:bg-[#27313A] text-white font-semibold border-none shadow-[0_4px_16px_rgba(23,25,28,0.20)]"
              aria-label="View all services and full practice descriptions"
            >
              VIEW FULL SERVICES CATALOG
            </CircularRevealButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
