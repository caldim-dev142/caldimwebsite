"use client";

import React from "react";
import { UNIVERSE_PRODUCTS } from "./types";

interface ConduitNetworkProps {
  selectedProduct: string | null;
  hoveredProduct: string | null;
  reducedMotion?: boolean;
}

export const ConduitNetwork: React.FC<ConduitNetworkProps> = ({
  selectedProduct,
  hoveredProduct,
  reducedMotion = false,
}) => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-10"
      viewBox="0 0 500 500"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="conduitGlowActive" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <filter id="conduitFilter" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#2563EB" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Render the 4 Conduits */}
      {UNIVERSE_PRODUCTS.map((prod) => {
        const isSelected = selectedProduct === prod.id;
        const isHovered = hoveredProduct === prod.id;
        const isOtherActive = (selectedProduct || hoveredProduct) && !isSelected && !isHovered;

        let strokeClass = "stroke-[#CBD5E1] stroke-[1.5] stroke-dasharray-[6_6] opacity-50";
        if (isSelected || isHovered) {
          strokeClass = "stroke-[url(#conduitGlowActive)] stroke-[2.5] opacity-100 filter-[url(#conduitFilter)]";
        } else if (isOtherActive) {
          strokeClass = "stroke-[#CBD5E1] stroke-[1] stroke-dasharray-[4_6] opacity-20";
        }

        return (
          <g key={prod.id}>
            {/* The SVG bezier conduit */}
            <path
              id={`path-${prod.id}`}
              d={prod.conduitPath}
              fill="none"
              className={`transition-all duration-300 ${strokeClass}`}
            />

            {/* Anchor pulse circles at the ends */}
            <circle
              cx={prod.conduitPath.split(" ")[1]}
              cy={prod.conduitPath.split(" ")[2]}
              r={isSelected || isHovered ? "4" : "3"}
              className={`transition-all duration-300 ${
                isSelected || isHovered ? "fill-[#2563EB]" : "fill-[#94A3B8]"
              }`}
            />
          </g>
        );
      })}

      {/* Dynamic Data Pulses on Conduits (disabled if reducedMotion) */}
      {!reducedMotion && (
        <>
          {/* Subtle CSS pulse dots traversing along conduits */}
          <circle r="3" fill="#2563EB" className="animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-60">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M 105 52 C 140 100, 160 160, 200 200" />
          </circle>
          <circle r="3" fill="#6366F1" className="animate-[ping_3.8s_cubic-bezier(0,0,0.2,1)_infinite] opacity-60">
            <animateMotion dur="3.8s" repeatCount="indefinite" path="M 395 52 C 360 100, 340 160, 300 200" />
          </circle>
          <circle r="3" fill="#4F46E5" className="animate-[ping_3.4s_cubic-bezier(0,0,0.2,1)_infinite] opacity-60">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M 105 448 C 140 400, 160 340, 200 300" />
          </circle>
          <circle r="3" fill="#2563EB" className="animate-[ping_3.6s_cubic-bezier(0,0,0.2,1)_infinite] opacity-60">
            <animateMotion dur="3.6s" repeatCount="indefinite" path="M 395 448 C 360 400, 340 340, 300 300" />
          </circle>
        </>
      )}
    </svg>
  );
};

