"use client";

import React, { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface ProjectCardData {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  category: string;
  gradient: string;
  glowColor: string;
}

const PROJECTS: ProjectCardData[] = [
  {
    id: "brand-strategy",
    title: "Brand Strategy Implementation",
    description:
      "Developing effective brand strategies that strengthen digital identity, improve brand positioning and align business goals with customer expectations.",
    imageSrc: "/images/our%20work/brand_strategy.png",
    category: "Brand Strategy",
    // 1. Emerald green gradient
    gradient:
      "linear-gradient(180deg, rgba(6, 78, 59, 0.92) 0%, rgba(4, 120, 87, 0.94) 50%, rgba(2, 44, 34, 0.98) 100%)",
    glowColor: "rgba(16, 185, 129, 0.35)",
  },
  {
    id: "product-design",
    title: "Product Design & Innovation",
    description:
      "Creating intuitive digital product experiences through thoughtful design, usability and innovative technology solutions.",
    imageSrc: "/images/our%20work/product%20design.png",
    category: "Product Design",
    // 2. Purple gradient
    gradient:
      "linear-gradient(180deg, rgba(88, 28, 135, 0.92) 0%, rgba(126, 34, 206, 0.94) 50%, rgba(46, 16, 101, 0.98) 100%)",
    glowColor: "rgba(168, 85, 247, 0.35)",
  },
  {
    id: "software-development",
    title: "Custom Software Development",
    description:
      "Building scalable, reliable and intelligent software solutions designed to solve real-world business challenges.",
    imageSrc: "/images/our%20work/software_development.png",
    category: "Software Development",
    // 3. Electric blue gradient
    gradient:
      "linear-gradient(180deg, rgba(30, 58, 138, 0.92) 0%, rgba(37, 99, 235, 0.94) 50%, rgba(15, 23, 42, 0.98) 100%)",
    glowColor: "rgba(59, 130, 246, 0.35)",
  },
  {
    id: "technical-solutions",
    title: "Advanced Technical Solutions",
    description:
      "Delivering modern technology solutions that streamline business operations and improve efficiency through innovation.",
    imageSrc: "/images/our%20work/technical_solutions.png",
    category: "Technical Solutions",
    // 4. Cyan gradient
    gradient:
      "linear-gradient(180deg, rgba(14, 116, 144, 0.92) 0%, rgba(6, 182, 212, 0.94) 50%, rgba(8, 51, 68, 0.98) 100%)",
    glowColor: "rgba(6, 182, 212, 0.35)",
  },
  {
    id: "uiux-design",
    title: "UI/UX Design & Experience",
    description:
      "Designing user-friendly digital experiences with modern interfaces, intuitive navigation and seamless interactions.",
    imageSrc: "/images/our%20work/uiux_design.png",
    category: "UI/UX Design",
    // 5. Golden yellow gradient
    gradient:
      "linear-gradient(180deg, rgba(180, 83, 9, 0.92) 0%, rgba(217, 119, 6, 0.94) 50%, rgba(69, 26, 3, 0.98) 100%)",
    glowColor: "rgba(245, 158, 11, 0.35)",
  },
  {
    id: "web-development",
    title: "Website Development",
    description:
      "Developing responsive, high-performance websites with modern technologies and engaging user experiences.",
    imageSrc: "/images/our%20work/web_development.png",
    category: "Web Development",
    // 6. Violet gradient
    gradient:
      "linear-gradient(180deg, rgba(91, 33, 182, 0.92) 0%, rgba(109, 40, 217, 0.94) 50%, rgba(46, 16, 101, 0.98) 100%)",
    glowColor: "rgba(139, 92, 246, 0.35)",
  },
];

interface PortfolioCardProps {
  project: ProjectCardData;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  shouldReduceMotion: boolean | null;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({
  project,
  isActive,
  onActivate,
  onDeactivate,
  shouldReduceMotion,
}) => {
  return (
    <div
      data-card-id={project.id}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} - ${project.category}`}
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
      className="group relative w-full aspect-[16/11] rounded-[12px] overflow-hidden bg-[#0A0D12] border border-white/[0.08] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAD42] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      {/* ── Base Project Image (Clean & Stable: Zero Movement or Zooming) ── */}
      <Image
        src={project.imageSrc}
        alt={project.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        loading="eager"
        className="object-cover object-center select-none"
      />

      {/* ── Premium Vertical Shutter Reveal Overlay ──
          - Reveals progressively from the top edge towards the bottom edge on hover
          - Smooth cinematic cubic-bezier easing curve
          - On mouse leave, smoothly retracts towards the top edge
          - Project content is unveiled naturally as the shutter descends
      ── */}
      <div
        aria-hidden={!isActive}
        style={{
          background: project.gradient,
          clipPath: shouldReduceMotion
            ? "none"
            : isActive
            ? "inset(0% 0% 0% 0%)"
            : "inset(0% 0% 100% 0%)",
          opacity: shouldReduceMotion ? (isActive ? 1 : 0) : 1,
          transition: shouldReduceMotion
            ? "opacity 0.35s ease"
            : "clip-path 0.75s cubic-bezier(0.25, 1, 0.5, 1)",
          willChange: "clip-path",
        }}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6 sm:p-7 md:p-8 pointer-events-none"
      >
        {/* Subtle top ambient glow accent matching card color */}
        <div
          aria-hidden="true"
          style={{ background: project.glowColor }}
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 rounded-full blur-2xl pointer-events-none opacity-60"
        />

        {/* 1. Quotation Mark Icon in Warm Amber (#FFAD42) */}
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-3 sm:mb-3.5 shadow-sm shrink-0">
          <Quote
            size={20}
            className="text-[#FFAD42] fill-[#FFAD42] rotate-180"
            aria-hidden="true"
          />
        </div>

        {/* 2. Bold White Project Title */}
        <h3
          style={{ color: "#FFFFFF" }}
          className="font-display font-bold text-white text-[20px] sm:text-[23px] lg:text-[26px] leading-[1.18] tracking-tight mb-2.5 sm:mb-3 max-w-[320px]"
        >
          {project.title}
        </h3>

        {/* 3. Short Project Description in Crisp High-Contrast Text */}
        <p
          style={{ color: "rgba(255, 255, 255, 0.92)" }}
          className="font-sans text-[13px] sm:text-[14px] lg:text-[14.5px] text-slate-100/95 leading-[1.58] max-w-[330px] font-normal"
        >
          {project.description}
        </p>
      </div>
    </div>
  );
};

export interface OurWorkProps {
  className?: string;
}

export const OurWork: React.FC<OurWorkProps> = ({ className = "" }) => {
  const shouldReduceMotion = useReducedMotion();
  // Independent active card tracking: allows touch devices to toggle or desktop to focus/hover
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
      const container = document.getElementById("our-work-grid");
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
      id="our-work"
      aria-labelledby="our-work-heading"
      className={`relative z-40 w-full py-20 sm:py-24 lg:py-28 bg-[#000000] text-white overflow-hidden select-none ${className}`}
    >
      {/* ── Background Subtle Ambient Cyan/Blue Light Accents ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none opacity-10 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, rgba(25, 85, 115, 0.15) 50%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none opacity-10 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        
        {/* ── Section Header: Left-Aligned Standard "Our Work" with Elegant White Typography ── */}
        <div className="text-left max-w-2xl mb-12 sm:mb-14 lg:mb-16">
          <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-[#60A5FA] font-bold uppercase tracking-[0.16em] mb-4 shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#60A5FA]" />
            PORTFOLIO &amp; CASE STUDIES
          </SectionEyebrow>

          <MaskedHeading
            as="h2"
            id="our-work-heading"
            style={{ color: "#FFFFFF" }}
            className="font-display text-[clamp(2.4rem,4.2vw,3.8rem)] font-extrabold text-white tracking-tight leading-[1.08] mb-4"
          >
            Our Work
          </MaskedHeading>

          <StaggerText
            style={{ color: "#D6D6D6" }}
            className="font-sans text-sm sm:text-base text-[#D6D6D6] leading-relaxed max-w-lg font-normal"
          >
            A showcase of engineered enterprise software platforms, industrial solutions, and digital product experiences.
          </StaggerText>
        </div>

        {/* ── Three-Column Portfolio Image Grid (Desktop 3, Tablet 2, Mobile 1) ── */}
        <div
          id="our-work-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          {PROJECTS.map((project) => (
            <PortfolioCard
              key={project.id}
              project={project}
              isActive={activeCardId === project.id}
              onActivate={() => handleActivate(project.id)}
              onDeactivate={() => handleDeactivate(project.id)}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurWork;
