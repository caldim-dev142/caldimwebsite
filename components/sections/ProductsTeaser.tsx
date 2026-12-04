"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, Clock, ShoppingCart, ArrowRight, ChevronRight, Layers, ShieldCheck } from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { KineticHeading, KineticEyebrow, KineticBody } from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

const FEATURED_PRODUCTS = [
  {
    id: "calsteel",
    code: "01",
    name: "CAL STEEL",
    category: "Structural Steel & AI",
    tagline: "Transform multi-sheet structural drawings into fabrication-ready steel takeoffs.",
    description:
      "An intelligent structural steel estimating and pre-detailing platform for material takeoffs, AISC 360-16 connection designs, AWS D1.1 welding schedules, and 2D/3D inspection.",
    icon: Building2,
    href: "/products/calsteel",
    badge: "STRUCTURAL STEEL & AI",
    highlight: "Tekla PowerFab, KISS & IFC",
  },
  {
    id: "caltims",
    code: "02",
    name: "CALTIMS",
    category: "HR & Payroll Engine",
    tagline: "Sync timesheets to payroll instantly with zero manual calculation overhead.",
    description:
      "Automated tax, leave, and attendance reconciliation engine. Reconciles biometric punch logs against active project timesheets to generate bank-ready payroll ledgers.",
    icon: Clock,
    href: "/products/caltims",
    badge: "WORKFORCE INTELLIGENCE",
    highlight: "10,000+ Workers Scalability",
  },
  {
    id: "calbuy",
    code: "03",
    name: "CALBUY",
    category: "Multi-Gate Procurement Engine",
    tagline: "End-to-end requisition, RFQ bidding, and purchase order workflow automation.",
    description:
      "Multi-gate approval routing connecting site requisitions, vendor quotation comparisons, and automated purchase order generation with enterprise ERP integrations.",
    icon: ShoppingCart,
    href: "/products/calbuy",
    badge: "SUPPLY CHAIN & RFQ",
    highlight: "Automated Vendor Comparison",
  },
];

export const ProductsTeaserSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20 lg:py-24 relative rounded-b-[36px] sm:rounded-b-[48px] lg:rounded-b-[64px] shadow-[0_20px_50px_rgba(7,27,52,0.08)]"
    >
      {/* Subtle Ambient Light Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      >
        <div
          className="absolute top-0 right-1/4 w-[480px] h-[480px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(99, 102, 241, 0.02) 50%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* Section Header with Kinetic Typography */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0] mb-10 sm:mb-12">
          <div>
            <KineticEyebrow delay={0.02} className="inline-flex items-center gap-2 font-display text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.15em] text-[#2563EB] mb-3">
              <span aria-hidden="true" className="w-4 h-0.5 bg-[#2563EB] shrink-0" />
              <span>Proprietary Software Suite</span>
            </KineticEyebrow>

            <KineticHeading
              as="h2"
              id="featured-products-heading"
              className="font-display text-[clamp(1.85rem,3.2vw+0.5rem,3rem)] font-[440] text-[#102A43] tracking-[-0.01em] leading-[1.18]"
              lines={[
                "Engineering Solutions.",
                <span key="prod-l2">
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#6366F1] bg-clip-text text-transparent">
                    Real Business Impact.
                  </span>
                </span>,
              ]}
              baseDelay={0.06}
              staggerDelay={0.09}
            />
          </div>

          <KineticBody
            delay={0.20}
            className="font-body text-[clamp(1rem,1.2vw+0.3rem,1.15rem)] font-normal text-[#475569] max-w-md leading-[1.4] tracking-[-0.01em]"
          >
            A compact preview of CALDIM&apos;s enterprise software products engineered for
            manufacturing, workforce logistics, and procurement automation.
          </KineticBody>
        </div>

        {/* 3 Featured Products Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {FEATURED_PRODUCTS.map((prod, idx) => {
            const Icon = prod.icon;
            return (
              <motion.div
                key={prod.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.4, delay: idx * 0.08, ease: CALDIM_EASE }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="group rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-7 shadow-[0_2px_12px_rgba(16,42,67,0.03)] hover:border-[#2563EB] hover:shadow-[0_12px_32px_rgba(37,99,235,0.1)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Card Top: Code & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] font-bold text-[#64748B]">
                      [ {prod.code} ]
                    </span>
                    <span className="font-display text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE]/60 px-2.5 py-0.5 rounded-full">
                      {prod.badge}
                    </span>
                  </div>

                  {/* Icon & Name */}
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center text-[#2563EB] group-hover:bg-gradient-to-br group-hover:from-[#2563EB] group-hover:to-[#6366F1] group-hover:text-white group-hover:border-transparent transition-all duration-200 shadow-xs shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-[19px] sm:text-[21px] font-[440] text-[#102A43] group-hover:text-[#2563EB] transition-colors leading-tight">
                        {prod.name}
                      </h3>
                      <p className="font-body text-xs text-[#64748B]">
                        {prod.category}
                      </p>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="font-display text-sm font-semibold text-[#1E293B] mb-3 leading-snug">
                    {prod.tagline}
                  </p>

                  {/* Description in Albert Sans */}
                  <p className="font-body text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.45] font-normal mb-5">
                    {prod.description}
                  </p>
                </div>

                {/* Card Footer: Highlight & Direct Link */}
                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between mt-auto">
                  <span className="font-mono text-[10.5px] text-[#1D4ED8] font-semibold">
                    {prod.highlight}
                  </span>
                  <Link
                    href={prod.href}
                    className="inline-flex items-center gap-1.5 font-display text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] group-hover:text-[#4F46E5] transition-colors"
                  >
                    <span>View Product</span>
                    <ChevronRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global CTA linking to the full 10-product dedicated catalogue */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
              <Layers size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm sm:text-base font-[440] text-[#102A43]">
                Looking for our complete suite of 10 enterprise products?
              </p>
              <p className="font-body text-xs sm:text-[13px] text-[#475569]">
                Explore interactive simulations, architecture briefs, and technical specifications.
              </p>
            </div>
          </div>

          <CircularRevealButton
            href="/products"
            id="products-teaser-all-btn"
            variant="primary"
            icon="arrow"
            size="md"
            className="shrink-0"
            aria-label="Explore all 10 products"
          >
            Explore All 10 Products
          </CircularRevealButton>
        </div>
      </div>
    </section>
  );
};

export default ProductsTeaserSection;

