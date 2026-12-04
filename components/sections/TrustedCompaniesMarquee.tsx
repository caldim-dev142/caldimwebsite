"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface TrustedClient {
  name: string;
  logo: string;
}

export const TRUSTED_CLIENTS: TrustedClient[] = [
  { name: "Steel Fab Enterprises", logo: "/clients/steel%20fab%20img.png" },
  { name: "Servotech", logo: "/clients/servotech%20img.png" },
  { name: "Shangrila Engineers", logo: "/clients/shangrillaimg.png" },
  { name: "Voomet", logo: "/clients/voomet.png" },
  { name: "TVS", logo: "/clients/tvs.jpg" },
];

export interface TrustedCompaniesMarqueeProps {
  className?: string;
  showHeader?: boolean;
}

export const TrustedCompaniesMarquee: React.FC<TrustedCompaniesMarqueeProps> = ({
  className = "",
  showHeader = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`w-full bg-[#FFFFFF] ${className}`}>
      {showHeader && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-5">
          <span className="font-mono text-[11.5px] sm:text-xs font-semibold text-[#27313A] uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Trusted by Engineering &amp; Industrial Leaders
          </span>
          <span className="font-mono text-[10.5px] sm:text-[11px] text-[#56616D]">
            Automotive • Precision Manufacturing • Enterprise Systems
          </span>
        </div>
      )}

      {/* Seamless Infinite Auto-Scrolling Carousel with Full-Color Logos */}
      <div className="relative w-full overflow-hidden py-1">
        {/* Gradient masks for seamless edge fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex items-center gap-4 sm:gap-6 w-max"
          animate={shouldReduceMotion ? false : { x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="h-13 sm:h-14 px-6 sm:px-7 rounded-xl bg-white border border-[#D9E2EE] shadow-2xs hover:border-[#27313A]/30 hover:shadow-sm transition-all duration-200 flex items-center justify-center shrink-0 min-w-[150px] sm:min-w-[175px]"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-6 sm:max-h-7 w-auto object-contain filter-none opacity-100 transition-transform duration-200 hover:scale-105"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TrustedCompaniesMarquee;
