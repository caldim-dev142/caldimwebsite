"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  CALDIM_EASE,
  CALDIM_VIEWPORT,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  capabilities: string[];
  supportingExamplesTitle?: string;
  supportingExamples?: string[];
  solutionHref?: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "manufacturing-industrial",
    number: "01",
    title: "Manufacturing & Industrial",
    subtitle: "Shop-Floor Operations, Equipment Tracking & Workflow Systems",
    imageSrc: "/images/our%20work/UI/Automation%20&%20Integration.png",
    imageAlt: "Industrial operations engineer inspecting live equipment telemetry on a tablet",
    description:
      "Connecting production floor processes, equipment telemetry, and enterprise planning systems through custom software applications and automated reporting.",
    capabilities: [
      "Production workflow tracking and quality control applications",
      "Asset utilization and equipment maintenance scheduling",
      "Automated procurement and supplier ledger synchronization",
    ],
    supportingExamplesTitle: "Supporting CALDIM Engineering & Steel Fabrication Examples",
    supportingExamples: [
      "Structural steel estimating and material takeoff",
      "AI blueprint and drawing intelligence",
      "Structural grid and column schedule reconciliation",
      "AISC 360-16 connection design",
      "AWS D1.1 welding intelligence",
      "Interactive 2D drawings and 3D structural visualization",
      "Fabrication and BIM exports",
    ],
    solutionHref: "/products/asset-management",
  },
  {
    id: "enterprise-corporate",
    number: "02",
    title: "Enterprise & Corporate",
    subtitle: "Workforce Management, Payroll Automation & Operational Governance",
    imageSrc: "/images/our%20work/UI/Business%20Applications.png",
    imageAlt: "Enterprise software dashboard displaying multi-entity corporate analytics",
    description:
      "Unifying human capital management, timesheet-to-payroll calculations, recruitment pipelines, and operational reporting into structured corporate software systems.",
    capabilities: [
      "Biometric timesheet tracking and automated payroll workflows",
      "AI-assisted recruitment screening and employee management",
      "Audit-ready multi-entity reporting and approval portals",
    ],
    solutionHref: "/products/caltims",
  },
  {
    id: "logistics-warehousing",
    number: "03",
    title: "Logistics & Warehousing",
    subtitle: "Warehouse Execution, Inventory Coordination & Fleet Gateways",
    imageSrc: "/images/our%20work/UI/Logistics%20&%20Warehousing.png",
    imageAlt: "Automated warehouse and logistics fulfillment corridor",
    description:
      "Connecting warehouse execution software, barcode scanning workflows, and field fleet coordination to streamline inventory intake, storage allocation, and dispatch operations.",
    capabilities: [
      "Spatial bin storage mapping and inventory ledger synchronization",
      "Barcode picking, packing, and dispatch workflow routing",
      "Real-time field service and transit vehicle coordination",
    ],
    solutionHref: "/products/warehouse-management",
  },
  {
    id: "retail-ecommerce",
    number: "04",
    title: "Retail & E-commerce",
    subtitle: "Omnichannel Catalogs, Storefront Portals & Order Fulfillment",
    imageSrc: "/images/our%20work/UI/Retail%20&%20E-commerce.png",
    imageAlt: "Modern omnichannel retail store integrated with digital inventory displays",
    description:
      "Supporting digital storefronts and physical fulfillment centers with unified product catalog management, automated order processing, and synchronized inventory tracking.",
    capabilities: [
      "Multi-store storefront portals and checkout orchestration",
      "Synchronized inventory tracking across sales channels",
      "GST-compliant invoicing and replenishment workflows",
    ],
    solutionHref: "/products/calcart",
  },
  {
    id: "automotive-mobility",
    number: "05",
    title: "Automotive & Mobility",
    subtitle: "Fleet Diagnostics, Component Supply Chains & Service Portals",
    imageSrc: "/images/industries/automotive-mobility.jpg",
    imageAlt: "Automotive software engineer reviewing vehicle diagnostics beside testing bay",
    description:
      "Enabling automotive suppliers and mobility operators to connect parts procurement, vehicle diagnostics, and service scheduling through reliable software platforms.",
    capabilities: [
      "Vehicle diagnostics and service scheduling applications",
      "Component vendor coordination and procurement automation",
      "Production-floor inspection and traceability workflows",
    ],
    solutionHref: "/products/caltrack",
  },
  {
    id: "construction-infrastructure",
    number: "06",
    title: "Construction & Infrastructure",
    subtitle: "Material Estimation, Project Scheduling & Site Operations",
    imageSrc: "/images/our%20work/UI/Engineering%20&%20Infrastructure.png",
    imageAlt: "Engineer reviewing structural CAD and project planning models on dual displays",
    description:
      "Bridging engineering schedules, material estimation workflows, and job-site coordination with centralized project tracking, procurement control, and digital documentation.",
    capabilities: [
      "Structural material estimation and bill-of-materials tools",
      "Contractor progress tracking and milestone coordination",
      "Material procurement approval and vendor documentation",
    ],
    solutionHref: "/products/project-management",
  },
  {
    id: "education-edtech",
    number: "07",
    title: "Education & EdTech",
    subtitle: "Learning Portals, Academic Workflows & Campus Administration",
    imageSrc: "/images/industries/education-edtech.jpg",
    imageAlt: "Academic leaders collaborating on digital learning software in a bright campus library",
    description:
      "Supporting educational institutions and training organizations with web-based learning management portals, streamlined admissions workflows, and administrative automation.",
    capabilities: [
      "Custom learning management and course delivery portals",
      "Student lifecycle, attendance, and assessment workflows",
      "Administrative reporting and faculty scheduling systems",
    ],
  },
  {
    id: "energy-utilities",
    number: "08",
    title: "Energy & Utilities",
    subtitle: "Asset Monitoring, Field Maintenance & Operational Reporting",
    imageSrc: "/images/industries/energy-utilities.jpg",
    imageAlt: "Energy operations specialists reviewing power grid data in a daylight control center",
    description:
      "Equipping energy and utility teams with software applications for field inspection dispatch, asset lifecycle tracking, and automated operational data consolidation.",
    capabilities: [
      "Preventive field maintenance and technician dispatch workflows",
      "Distributed equipment monitoring and incident logging portals",
      "Automated compliance reporting and operational dashboards",
    ],
  },
  {
    id: "banking-financial-services",
    number: "09",
    title: "Banking & Financial Services",
    subtitle: "Document Workflows, Audit Trails & Secure Client Portals",
    imageSrc: "/images/industries/banking-financial.jpg",
    imageAlt: "Financial analysts reviewing enterprise spreadsheets on dual monitors in daylight office",
    description:
      "Helping financial teams digitize client onboarding, internal approval chains, and document verification processes through secure custom applications and rule-based automation.",
    capabilities: [
      "Role-based internal workflow and audit approval portals",
      "Automated document ingestion and validation pipelines",
      "Custom client service interfaces and reporting systems",
    ],
  },
  {
    id: "hospitality-travel",
    number: "10",
    title: "Hospitality & Travel",
    subtitle: "Reservation Portals, Property Operations & Vendor Coordination",
    imageSrc: "/images/industries/hospitality-travel.jpg",
    imageAlt: "Hospitality operations manager coordinating reservations at a contemporary hotel desk",
    description:
      "Enabling hospitality operators and travel businesses to unify booking portals, staff scheduling, and supplier procurement into responsive, manageable digital applications.",
    capabilities: [
      "Centralized booking, itinerary, and front-desk web portals",
      "Staff shift scheduling and property operations coordination",
    ],
  },
];

