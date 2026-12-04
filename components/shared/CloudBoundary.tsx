"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface CloudBoundaryProps {
  /**
   * Position of the cloud boundary relative to its section:
   * - "bottom": Sits at bottom of section and overlaps DOWN into the next section
   * - "top": Sits at top of section and overlaps UP into the previous section
   */
  position?: "top" | "bottom";
  /**
   * Fill color of the cloud silhouette. Must match the section it originates from:
   * - e.g., "#EDF4FF" for Soft Sky Blue sections
   * - e.g., "#FFFFFF" for Clean White sections
   * - e.g., "#DCEAFF" for Light Blue sections
   */
  fillColor?: string;
  /**
   * Height in pixels across responsive breakpoints:
   * Default: h-10 sm:h-14 lg:h-18
   */
  className?: string;
  /**
   * Whether to include subtle entrance animation
   */
  animate?: boolean;
}

/**
 * Organic scalloped cloud boundary SVG matching Reference 1 & 2.
 * Soft, gentle rhythmic parabolic arcs resembling cumulus cloud tops.
 * Designed with a 1440x72 viewBox that scales responsively without horizontal overflow.
 */
export const CloudBoundary: React.FC<CloudBoundaryProps> = ({
  position = "bottom",
  fillColor = "#FFFFFF",
  className = "",
  animate = true,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isBottom = position === "bottom";

  // SVG Path for an organic 7-scallop cloud boundary
  // Width: 1440, Height: 72
  // When at bottom: scallops point DOWN into the section below
  // When at top: scallops point UP into the section above
  const pathData = isBottom
    ? "M 0 0 L 0 16 C 60 48, 140 48, 200 16 C 260 56, 360 56, 430 18 C 500 52, 590 52, 660 18 C 730 60, 840 60, 920 20 C 990 54, 1080 54, 1150 18 C 1220 58, 1320 58, 1380 20 C 1410 32, 1430 32, 1440 20 L 1440 0 Z"
    : "M 0 72 L 0 56 C 60 24, 140 24, 200 56 C 260 16, 360 16, 430 54 C 500 20, 590 20, 660 54 C 730 12, 840 12, 920 52 C 990 18, 1080 18, 1150 54 C 1220 14, 1320 14, 1380 52 C 1410 40, 1430 40, 1440 52 L 1440 72 Z";

  return (
    <div
      aria-hidden="true"
      className={`absolute left-0 right-0 w-full overflow-hidden pointer-events-none select-none z-20 ${
        isBottom
          ? "bottom-0 translate-y-[98%]"
          : "top-0 -translate-y-[98%]"
      } ${className}`}
      style={{
        filter: isBottom
          ? "drop-shadow(0 6px 12px rgba(23, 25, 28, 0.03))"
          : "drop-shadow(0 -6px 12px rgba(23, 25, 28, 0.03))",
      }}
    >
      <motion.svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        initial={shouldReduceMotion || !animate ? false : { opacity: 0, y: isBottom ? -6 : 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-10 sm:h-14 lg:h-18 block"
      >
        <path d={pathData} fill={fillColor} />
      </motion.svg>
    </div>
  );
};

export default CloudBoundary;
