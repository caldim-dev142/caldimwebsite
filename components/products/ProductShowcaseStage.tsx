"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Activity } from "lucide-react";
import { ButterflyBoundary } from "@/components/shared/ButterflyBoundary";
import { Button } from "@/components/ui/Button";
import { CaldimVideoPlayer } from "@/components/products/CaldimVideoPlayer";

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  tagline?: string;
  description: string;
  color: string;
  iconName: string;
  theme?: "dark" | "light";
  videoTagline?: string;
  mediaTitle?: string;
  architectureHighlight?: string;
  metrics: string[];
  unsplashUrl: string;
  videoUrl: string;
  capabilities?: string[];
  hidden?: boolean;
}

export interface ProductShowcaseStageProps {
  product: ProductItem;
  index: number;
  totalProducts: number;
  prevProduct?: ProductItem;
  nextProduct?: ProductItem;
  stageRole?: "standalone" | "pinned-white" | "rising-dark" | "white-normal" | "dark-normal";
  hasSculptedTop?: boolean;
  hasSculptedBottom?: boolean;
  themeOverride?: "dark" | "light";
}

export const ProductShowcaseStage: React.FC<ProductShowcaseStageProps> = ({
  product,
  index,
  totalProducts,
  prevProduct,
  nextProduct,
  stageRole,
  hasSculptedTop: explicitSculptedTop,
  hasSculptedBottom: explicitSculptedBottom,
  themeOverride,
}) => {
  // Theme determination: Repeating 2-WHITE + 1-DARK pattern ((index + 1) % 3 === 0 is dark)
  const isDark = themeOverride !== undefined
    ? themeOverride === "dark"
    : (index + 1) % 3 === 0;
  const theme: "dark" | "light" = isDark ? "dark" : "light";
  const stageNumber = (index + 1).toString().padStart(2, "0");

  // Symmetrical butterfly boundaries for dark stages (top: true, bottom: true)
  // Clean rectangular boundaries for white stages (top: false, bottom: false)
  const hasSculptedTop =
    explicitSculptedTop !== undefined
      ? explicitSculptedTop
      : isDark;

  const hasSculptedBottom =
    explicitSculptedBottom !== undefined
      ? explicitSculptedBottom
      : isDark;

  const isStandalone = index === 0 || stageRole === "standalone";

  // Resolve stage class based on stageRole, sequence, and theme
  let stageClass = "product-stage-rect-white product-stage-white-normal";
  if (stageRole === "pinned-white") {
    stageClass = "stage-pinned-white product-stage-white-pinned";
  } else if (stageRole === "rising-dark") {
    stageClass = "stage-rising-dark product-stage-black-rising product-stage-butterfly-dark";
  } else if (isStandalone) {
    stageClass = "product-stage-top-white product-stage-standalone";
  } else if (isDark) {
    stageClass = "product-stage-butterfly-dark product-stage-dark-normal";
  } else {
    stageClass = "product-stage-rect-white product-stage-white-normal";
  }

  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Alternating layout requirement:
  // - Product 1, 3, 5, 7, 9, 11 (index 0, 2, 4, 6, 8, 10): Video LEFT | Content RIGHT
  // - Product 2, 4, 6, 8, 10 (index 1, 3, 5, 7, 9): Content LEFT | Video RIGHT
  // - Mobile (< lg): Video always order-1 (top), Content always order-2 (bottom)
  const isAlternated = index % 2 === 1;

  // Natural document scrolling: lock media scale to 1 across all stages (no scroll-triggered resizing of videos)
  const mediaScale = 1;

  // Determine media assets
  const isCalcart = product.id === "calcart";
  const imageSrc = isCalcart ? "/images/products/calcart.png" : product.unsplashUrl;

  // Verified capabilities slice (3–4 items)
  const displayMetrics = product.metrics && product.metrics.length > 0
    ? product.metrics.slice(0, 4)
    : (product.capabilities ? product.capabilities.slice(0, 4) : []);

  return (
    <div
      ref={containerRef}
      id={`stage-${product.id}`}
      className={stageClass}
    >
      <div className="product-stage-content">
        <ButterflyBoundary
          id={`boundary-${product.id}`}
          hasSculptedTop={hasSculptedTop}
          hasSculptedBottom={hasSculptedBottom}
          theme={theme}
          strokeColor={isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(75, 85, 99, 0.16)"}
          className={`w-full h-full ${isStandalone
            ? "min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-90px)] lg:min-h-[calc(100svh-90px)] py-8 sm:py-10 lg:py-8"
            : "min-h-screen lg:min-h-svh py-16 sm:py-20 lg:py-0"
            } flex items-center ${isDark
              ? `bg-[#000000] text-white`
              : `bg-[#FFFFFF] text-[#27313A]`
            }`}
        >
          {/* Subtle Ambient Depth Lighting */}
          {isDark ? (
            <>
              <motion.div
                animate={{ opacity: [0.08, 0.15, 0.08], scale: [1, 1.04, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/12 w-[600px] h-[600px] bg-blue-600/[0.08] rounded-full blur-[140px] pointer-events-none"
                aria-hidden="true"
              />
              <motion.div
                animate={{ opacity: [0.05, 0.10, 0.05], scale: [1, 1.06, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-1/12 w-[550px] h-[550px] bg-blue-500/[0.06] rounded-full blur-[140px] pointer-events-none"
                aria-hidden="true"
              />
            </>
          ) : (
            <>
              <motion.div
                animate={{ opacity: [0.03, 0.06, 0.03] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/12 w-[550px] h-[550px] bg-[#46515A]/[0.04] rounded-full blur-[140px] pointer-events-none"
                aria-hidden="true"
              />
              <motion.div
                animate={{ opacity: [0.02, 0.05, 0.02] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-1/12 w-[500px] h-[500px] bg-[#B39A75]/[0.04] rounded-full blur-[130px] pointer-events-none"
                aria-hidden="true"
              />
            </>
          )}

          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">

              {/* ─────────────────────────────────────────────────────────────
                  MEDIA COLUMN (67% width)
                  Desktop: lg:col-span-8 (~67% of panel)
                  Alternating Order:
                    - Product 1, 3, 5, 7, 9, 11: Video LEFT (lg:order-1)
                    - Product 2, 4, 6, 8, 10: Video RIGHT (lg:order-2)
                  Mobile (< lg): Always order-1 (Video top)
                 ───────────────────────────────────────────────────────────── */}
              <div className={`lg:col-span-8 w-full flex flex-col justify-center ${isAlternated ? "lg:order-2 order-1" : "lg:order-1 order-1"}`}>
                <motion.div
                  style={{ scale: mediaScale, transformOrigin: "center center" }}
                  className="will-change-transform w-full"
                >
                  <CaldimVideoPlayer
                    productId={product.id}
                    productName={product.name}
                    category={product.category}
                    videoUrl={product.videoUrl}
                    posterSrc={imageSrc}
                    posterAlt={`${product.name} Application Interface Screen`}
                    isDark={isDark}
                    priorityPoster={index < 2}
                    autoPlayWhenVisible={true}
                  />
                </motion.div>
              </div>

              {/* ─────────────────────────────────────────────────────────────
                  CONTENT COLUMN: EDITORIAL CONTENT & VERIFIED CAPABILITIES (33%)
                  Desktop: lg:col-span-4 (~33% of panel)
                  Alternating Order:
                    - Product 1, 3, 5, 7, 9, 11: Content RIGHT (lg:order-2)
                    - Product 2, 4, 6, 8, 10: Content LEFT (lg:order-1)
                  Mobile (< lg): Always order-2 (Content bottom)
                  Staggered entrance coordinated with scroll position
                 ───────────────────────────────────────────────────────────── */}
              <div className={`lg:col-span-4 w-full flex flex-col justify-center ${isAlternated ? "lg:order-1 order-2" : "lg:order-2 order-2"}`}>

                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0 }}
                  className="flex items-center gap-2 mb-2.5"
                >
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${isDark ? "!text-[#60A5FA]" : "!text-[#2563EB]"
                      }`}
                    style={{ color: isDark ? "#60A5FA" : "#2563EB" }}
                  >
                    {stageNumber} • {product.category.toUpperCase()}
                  </span>
                </motion.div>

                {/* 2. Masked Upward Reveal: Display Product Heading */}
                <div className="overflow-hidden pb-1 -mb-1">
                  <motion.h2
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
                    className={`font-display text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-extrabold tracking-tight leading-[1.08] mb-3 ${isDark ? "!text-white" : "!text-[#27313A]"
                      }`}
                    style={{ color: isDark ? "#FFFFFF" : "#27313A" }}
                  >
                    {product.name}
                  </motion.h2>
                </div>

                {/* 3. Positioning Statement / Tagline */}
                {product.tagline && (
                  <motion.p
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.50, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
                    className={`font-sans text-sm sm:text-base font-semibold leading-snug mb-3.5 ${isDark ? "!text-[#D6D6D6]" : "!text-[#27313A]"
                      }`}
                    style={{ color: isDark ? "#D6D6D6" : "#27313A" }}
                  >
                    {product.tagline}
                  </motion.p>
                )}

                {/* 4. Concise Product Description with gentle rise */}
                <motion.p
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                  transition={{ duration: 0.50, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
                  className={`font-sans text-xs sm:text-[13px] leading-relaxed mb-5 font-normal ${isDark ? "!text-[#D6D6D6]" : "!text-[#56616D]"
                    }`}
                  style={{ color: isDark ? "#D6D6D6" : "#56616D" }}
                >
                  {product.description}
                </motion.p>

                {/* 5. Verified Operational Capabilities: Staggered entrance */}
                <div className="flex flex-col gap-2 mb-6">
                  {displayMetrics.map((capability, cIdx) => (
                    <motion.div
                      key={cIdx}
                      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                      transition={{
                        duration: 0.42,
                        delay: 0.20 + cIdx * 0.06,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs sm:text-[12.5px] font-medium transition-colors ${isDark
                        ? "bg-white/[0.06] border-white/15 !text-white hover:bg-white/[0.10]"
                        : "bg-[#F8FAFC] border-[#D9E2EE] !text-[#27313A] hover:bg-white"
                        }`}
                      style={{ color: isDark ? "#FFFFFF" : "#27313A" }}
                    >
                      <CheckCircle2
                        size={14}
                        className={`shrink-0 mt-0.5 ${isDark ? "text-[#60A5FA]" : "text-[#2563EB]"
                          }`}
                      />
                      <span className="leading-snug">{capability}</span>
                    </motion.div>
                  ))}
                </div>

                {/* 6. Coordinated Action Row with Global Button System */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                  transition={{ duration: 0.45, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center gap-3 pt-1"
                >
                  <Button
                    href={`/products/${product.id}`}
                    variant={isDark ? "light" : "primary"}
                    size="sm"
                    icon="arrow"
                    aria-label={`Explore ${product.name}`}
                  >
                    <span>Explore {product.name}</span>
                  </Button>

                  <Button
                    href="#specification-matrix"
                    variant={isDark ? "outline-dark" : "secondary"}
                    size="sm"
                    aria-label="Compare specifications"
                  >
                    <Activity size={13} className="mr-1.5" />
                    <span>Compare Spec</span>
                  </Button>
                </motion.div>

              </div>

            </div>
          </div>
        </ButterflyBoundary>
      </div>
    </div>
  );
};
