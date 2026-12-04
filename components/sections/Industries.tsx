"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Factory,
  Car,
  TrendingUp,
  ShoppingBag,
  Package,
  ArrowRight,
  Building2,
  ChevronRight,
  Play,
  X,
  Sparkles,
  Layers,
  Cpu,
  Clock,
  Radio,
  FileText,
} from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { ProcurementSimulator } from "./ProcurementSimulator";
import { CaltimsSimulator } from "./CaltimsSimulator";
import { CaltrackSimulator } from "./CaltrackSimulator";
import { MiscSimulator } from "./MiscSimulator";

interface IndustryItem {
  id: string;
  code: string;
  audience: "Manufacturing & Industrial" | "IT & Modern Enterprise" | "Industrial & IT Logistics";
  icon: React.ElementType;
  title: string;
  description: string;
  capabilities: string[];
  href: string;
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: "construction",
    code: "01",
    audience: "Manufacturing & Industrial",
    icon: Building2,
    title: "Construction & Heavy Fabrication",
    description:
      "Advanced structural steel estimation, raw material supply chain tracking, and real-time job-site engineering coordination.",
    capabilities: [
      "Structural Steel Estimation",
      "Material Traceability",
      "BIM Drawing Extraction",
    ],
    href: "/industries#construction",
  },
  {
    id: "manufacturing",
    code: "02",
    audience: "Manufacturing & Industrial",
    icon: Factory,
    title: "Plant Manufacturing & Discrete Assembly",
    description:
      "Real-time overall equipment effectiveness (OEE) dashboards, operational telemetry streaming, and rules-based maintenance alerting.",
    capabilities: [
      "OEE Monitoring",
      "Machine Telemetry",
      "Rules-Based Alerting",
    ],
    href: "/industries#manufacturing",
  },
  {
    id: "automotive",
    code: "03",
    audience: "Manufacturing & Industrial",
    icon: Car,
    title: "Automotive & Tier-1 Suppliers",
    description:
      "Multi-tier spare parts inventory catalogs, automatic dealer order fulfillment updates, and vehicle build phase tracking pipelines.",
    capabilities: [
      "VIN Build Tracking",
      "Parts Catalog Sync",
      "Dealer Order Workflows",
    ],
    href: "/industries#automotive",
  },
  {
    id: "finance",
    code: "04",
    audience: "IT & Modern Enterprise",
    icon: TrendingUp,
    title: "Finance, ERP & Statutory Compliance",
    description:
      "Banking API integrations, automated invoice reconciliation ledgers, and secure, tamper-proof audit trails for corporate compliance.",
    capabilities: [
      "Payment Gateways",
      "Automated Reconciliation",
      "Audit Trail Ledgers",
    ],
    href: "/industries#finance",
  },
  {
    id: "retail",
    code: "05",
    audience: "IT & Modern Enterprise",
    icon: ShoppingBag,
    title: "Enterprise Retail & Omni-Channel Commerce",
    description:
      "Unified inventory databases syncing store stock points and e-commerce carts dynamically, with automated low-stock prompts.",
    capabilities: [
      "Multi-Store Stock Sync",
      "POS Integration",
      "Automated Reorders",
    ],
    href: "/industries#retail",
  },
  {
    id: "logistics",
    code: "06",
    audience: "Industrial & IT Logistics",
    icon: Package,
    title: "Logistics, Fleet & Multi-Modal Supply Chain",
    description:
      "Fleet routing algorithms, automated dispatch logs, and customs documentation checkpoints for multi-modal freight.",
    capabilities: [
      "Fleet Dispatch Telemetry",
      "Route Optimization",
      "Warehouse Manifests",
    ],
    href: "/industries#logistics",
  },
];

interface ProprietaryProduct {
  code: string;
  tag: string;
  name: string;
  headline: string;
  description: string;
  href: string;
}