const INDUSTRY_BY_ID = Object.fromEntries(
  INDUSTRIES_DATA.map((item) => [item.id, item])
) as Record<string, IndustryItem>;

function ExploreSolutionLink({ href }: { href?: string }) {
  if (!href) return null;
  return (
    <div className="pt-5 mt-5 border-t border-[#D9E2EE]/80">
      <Link
        href={href}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#D9E2EE] hover:bg-[#EDF4FF] hover:border-[#2563EB] font-display text-xs font-bold text-[#27313A] hover:text-[#17191C] transition-colors duration-200 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
      >
        <span>Explore Solutions</span>
        <ArrowRight
          size={13}
          className="text-[#2563EB] transition-transform duration-200 group-hover/link:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

function CapabilityList({ capabilities }: { capabilities: string[] }) {
  return (
    <ul className="space-y-2 pt-4 border-t border-[#D9E2EE]/80">
      {capabilities.map((cap, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2.5 text-[13px] text-[#27313A] font-medium leading-snug"
        >
          <CheckCircle2
            size={14}
            className="text-[#2563EB] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{cap}</span>
        </li>
      ))}
    </ul>
  );
}

function IndexBadge({
  number,
  label,
}: {
  number: string;
  label?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[11px] font-bold tracking-[0.14em] text-[#2563EB]">
        {number}
      </span>
      {label && (
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D]">
          {label}
        </span>
      )}
    </div>
  );
}

export const IndustriesWeSupport: React.FC = () => {
  const manufacturing = INDUSTRY_BY_ID["manufacturing-industrial"];
  const enterprise = INDUSTRY_BY_ID["enterprise-corporate"];
  const logistics = INDUSTRY_BY_ID["logistics-warehousing"];
  const retail = INDUSTRY_BY_ID["retail-ecommerce"];
  const automotive = INDUSTRY_BY_ID["automotive-mobility"];
  const construction = INDUSTRY_BY_ID["construction-infrastructure"];
  const closingSectors = [
    INDUSTRY_BY_ID["education-edtech"],
    INDUSTRY_BY_ID["energy-utilities"],
    INDUSTRY_BY_ID["banking-financial-services"],
    INDUSTRY_BY_ID["hospitality-travel"],
  ];

  return (
    <section
      id="industries-supported"
      aria-labelledby="industries-supported-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-b border-[#D9E2EE] select-none overflow-x-clip"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* ── Editorial Section Heading Area ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-[#D9E2EE] mb-10 sm:mb-14">
          <div className="max-w-2xl text-left">
            <SectionEyebrow className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] block mb-2.5">
              SECTOR CAPABILITIES
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="industries-supported-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Industries Our Software Supports.
            </MaskedHeading>
          </div>

          <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-lg lg:text-right font-normal">
            Purpose-built software development, enterprise applications, intelligent automation, and applied AI tailored to real operational workflows across ten core business sectors.
          </StaggerText>
        </div>

        {/* ── Band 1: Full-Width Featured Split — 01 Manufacturing & Industrial ── */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={CALDIM_VIEWPORT}
          transition={{ duration: 0.55, ease: CALDIM_EASE }}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#D9E2EE] rounded-xl overflow-hidden shadow-[0_2px_14px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300 mb-7 lg:mb-9"
        >
          {/* Left Studio Frame Visual (1024x1024 native 1:1) */}
          <div className="lg:col-span-5 bg-[#EDF4FF]/65 p-4 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#D9E2EE] flex flex-col justify-center gap-4">
            <div className="relative w-full aspect-[4/3] lg:aspect-square max-h-[420px] rounded-lg overflow-hidden border border-[#DCEAFF] bg-[#FFFFFF]">
              <Image
                src={manufacturing.imageSrc}
                alt={manufacturing.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="hidden lg:flex items-center justify-between pt-3 border-t border-[#DCEAFF]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#56616D]">
                Industrial &amp; Structural Focus
              </span>
              <span className="font-mono text-[11px] font-bold text-[#2563EB]">
                SECTOR {manufacturing.number}
              </span>
            </div>
          </div>

          {/* Right Editorial Narrative + Supporting Engineering Capabilities */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left">
            <div>
              <IndexBadge number={manufacturing.number} label="Core Industrial Sector" />
              <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-[#27313A] tracking-tight leading-[1.18] mb-1.5">
                {manufacturing.title}
              </h3>
              <p className="font-sans text-[13.5px] sm:text-sm font-semibold text-[#27313A] leading-snug mb-3.5">
                {manufacturing.subtitle}
              </p>
              <p className="font-sans text-sm text-[#56616D] leading-[1.64] mb-5 font-normal">
                {manufacturing.description}
              </p>

              <CapabilityList capabilities={manufacturing.capabilities} />

              {manufacturing.supportingExamples && (
                <div className="mt-5 rounded-lg bg-[#EDF4FF]/55 border border-[#DCEAFF] p-4 sm:p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#27313A] mb-3">
                    {manufacturing.supportingExamplesTitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                    {manufacturing.supportingExamples.map((example, eIdx) => (
                      <div
                        key={eIdx}
                        className="flex items-start gap-2 text-[12.5px] sm:text-[13px] text-[#56616D] leading-snug font-medium"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-1.5"
                          aria-hidden="true"
                        />
                        <span className="text-[#27313A]">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <ExploreSolutionLink href={manufacturing.solutionHref} />
          </div>
        </motion.article>

        {/* ── Band 2: Balanced 4:3 Duo — 02 Enterprise & Corporate (Image Bottom) + 03 Logistics & Warehousing (Image Top) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 mb-7 lg:mb-9 items-stretch">
          {/* 02 Editorial Card — Content Top, Framed 4:3 Visual Bottom on Desktop */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CALDIM_VIEWPORT}
            transition={{ duration: 0.5, ease: CALDIM_EASE }}
            className="group lg:col-span-6 flex flex-col h-full bg-[#FFFFFF] border border-[#D9E2EE] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300"
          >
            <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between text-left order-2 lg:order-1">
              <div>
                <IndexBadge number={enterprise.number} label="Corporate Systems" />
                <h3 className="font-display text-xl sm:text-[22px] font-extrabold text-[#27313A] tracking-tight leading-[1.2] mb-1.5">
                  {enterprise.title}
                </h3>
                <p className="font-sans text-[13px] sm:text-sm font-semibold text-[#27313A] leading-snug mb-3">
                  {enterprise.subtitle}
                </p>
                <p className="font-sans text-[13.5px] sm:text-sm text-[#56616D] leading-[1.6] mb-4 font-normal">
                  {enterprise.description}
                </p>
                <CapabilityList capabilities={enterprise.capabilities} />
              </div>
              <ExploreSolutionLink href={enterprise.solutionHref} />
            </div>

            <div className="p-4 sm:p-5 pt-4 lg:pt-0 bg-[#EDF4FF]/45 lg:bg-transparent border-b lg:border-b-0 lg:border-t border-[#D9E2EE]/75 order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-[#D9E2EE] bg-[#FFFFFF]">
                <Image
                  src={enterprise.imageSrc}
                  alt={enterprise.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
              </div>
            </div>
          </motion.article>

          {/* 03 Soft Sky Blue Vertical Showcase Card (1600x1200 native 4:3) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CALDIM_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.08, ease: CALDIM_EASE }}
            className="group lg:col-span-6 flex flex-col h-full bg-[#EDF4FF]/55 border border-[#DCEAFF] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300"
          >
            <div className="p-4 sm:p-5 pb-0">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-[#DCEAFF] bg-[#FFFFFF]">
                <Image
                  src={logistics.imageSrc}
                  alt={logistics.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between text-left">
              <div>
                <IndexBadge number={logistics.number} label="Supply Chain & Warehousing" />
                <h3 className="font-display text-xl sm:text-[22px] font-extrabold text-[#27313A] tracking-tight leading-[1.2] mb-1.5">
                  {logistics.title}
                </h3>
                <p className="font-sans text-[13px] sm:text-sm font-semibold text-[#27313A] leading-snug mb-3">
                  {logistics.subtitle}
                </p>
                <p className="font-sans text-[13.5px] sm:text-sm text-[#56616D] leading-[1.6] mb-4 font-normal">
                  {logistics.description}
                </p>
                <CapabilityList capabilities={logistics.capabilities} />
              </div>
              <ExploreSolutionLink href={logistics.solutionHref} />
            </div>
          </motion.article>
        </div>

        {/* ── Band 3: Asymmetric Duo (5/7) — 04 Retail & E-commerce (4:3 Frame) + 05 Automotive & Mobility (16:9 Widescreen Frame) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 mb-7 lg:mb-9 items-stretch">
          {/* 04 Crisp White Showcase Card (1024x1024 native 1:1 -> 4:3 frame) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CALDIM_VIEWPORT}
            transition={{ duration: 0.5, ease: CALDIM_EASE }}
            className="group lg:col-span-5 flex flex-col h-full bg-[#FFFFFF] border border-[#D9E2EE] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#EDF4FF]/60 border-b border-[#D9E2EE]">
              <Image
                src={retail.imageSrc}
                alt={retail.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
            </div>

            <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between text-left">
              <div>
                <IndexBadge number={retail.number} label="Omnichannel Commerce" />
                <h3 className="font-display text-xl sm:text-[22px] font-extrabold text-[#27313A] tracking-tight leading-[1.2] mb-1.5">
                  {retail.title}
                </h3>
                <p className="font-sans text-[13px] sm:text-sm font-semibold text-[#27313A] leading-snug mb-3">
                  {retail.subtitle}
                </p>
                <p className="font-sans text-[13.5px] sm:text-sm text-[#56616D] leading-[1.6] mb-4 font-normal">
                  {retail.description}
                </p>
                <CapabilityList capabilities={retail.capabilities} />
              </div>
              <ExploreSolutionLink href={retail.solutionHref} />
            </div>
          </motion.article>

          {/* 05 Featured Wide Card (1376x768 native 16:9 widescreen preserved full-width!) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CALDIM_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.08, ease: CALDIM_EASE }}
            className="group lg:col-span-7 flex flex-col h-full bg-[#EDF4FF]/40 border border-[#DCEAFF] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300"
          >
            <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#FFFFFF] border-b border-[#D9E2EE]">
              <Image
                src={automotive.imageSrc}
                alt={automotive.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 56vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
            </div>

            <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between text-left bg-[#FFFFFF]">
              <div>
                <IndexBadge number={automotive.number} label="Mobility & Diagnostics" />
                <h3 className="font-display text-xl sm:text-[22px] font-extrabold text-[#27313A] tracking-tight leading-[1.2] mb-1.5">
                  {automotive.title}
                </h3>
                <p className="font-sans text-[13px] sm:text-sm font-semibold text-[#27313A] leading-snug mb-3">
                  {automotive.subtitle}
                </p>
                <p className="font-sans text-[13.5px] sm:text-sm text-[#56616D] leading-[1.6] mb-4 font-normal">
                  {automotive.description}
                </p>
                <CapabilityList capabilities={automotive.capabilities} />
              </div>
              <ExploreSolutionLink href={automotive.solutionHref} />
            </div>
          </motion.article>
        </div>

        {/* ── Band 4: Reversed Full-Width Feature Split — 06 Construction & Infrastructure (Image Right) ── */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={CALDIM_VIEWPORT}
          transition={{ duration: 0.55, ease: CALDIM_EASE }}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#D9E2EE] rounded-xl overflow-hidden shadow-[0_2px_14px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300 mb-7 lg:mb-9"
        >
          {/* Editorial Copy Left */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left order-2 lg:order-1">
            <div>
              <IndexBadge number={construction.number} label="Engineering & Infrastructure" />
              <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-[#27313A] tracking-tight leading-[1.18] mb-1.5">
                {construction.title}
              </h3>
              <p className="font-sans text-[13.5px] sm:text-sm font-semibold text-[#27313A] leading-snug mb-3.5">
                {construction.subtitle}
              </p>
              <p className="font-sans text-sm text-[#56616D] leading-[1.64] mb-5 font-normal max-w-2xl">
                {construction.description}
              </p>
              <CapabilityList capabilities={construction.capabilities} />
            </div>

            <ExploreSolutionLink href={construction.solutionHref} />
          </div>

          {/* Right Studio Frame Visual (1024x1024 native 1:1) */}
          <div className="lg:col-span-5 bg-[#EDF4FF]/65 p-4 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-l border-[#D9E2EE] flex flex-col justify-center gap-4 order-1 lg:order-2">
            <div className="relative w-full aspect-[4/3] lg:aspect-square max-h-[400px] rounded-lg overflow-hidden border border-[#DCEAFF] bg-[#FFFFFF]">
              <Image
                src={construction.imageSrc}
                alt={construction.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="hidden lg:flex items-center justify-between pt-3 border-t border-[#DCEAFF]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#56616D]">
                CAD &amp; Site Project Delivery
              </span>
              <span className="font-mono text-[11px] font-bold text-[#2563EB]">
                SECTOR {construction.number}
              </span>
            </div>
          </div>
        </motion.article>

        {/* ── Band 5: Widescreen 16:9 Alternating Editorial Grid — Sectors 07 to 10 (All 1376x768 native 16:9!) ── */}
        <div className="pt-4 border-t border-[#D9E2EE]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pt-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              SPECIALIZED DOMAIN PRACTICES
            </span>
            <span className="font-sans text-xs sm:text-[13px] text-[#56616D]">
              Domain-adapted workflows for regulated institutional and service operations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {closingSectors.map((ind, idx) => {
              const isImageBottomDesktop = idx === 1 || idx === 2;
              const useSkyTint = idx === 1 || idx === 2;

              return (
                <motion.article
                  key={ind.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={CALDIM_VIEWPORT}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 2) * 0.08,
                    ease: CALDIM_EASE,
                  }}
                  className={`group flex flex-col h-full rounded-xl overflow-hidden border shadow-[0_2px_12px_rgba(23,25,28,0.03)] hover:border-[#2563EB]/45 hover:shadow-[0_12px_30px_-10px_rgba(37,99,235,0.10),0_4px_14px_rgba(23,25,28,0.04)] transition-[border-color,box-shadow] duration-300 ${
                    useSkyTint
                      ? "bg-[#EDF4FF]/50 border-[#DCEAFF]"
                      : "bg-[#FFFFFF] border-[#D9E2EE]"
                  }`}
                >
                  {/* Full-width 16:9 Visual Frame (Matches 1376x768 native ratio — zero side slicing!) */}
                  <div
                    className={`relative w-full aspect-[16/9] bg-[#FFFFFF] overflow-hidden ${
                      isImageBottomDesktop
                        ? "order-1 md:order-2 border-b md:border-b-0 md:border-t border-[#D9E2EE]"
                        : "order-1 border-b border-[#D9E2EE]"
                    }`}
                  >
                    <Image
                      src={ind.imageSrc}
                      alt={ind.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 48vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                    />
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex-1 p-5 sm:p-6 lg:p-7 flex flex-col justify-between text-left ${
                      isImageBottomDesktop ? "order-2 md:order-1" : "order-2"
                    }`}
                  >
                    <div>
                      <IndexBadge number={ind.number} />
                      <h3 className="font-display text-lg sm:text-[21px] font-extrabold text-[#27313A] tracking-tight leading-[1.2] mb-1.5">
                        {ind.title}
                      </h3>
                      <p className="font-sans text-[13px] font-semibold text-[#27313A] leading-snug mb-2.5">
                        {ind.subtitle}
                      </p>
                      <p className="font-sans text-[13.5px] text-[#56616D] leading-[1.6] mb-4 font-normal">
                        {ind.description}
                      </p>
                      <CapabilityList capabilities={ind.capabilities} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeSupport;
