"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import {
  CALDIM_TEXT_TIMING,
  FadeUp,
  MaskedHeading,
  SectionEyebrow,
  StaggerText,
} from "@/components/animations/Animations";

export const ProductsHero: React.FC = () => {
  const handleScrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("cinematic-showcase");
    if (target) {
      const navOffset = 80; // Account for sticky navbar height
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="products-hero"
      aria-labelledby="products-hero-heading"
      className="relative z-10 w-full h-[360px] sm:h-[380px] lg:h-[400px] flex flex-col justify-center items-center text-center bg-[#0A111E] text-white border-b border-slate-800/80 overflow-hidden select-none pt-16 sm:pt-20 lg:pt-22 pb-4"
    >
      {/* ══════════════════════════════════════════════════════════════════
          1. FULL-WIDTH RECTANGULAR COMPACT BACKGROUND VISUAL
             - Asset: public/images/our work/UI/product_screen.png
             - Compact height (~380-400px on desktop matching reference)
             - Center-cropped & scaled to highlight central software interface
             - Controlled opacity with subtle dark neutral overlay
             - Artwork and floating panels distinctly visible through overlay
          ══════════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* Scaled and center-cropped background image focusing on central panels */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/our%20work/UI/product_screen.png"
            alt="CALDIM Enterprise Software Products"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[center_48%] scale-110 sm:scale-115 lg:scale-120"
            style={{ opacity: 0.78 }}
          />
        </div>

        {/* Subtle dark neutral overlay (matching reference banner composition) */}
        <div
          className="absolute inset-0 bg-[#0B1528]/45 md:bg-[#0B1528]/40"
          aria-hidden="true"
        />

        {/* Soft radial focus scrim to subtly ensure centered typography pops with maximum contrast */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(11,21,40,0.25)_0%,_rgba(11,21,40,0.6)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. COMPACT CENTERED HERO EDITORIAL CONTENT (100% Fully Opaque)
             - Centered Label: OUR PRODUCTS
             - Centered Heading:
                 Intelligent Software. Designed for Real-World Impact.
             - Centered Description:
                 Explore CALDIM's software products, built to simplify
                 complex workflows, enhance productivity, and deliver
                 meaningful digital experiences.
             - Centered CTA:
                 Explore Our Products ↓
          ══════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-4xl mx-auto px-5 sm:px-8 relative z-10 flex flex-col items-center">
        {/* Small Category Label */}
        <SectionEyebrow trigger="mount" className="mb-2.5 sm:mb-3">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.14em] shadow-xs backdrop-blur-xs"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              color: "#60A5FA"
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
            <span>OUR PRODUCTS</span>
          </div>
        </SectionEyebrow>

        {/* Main Heading (Pure Crisp White #FFFFFF overriding globals.css dark h1) */}
        <MaskedHeading
          as="h1"
          id="products-hero-heading"
          trigger="mount"
          className="font-display text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-extrabold !text-white tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-2.5 max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
          style={{ color: "#FFFFFF" }}
        >
          Intelligent Software. Designed for Real-World Impact.
        </MaskedHeading>

        {/* Body Description (Global Dark Secondary Text #D6D6D6) */}
        <StaggerText
          trigger="mount"
          delay={CALDIM_TEXT_TIMING.subheading.delay}
          className="font-sans text-xs sm:text-sm lg:text-[14.5px] max-w-2xl leading-relaxed font-normal mb-5 sm:mb-6 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]"
          style={{ color: "#D6D6D6" }}
        >
          Explore CALDIM&apos;s software products, built to simplify complex
          workflows, enhance productivity, and deliver meaningful digital
          experiences.
        </StaggerText>

        {/* Smooth-Scrolling CTA Button */}
        <FadeUp delay={CALDIM_TEXT_TIMING.cta.delay} className="flex items-center justify-center">
          <Button
            type="button"
            onClick={handleScrollToProducts}
            variant="light"
            size="md"
            icon="arrow-down"
            className="rounded-full"
            aria-label="Explore Our Products (scroll to showcase)"
          >
            Explore Our Products
          </Button>
        </FadeUp>
      </div>
    </section>
  );
};

export default ProductsHero;