const PROPRIETARY_PRODUCTS: ProprietaryProduct[] = [
  {
    code: "01",
    tag: "PROCUREMENT",
    name: "CALBUY",
    headline: "Multi-Vendor RFQ & Sourcing Engine",
    description: "Automated RFQ bid comparison matrix, supplier quotation normalization, and multi-tier purchase order approvals.",
    href: "/products",
  },
  {
    code: "02",
    tag: "WORKFORCE",
    name: "CalTIMS",
    headline: "Biometric Attendance & Statutory Payroll",
    description: "Direct integration with biometric hardware (HikCentral), automated shift rules, and tamper-proof statutory payroll calculation.",
    href: "/products",
  },
  {
    code: "03",
    tag: "LOGISTICS",
    name: "CALTRACK",
    headline: "GPS Fleet & Warehouse Dispatch Console",
    description: "Live GPS fleet telemetry, dynamic ETA prediction algorithms, and automated gate manifest signals for distribution.",
    href: "/products",
  },
  {
    code: "04",
    tag: "AI ESTIMATION",
    name: "CALMISC",
    headline: "Engineering Drawing OCR & BOM Engine",
    description: "Deep learning extraction of dimensions, structural steel grades, and fabrication components from PDF blueprints.",
    href: "/products",
  },
  {
    code: "05",
    tag: "ENERGY TELEMETRY",
    name: "CALEMS",
    headline: "Industrial Energy & Power Monitoring",
    description: "Real-time electrical telemetry streaming across factory sub-meters, load anomaly alerts, and automated energy audit logs.",
    href: "/products",
  },
  {
    code: "06",
    tag: "WAREHOUSE",
    name: "CALCART / CALWMS",
    headline: "Smart Inventory & Dispatch Fulfillment",
    description: "Dynamic multi-location warehouse stock tracking, handheld barcode scanner sync, and automated replenishment prompts.",
    href: "/products",
  },
];

interface SimulatorItem {
  id: string;
  code: string;
  title: string;
  tag: string;
  icon: React.ElementType;
  description: string;
  highlights: string[];
}

// Exactly 4 curated strongest existing industrial simulators
const SIMULATORS: SimulatorItem[] = [
  {
    id: "calbuy",
    code: "01",
    title: "CALBUY Procurement",
    tag: "Multi-Gate RFQ & Sourcing",
    icon: Layers,
    description:
      "Automated RFQ bid comparison matrix, vendor catalog indexing, and multi-tier approval routing for capital purchases.",
    highlights: ["AI Material Scan", "Live Bid Comparison", "ERP PO Release"],
  },
  {
    id: "caltims",
    code: "02",
    title: "CalTIMS Workforce",
    tag: "Biometric & Statutory Payroll",
    icon: Clock,
    description:
      "Biometric attendance stream integration, shift compliance verification, and statutory payroll calculation without manual timesheets.",
    highlights: ["HikCentral Integration", "Shift Compliance", "Automated Payouts"],
  },
  {
    id: "caltrack",
    code: "03",
    title: "CALTRACK Operations",
    tag: "Fleet GPS & Telemetry",
    icon: Radio,
    description:
      "Live GPS fleet telemetry, automated ETA predictions, and warehouse gate-opening signals for multi-modal distribution.",
    highlights: ["12ms Telemetry Latency", "Dynamic ETA Routing", "Gate Signal Queues"],
  },
  {
    id: "calmisc",
    code: "04",
    title: "CALMISC Estimation",
    tag: "AI Engineering Drawing OCR",
    icon: FileText,
    description:
      "Ingesting structural PDF drawings, identifying fabrication components, and generating complete Bills of Materials with labor estimates.",
    highlights: ["PDF Drawing Parsing", "A36 Steel BOM Extraction", "Automated Bid Proposal"],
  },
];

const SIMULATOR_COMPONENTS: Record<string, React.ComponentType> = {
  calbuy: ProcurementSimulator,
  caltims: CaltimsSimulator,
  caltrack: CaltrackSimulator,
  calmisc: MiscSimulator,
};

