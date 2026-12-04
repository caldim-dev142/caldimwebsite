"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface ServiceItemData {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  category: string;
  gradient: string;
  glowColor: string;
}

const SERVICES: ServiceItemData[] = [
  {
    id: "web-design-development",
    number: "01",
    title: "Custom Web Design & Development",
    description:
      "Building modern, responsive websites with exceptional performance, engaging interfaces and seamless user experiences.",
    imageSrc: "/images/our%20work/custom_website_design.png",
    category: "Web Engineering",
    // Deep emerald green gradient
    gradient:
      "linear-gradient(135deg, rgba(6, 78, 59, 0.92) 0%, rgba(4, 120, 87, 0.94) 50%, rgba(2, 44, 34, 0.98) 100%)",
    glowColor: "rgba(16, 185, 129, 0.35)",
  },
  {
    id: "mobile-app-development",
    number: "02",
    title: "Mobile App Design & Development",
    description:
      "Creating innovative mobile applications with intuitive interfaces, smooth functionality and scalable architecture.",
    imageSrc: "/images/our%20work/mobile_app%20design%20and%20development%20%20.png",
    category: "Mobile Solutions",
    // Blue and cyan gradient
    gradient:
      "linear-gradient(135deg, rgba(2, 132, 199, 0.92) 0%, rgba(6, 182, 212, 0.94) 50%, rgba(12, 74, 96, 0.98) 100%)",
    glowColor: "rgba(6, 182, 212, 0.35)",
  },
  {
    id: "ui-ux-design-prototyping",
    number: "03",
    title: "UI/UX Design & Prototyping",
    description:
      "Transforming ideas into intuitive digital experiences through wireframes, interactive prototypes and user-centered design.",
    imageSrc: "/images/our%20work/UI/UX%20Design%20&%20Prototyping.png",
    category: "Product Design",
    // Golden yellow and amber gradient
    gradient:
      "linear-gradient(135deg, rgba(180, 83, 9, 0.92) 0%, rgba(217, 119, 6, 0.94) 50%, rgba(120, 53, 15, 0.98) 100%)",
    glowColor: "rgba(245, 158, 11, 0.35)",
  },
  {
    id: "website-redesign-optimization",
    number: "04",
    title: "Website Redesign & Optimization",
    description:
      "Modernizing existing websites with improved visual design, responsive layouts, optimized performance and better user experiences.",
    imageSrc: "/images/our%20work/UI/Website%20Redesign%20&%20Optimization.png",
    category: "Site Optimization",
    // Purple and violet gradient
    gradient:
      "linear-gradient(135deg, rgba(109, 40, 217, 0.92) 0%, rgba(139, 92, 246, 0.94) 50%, rgba(76, 29, 149, 0.98) 100%)",
    glowColor: "rgba(168, 85, 247, 0.35)",
  },
  {
    id: "ai-solutions-automation",
    number: "05",
    title: "AI Solutions & Automation",
    description:
      "Integrating intelligent AI solutions and automation to simplify workflows, improve productivity and transform business operations.",
    imageSrc: "/images/our%20work/UI/AI%20Solutions%20&%20Automation.png",
    category: "Applied AI",
    // Teal and turquoise gradient
    gradient:
      "linear-gradient(135deg, rgba(13, 148, 136, 0.92) 0%, rgba(20, 184, 166, 0.94) 50%, rgba(17, 94, 89, 0.98) 100%)",
    glowColor: "rgba(20, 184, 166, 0.35)",
  },
  {
    id: "seo-digital-growth",
    number: "06",
    title: "SEO & Digital Growth",
    description:
      "Improving online visibility through search optimization, analytics and data-driven digital growth strategies.",
    imageSrc: "/images/our%20work/UI/SEO%20&%20Digital%20Growth.png",
    category: "Digital Growth",
    // Lavender and indigo gradient
    gradient:
      "linear-gradient(135deg, rgba(79, 70, 229, 0.92) 0%, rgba(99, 102, 241, 0.94) 50%, rgba(49, 46, 129, 0.98) 100%)",
    glowColor: "rgba(99, 102, 241, 0.35)",
  },
];

interface ServiceCardProps {
  service: ServiceItemData;
  isTapped: boolean;
  onToggleTap: () => void;
  shouldReduceMotion: boolean | null;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  isTapped,
  onToggleTap,
  shouldReduceMotion,
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const isActive = isHovered || isTapped;

