"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

interface BrandItem {
  name: string;
  logo: string;
  width: number;
  height: number;
  alt: string;
}

const BRANDS: BrandItem[] = [
  {
    name: "Steel Fab Enterprises",
    logo: "/clients/steel fab img.png",
    width: 180,
    height: 72,
    alt: "Steel Fab Enterprises emblem",
  },
  {
    name: "Servotech",
    logo: "/clients/servotech img.png",
    width: 180,
    height: 72,
    alt: "Servotech emblem",
  },
  {
    name: "Shangrila Engineers",
    logo: "/clients/shangrillaimg.png",
    width: 180,
    height: 72,
    alt: "Shangrila Engineers emblem",
  },
  {
    name: "Voomet",
    logo: "/clients/voomet.png",
    width: 180,
    height: 72,
    alt: "Voomet emblem",
  },
  {
    name: "TVS",
    logo: "/clients/tvs.jpg",
    width: 220,
    height: 100,
    alt: "TVS brand emblem",
  },
];

// Duplicate set to form a wide, gap-free marquee track across all display sizes
const MARQUEE_SET = [...BRANDS, ...BRANDS];

interface TrustedByProps {
  variant?: "light" | "dark";
}

export const TrustedBy: React.FC<TrustedByProps> = ({ variant = "dark" }) => {
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const shouldReduceMotion = useReducedMotion();
  const isDark = variant === "dark";

  const handleImageError = (brandName: string) => {
    setFailedImages((prev) => {
      const next = new Set(prev);
      next.add(brandName);
      return next;
    });
  };

  const renderBrandCard = (brand: BrandItem, keySuffix: string, isAriaHidden = false) => (
    <div
      key={`${brand.name}-${keySuffix}`}
      tabIndex={isAriaHidden ? -1 : 0}
      aria-hidden={isAriaHidden}
      role={isAriaHidden ? undefined : "group"}
      aria-label={isAriaHidden ? undefined : brand.alt}
      className={`group flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl h-12 sm:h-13 lg:h-14 w-[150px] sm:w-[170px] lg:w-[190px] shrink-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
        isDark
          ? "bg-white/[0.06] border border-white/10 hover:border-[#3B82F6]/60 hover:bg-white/[0.1] hover:shadow-[0_4px_16px_rgba(59,130,246,0.2)]"
          : "bg-white border border-[#CBD5E1] hover:border-[#2563EB] hover:shadow-[0_6px_20px_rgba(37,99,235,0.09)]"
      }`}
    >
      <div className="h-full w-full flex items-center justify-center relative">
        {failedImages.has(brand.name) ? (
          <span
            className={`font-display font-bold text-[11px] sm:text-xs uppercase tracking-wider text-center ${
              isDark ? "text-white" : "text-[#102A43]"
            }`}
          >
            {brand.name}
          </span>
        ) : (
          <Image
            src={brand.logo}
            alt={isAriaHidden ? "" : brand.alt}
            width={brand.width}
            height={brand.height}
            className={`h-full w-auto max-h-6 sm:max-h-7 lg:max-h-8 max-w-[110px] sm:max-w-[130px] object-contain transition-all duration-200 ease-out ${
              isDark
                ? "brightness-0 invert opacity-65 group-hover:opacity-100"
                : "filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100"
            }`}
            onError={() => handleImageError(brand.name)}
          />
        )}
      </div>
    </div>
  );

  return (
    <div
      id="trusted-by"
      className={`w-full py-3 sm:py-3.5 overflow-hidden select-none ${
        isDark
          ? "border-t border-white/10 bg-[#071B34]/90 backdrop-blur-md text-white"
          : "border-t border-[#CBD5E1]/60 bg-white/90 backdrop-blur-md text-[#102A43]"
      }`}
      aria-label="Industry Collaborations and Engagements"
    >
      <div className="container-caldim mb-2.5 flex items-center justify-between">
        {/* Subtle Section Eyebrow */}
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
          <p
            className={`font-display text-[10px] sm:text-[11.5px] font-semibold uppercase tracking-[0.15em] ${
              isDark ? "text-white/70" : "text-[#475569]"
            }`}
          >
            Industry Collaborations &amp; Ecosystem Engagements
          </p>
        </div>

        <div
          className={`hidden sm:flex items-center gap-2 font-mono text-[9.5px] ${
            isDark ? "text-white/50" : "text-[#64748B]"
          }`}
        >
          <span>5 ENTERPRISE CLIENTS</span>
          <span className={isDark ? "text-white/20" : "text-[#CBD5E1]"}>•</span>
          <span className="text-[#3B82F6] font-bold">ACTIVE DEPLOYMENTS</span>
        </div>
      </div>

      {/* Reduced-Motion Static Presentation */}
      {shouldReduceMotion ? (
        <div className="container-caldim">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 items-center">
            {BRANDS.map((brand, i) => (
              <div
                key={brand.name}
                className={`group flex items-center justify-center px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-xl h-12 sm:h-13 hover:border-[#2563EB] hover:shadow-[0_4px_16px_rgba(37,99,235,0.08)] transition-all duration-150 ${
                  i === 4
                    ? "col-span-2 sm:col-span-1 max-w-[220px] sm:max-w-none mx-auto w-full"
                    : ""
                }`}
              >
                <div className="h-full w-full flex items-center justify-center relative">
                  {failedImages.has(brand.name) ? (
                    <span className="font-display font-bold text-[11px] text-[#102A43] uppercase tracking-wider text-center">
                      {brand.name}
                    </span>
                  ) : (
                    <Image
                      src={brand.logo}
                      alt={brand.alt}
                      width={brand.width}
                      height={brand.height}
                      className="h-full w-auto max-h-6 sm:max-h-7 max-w-[110px] sm:max-w-[130px] object-contain filter grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100 transition-all duration-200 ease-out"
                      onError={() => handleImageError(brand.name)}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Continuous Horizontal Logo Marquee visible right at the bottom edge */
        <div className="relative w-full overflow-hidden">
          {/* Subtle Left & Right Soft Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 lg:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 lg:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10"
          />

          {/* Marquee Track Container (Pauses on Hover & Keyboard Focus) */}
          <div
            className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none"
            aria-label="Continuous list of industry partners"
          >
            {/* Track 1 (Accessible to Screen Readers & Keyboard Focus) */}
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 pr-3 sm:pr-4 lg:pr-5 shrink-0">
              {MARQUEE_SET.map((brand, idx) =>
                renderBrandCard(brand, `t1-${idx}`, false)
              )}
            </div>

            {/* Track 2 (Identical Duplicate for Seamless 0% -> -50% Loop) */}
            <div
              className="flex items-center gap-3 sm:gap-4 lg:gap-5 pr-3 sm:pr-4 lg:pr-5 shrink-0"
              aria-hidden="true"
            >
              {MARQUEE_SET.map((brand, idx) =>
                renderBrandCard(brand, `t2-${idx}`, true)
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrustedBy;