export const IndustriesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"industries" | "products" | "simulators">("industries");
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const ActiveModalSimulator = activeModalId ? SIMULATOR_COMPONENTS[activeModalId] : null;
  const activeModalData = SIMULATORS.find((s) => s.id === activeModalId);

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-[#F8F7F3] border-b border-[#D5D7D7] min-h-[100vh] min-h-[100svh] flex flex-col justify-center py-10 sm:py-14 lg:py-16 relative select-none"
    >
      {/* Soft Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      >
        <div
          className="absolute top-1/4 -right-20 w-[460px] h-[460px] rounded-full opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(75, 85, 99, 0.10) 0%, rgba(17, 24, 39, 0.03) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[420px] h-[420px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(71, 124, 115, 0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* Section Header with Kinetic Typography & Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#D5D7D7] mb-6 sm:mb-8">
          <div>
            <KineticEyebrow delay={0.02} className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#27313A] mb-2.5">
              <span
                aria-hidden="true"
                className="w-4 h-0.5 bg-[#27313A] shrink-0"
              />
              <span>04 • SECTORS, PRODUCTS &amp; SIMULATORS</span>
            </KineticEyebrow>

            <KineticHeading
              as="h2"
              id="industries-heading"
              className="font-display text-[clamp(2rem,3.2vw,3.25rem)] font-bold text-[#27313A] tracking-tight leading-[1.16]"
              lines={[
                "Industries & Enterprise",
                <span key="ind-l2">
                  <span className="bg-gradient-to-r from-[#27313A] to-[#46515A] bg-clip-text text-transparent">
                    Software IP
                  </span>
                </span>,
              ]}
              baseDelay={0.06}
              staggerDelay={0.09}
            />
          </div>

          {/* View Selector Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#D5D7D7]/40 border border-[#D5D7D7]">
            <button
              type="button"
              onClick={() => setActiveTab("industries")}
              className={`px-3.5 py-1.5 rounded-lg font-sans text-xs font-semibold tracking-normal transition-all duration-150 ${
                activeTab === "industries"
                  ? "bg-white text-[#27313A] shadow-xs"
                  : "text-[#46515A] hover:text-[#27313A]"
              }`}
            >
              Industry Sectors (6)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`px-3.5 py-1.5 rounded-lg font-sans text-xs font-semibold tracking-normal transition-all duration-150 ${
                activeTab === "products"
                  ? "bg-[#27313A] text-white shadow-xs"
                  : "text-[#46515A] hover:text-[#27313A]"
              }`}
            >
              Proprietary Products (6)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("simulators")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-sans text-xs font-semibold tracking-normal transition-all duration-150 ${
                activeTab === "simulators"
                  ? "bg-[#27313A] text-white shadow-xs"
                  : "text-[#46515A] hover:text-[#27313A]"
              }`}
            >
              <Sparkles size={12} className="text-[#B39A75]" />
              <span>Simulators (4)</span>
            </button>
          </div>
        </div>

        {/* View 1: 6 Industry Areas */}
        {activeTab === "industries" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5">
              {INDUSTRIES.map((ind, idx) => {
                const Icon = ind.icon;
                return (
                  <motion.div
                    key={ind.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.3,
                            delay: idx * 0.04,
                            ease: CALDIM_EASE,
                          }
                    }
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    className="bg-white border border-[#D5D7D7] rounded-2xl p-4 sm:p-5 shadow-[0_4px_16px_rgba(32,43,53,0.04)] hover:border-[#46515A] hover:shadow-[0_8px_24px_rgba(75, 85, 99,0.10)] transition-all duration-150 flex flex-col justify-between group cursor-default"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F8F7F3] border border-[#D5D7D7] text-[#27313A] group-hover:bg-[#27313A] group-hover:text-white group-hover:border-transparent transition-all duration-150 flex items-center justify-center shrink-0 shadow-2xs">
                          <Icon size={19} aria-hidden="true" />
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="font-mono text-[9px] font-bold text-[#27313A] bg-[#D5D7D7]/40 border border-[#46515A]/30 px-2 py-0.5 rounded-full uppercase">
                            {ind.audience}
                          </span>
                          <span className="font-mono text-[9.5px] font-bold text-[#B39A75]">
                            [ VERTICAL {ind.code} ]
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display text-[15.5px] font-bold text-[#27313A] group-hover:text-[#27313A] transition-colors tracking-tight mb-1.5">
                        {ind.title}
                      </h3>
                      <p className="font-sans text-xs text-[#46515A] leading-relaxed mb-3">
                        {ind.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#D5D7D7]/50">
                        {ind.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[#F8F7F3] border border-[#D5D7D7] text-[#46515A]"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#D5D7D7]/50 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#46515A]">Sector Focus</span>
                      <Link
                        href={ind.href}
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#27313A] group-hover:text-[#D0B995] group-hover:underline"
                      >
                        <span>Explore Sector</span>
                        <ChevronRight size={13} />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Teaser Strip */}
            <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#D5D7D7] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#46515A]">
              <span className="font-mono text-[11px]">
                Proprietary Software IP: <strong>10+ Modular Enterprise Engines</strong> (CALBUY, CalTIMS, CALTRACK, CALMISC, CALEMS, CALCART) ready for deployment.
              </span>
              <button
                type="button"
                onClick={() => setActiveTab("products")}
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#27313A] hover:text-[#D0B995] hover:underline shrink-0"
              >
                <span>View Products Teaser</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}

        {/* View 2: Proprietary Products Suite */}
        {activeTab === "products" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5">
              {PROPRIETARY_PRODUCTS.map((prod, idx) => (
                <motion.div
                  key={prod.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.3,
                          delay: idx * 0.04,
                          ease: CALDIM_EASE,
                        }
                  }
                  className="bg-[#27313A] text-white border border-[#D5D7D7]/20 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col justify-between hover:border-[#B39A75] transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[9px] font-bold text-[#B39A75] bg-white/[0.08] border border-[#D5D7D7]/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        [ {prod.tag} ]
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-white/50">
                        ENG {prod.code}
                      </span>
                    </div>

                    <h3 className="font-display text-[16px] font-bold text-white mb-0.5">
                      {prod.name}
                    </h3>
                    <div className="font-sans text-xs font-semibold text-[#B39A75] mb-2">
                      {prod.headline}
                    </div>
                    <p className="font-body text-xs text-[#D5D7D7]/80 leading-relaxed mb-3">
                      {prod.description}
                    </p>
                  </div>

                  <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between">
                    <span className="font-mono text-[9.5px] text-white/50">Turnkey Modular Engine</span>
                    <Link
                      href={prod.href}
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#B39A75] group-hover:text-white transition-colors"
                    >
                      <span>Product Specs</span>
                      <ChevronRight size={13} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#27313A] text-white border border-[#D5D7D7]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-mono text-xs font-semibold text-[#B39A75] uppercase block">
                  Proprietary Enterprise Software IP
                </span>
                <span className="font-body text-[#D5D7D7]/80 text-xs">
                  All 10+ engines are modular, secure, SLA-backed, and can integrate with existing legacy databases.
                </span>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-sans text-xs font-semibold text-white bg-[#27313A] hover:bg-[#D0B995] shadow-[0_4px_16px_rgba(17, 24, 39,0.3)] hover:shadow-[0_8px_24px_rgba(111,152,170,0.4)] transition-all shrink-0 group"
              >
                <span>EXPLORE FULL 10+ PRODUCTS SUITE</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        )}

        {/* View 3: Exactly 4 Curated AI & Automation Simulators */}
        {activeTab === "simulators" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-5">
              {SIMULATORS.map((sim, idx) => {
                const Icon = sim.icon;
                return (
                  <motion.div
                    key={sim.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.3,
                            delay: idx * 0.05,
                            ease: CALDIM_EASE,
                          }
                    }
                    className="bg-[#27313A] text-white border border-[#D5D7D7]/20 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col justify-between hover:border-[#B39A75] transition-all group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-[#D5D7D7]/20 text-[#B39A75] flex items-center justify-center shrink-0">
                          <Icon size={19} />
                        </div>
                        <span className="font-mono text-[10px] font-bold text-[#B39A75]">
                          [ SIM {sim.code} ]
                        </span>
                      </div>

                      <div className="font-mono text-[10px] font-bold text-[#B39A75] uppercase tracking-wider mb-1">
                        {sim.tag}
                      </div>
                      <h3 className="font-display text-[15px] font-bold text-white mb-2 leading-snug">
                        {sim.title}
                      </h3>
                      <p className="font-body text-xs text-[#D5D7D7]/80 leading-relaxed mb-3">
                        {sim.description}
                      </p>

                      <div className="space-y-1 pt-2 border-t border-white/10 text-[10.5px] font-mono text-white/60 mb-4">
                        {sim.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-1.5 text-white/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B39A75]" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveModalId(sim.id)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-sans text-xs font-semibold tracking-normal text-white bg-[#27313A] hover:bg-[#D0B995] shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Play size={12} className="fill-current" />
                      <span>Test Simulator</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#D5D7D7] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#46515A]">
              <span className="font-mono text-[11px]">
                Active Demonstrations: <strong>4 Curated Industrial Simulators</strong> featuring real OCR parsing, biometric rules, and GPS routing.
              </span>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#27313A] hover:text-[#D0B995] hover:underline shrink-0"
              >
                <span>View Full 10+ Enterprise Products Suite</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Simulator Modal Presentation */}
      <AnimatePresence>
        {activeModalId && ActiveModalSimulator && activeModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#D5D7D7] p-6"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D5D7D7]">
                <div>
                  <span className="font-mono text-xs font-bold text-[#27313A] uppercase">
                    [ Interactive Simulator • {activeModalData.tag} ]
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#27313A]">
                    {activeModalData.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalId(null)}
                  className="w-9 h-9 rounded-full bg-[#F8F7F3] hover:bg-[#D5D7D7] text-[#27313A] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close simulator modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Rendered Live Simulator Component */}
              <div className="py-2">
                <ActiveModalSimulator />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default IndustriesSection;