  return (
    <div
      data-service-card-id={service.id}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      aria-label={`${service.number} - ${service.title}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={onToggleTap}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggleTap();
        }
      }}
      className="group relative w-full aspect-[16/10.5] sm:aspect-[16/10.5] lg:aspect-[16/10] rounded-[10px] overflow-hidden bg-[#12161E] border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 transition-shadow duration-300"
    >
      {/* ── 1. Base Service Image with Subtle Zoom on Hover ── */}
      <Image
        src={service.imageSrc}
        alt={service.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        priority={false}
        className={`object-cover object-center pointer-events-none transition-transform duration-700 ease-out will-change-transform ${
          isActive ? "scale-105" : "scale-100"
        }`}
      />

      {/* ── 2. Subtle Dark Scrim Overlay (Ensures continuous readability in initial state) ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25 pointer-events-none z-10"
      />

      {/* ── 3. Smooth COLOR-FADE Individual Gradient Overlay ──
          - NO sliding, NO translateY, NO directional wipe
          - Smooth opacity transition: 600ms cubic-bezier(0.16, 1, 0.3, 1)
      ── */}
      <div
        aria-hidden={!isActive}
        style={{
          background: service.gradient,
          opacity: isActive ? 1 : 0,
          transition: shouldReduceMotion
            ? "opacity 0.2s ease"
            : "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1)",
          backdropFilter: isActive ? "blur(4px)" : "none",
          WebkitBackdropFilter: isActive ? "blur(4px)" : "none",
        }}
        className="absolute inset-0 z-20 pointer-events-none"
      />

      {/* ── 4. Card Content: Number, Title, and Fade-in Description ──
          - Both Number and Title remain stationary (zero translateY)
          - Description smoothly fades into view via opacity (400ms)
      ── */}
      <div className="absolute inset-0 z-30 p-4 sm:p-5 flex flex-col justify-between pointer-events-none">
        
        {/* Top Header: Service Number Badge (Clean, compact) */}
        <div className="flex items-center justify-between">
          <span
            style={{ color: "#FFFFFF" }}
            className="font-mono text-[11px] sm:text-xs font-bold tracking-widest px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md border border-white/20 shadow-sm"
          >
            {service.number}
          </span>
        </div>

        {/* Bottom Area: Title and Fade-in Description */}
        <div>
          {/* Service Title: Stationary, Pure White */}
          <h3
            style={{ color: "#FFFFFF" }}
            className="font-display text-[15px] sm:text-[17px] lg:text-[18px] font-bold leading-snug tracking-tight mb-1"
          >
            {service.title}
          </h3>

          {/* Service Description: Smooth Opacity Fade (400ms, zero translation) */}
          <div
            style={{
              opacity: isActive ? 1 : 0,
              transition: shouldReduceMotion
                ? "opacity 0.2s ease"
                : "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="min-h-[44px]"
          >
            <p
              style={{ color: "rgba(255, 255, 255, 0.94)" }}
              className="font-sans text-[12px] sm:text-[12.8px] leading-relaxed font-normal"
            >
              {service.description}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export interface WhatWeDoBestProps {
  className?: string;
}

export const WhatWeDoBest: React.FC<WhatWeDoBestProps> = ({ className = "" }) => {
  const shouldReduceMotion = useReducedMotion();
  // Mobile tap tracking: single active card at a time on mobile
  const [activeTappedId, setActiveTappedId] = useState<string | null>(null);

  const handleToggleTap = useCallback((id: string) => {
    setActiveTappedId((current) => (current === id ? null : id));
  }, []);

  return (
    <section
      id="what-we-do-best"
      aria-labelledby="what-we-do-best-heading"
      className={`relative z-30 w-full min-h-screen lg:min-h-svh flex flex-col justify-center py-6 sm:py-8 lg:py-6 bg-[#FFFFFF] text-[#27313A] ${className}`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 flex flex-col justify-center">
        
        {/* ── Section Header: Left-Aligned Standard "What We Do Best" ── */}
        <div className="text-left max-w-2xl mb-6 sm:mb-8">
          <SectionEyebrow className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-[11px] sm:text-xs font-mono text-[#56616D] font-semibold uppercase tracking-[0.16em] mb-2.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            CORE CAPABILITIES
          </SectionEyebrow>

          <MaskedHeading
            as="h2"
            id="what-we-do-best-heading"
            style={{ color: "#27313A" }}
            className="font-display text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight leading-[1.12] mb-2"
          >
            What We Do Best
          </MaskedHeading>

          <StaggerText
            style={{ color: "#56616D" }}
            className="font-sans text-xs sm:text-sm leading-relaxed max-w-lg font-normal"
          >
            Explore our diverse range of services designed to elevate your business and engage your audience effectively.
          </StaggerText>
        </div>

        {/* ── Six Service Cards (Desktop 3, Tablet 2, Mobile 1) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isTapped={activeTappedId === service.id}
              onToggleTap={() => handleToggleTap(service.id)}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatWeDoBest;
