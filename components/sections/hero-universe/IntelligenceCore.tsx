"use client";

import React from "react";
import { Cpu } from "lucide-react";

interface IntelligenceCoreProps {
  selectedProduct: string | null;
  activeProductName?: string;
  isOpening?: boolean;
}

export const IntelligenceCore: React.FC<IntelligenceCoreProps> = ({
  selectedProduct,
  activeProductName,
  isOpening = false,
}) => {
  return (
    <div
      id="coreHub"
      className={`relative z-20 flex flex-col items-center justify-center text-center rounded-[24px] sm:rounded-[28px] bg-white/95 backdrop-blur-md border transition-all duration-300 select-none ${
        selectedProduct
          ? "border-[#2563EB] shadow-[0_16px_48px_rgba(37,99,235,0.22),0_0_32px_rgba(99,102,241,0.2)]"
          : "border-[#CBD5E1] shadow-[0_12px_36px_rgba(16,42,67,0.10),0_0_24px_rgba(37,99,235,0.06)]"
      } w-[92px] h-[92px] sm:w-[104px] sm:h-[104px] lg:w-[124px] lg:h-[124px] p-2 sm:p-2.5 lg:p-3`}
      style={{
        transform: "translateZ(24px)",
      }}
    >
      {/* Ambient Breathing Aura */}
      <div
        className="absolute -inset-2 rounded-[32px] sm:rounded-[36px] border border-[#2563EB]/25 pointer-events-none animate-pulse"
        style={{ animationDuration: "3.5s" }}
        aria-hidden="true"
      />

      {/* Central Tech Emblem */}
      <div
        className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#2563EB] via-[#6366F1] to-[#8B5CF6] flex items-center justify-center text-white mb-1 shadow-[0_4px_12px_rgba(37,99,235,0.25)] transition-transform duration-300"
        aria-hidden="true"
      >
        <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-4.5 lg:h-4.5" />
      </div>

      {/* Core Typography */}
      <div className="font-mono text-[8px] sm:text-[9px] lg:text-[10px] font-bold tracking-[0.12em] text-[#102A43] uppercase leading-tight">
        CALDIM CORE
      </div>
      <div className="text-[6.5px] sm:text-[7.5px] lg:text-[8px] font-semibold text-[#64748B] uppercase tracking-[0.06em] mt-0.5">
        INTELLIGENCE HUB
      </div>

      {/* Dynamic Sync Status Pill */}
      <div
        className={`mt-1 sm:mt-1.5 inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full border font-mono text-[6.5px] sm:text-[7px] lg:text-[7.5px] font-bold uppercase tracking-wider transition-colors duration-200 ${
          selectedProduct
            ? "bg-blue-600 text-white border-blue-600 shadow-[0_2px_8px_rgba(37,99,235,0.3)]"
            : "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]"
        }`}
      >
        <span
          className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${
            selectedProduct ? "bg-white animate-ping" : "bg-[#2563EB] animate-pulse"
          }`}
          aria-hidden="true"
        />
        <span className="truncate max-w-[70px] sm:max-w-[85px]">
          {selectedProduct && activeProductName ? `SYNC: ${activeProductName}` : "AUTONOMOUS"}
        </span>
      </div>
    </div>
  );
};

