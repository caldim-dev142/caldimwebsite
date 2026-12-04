"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface PrecisionCarriageProps {
  isMoving: boolean;
  travelDirection: "left" | "right" | "none";
}

/**
 * CALDIM Precision Mechanical Carriage
 *
 * Restrained Swiss industrial indicator engineered to glide along the
 * 1px horizontal guideway track beneath active desktop/tablet navigation stations.
 * Features a 44px CNC-proportioned housing (#071B34), machined datum end-caps,
 * high-definition precision blue optical core (#2563EB), cyan vernier index tip,
 * and a subtle directional cyan trail during transit.
 */
export const PrecisionCarriage: React.FC<PrecisionCarriageProps> = ({
  isMoving,
  travelDirection,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isMovingLeft = travelDirection === "left";

  return (
    <div
      className="relative flex flex-col items-center pointer-events-none select-none w-[44px] h-[12px]"
      aria-hidden="true"
    >
      {/* Subtle directional cyan motion trail while travelling */}
      {!shouldReduceMotion && isMoving && travelDirection !== "none" && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0.3 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={`absolute bottom-[3px] h-[2px] w-11 rounded-full pointer-events-none ${
            isMovingLeft
              ? "left-[40px] bg-gradient-to-r from-[#06B6D4]/80 via-[#2563EB]/30 to-transparent"
              : "right-[40px] bg-gradient-to-l from-[#06B6D4]/80 via-[#2563EB]/30 to-transparent"
          }`}
          style={{
            transformOrigin: isMovingLeft ? "left center" : "right center",
          }}
        />
      )}

      {/* Sharpened Vernier Datum Pointer rising toward active navigation station */}
      <div className="flex flex-col items-center">
        <div className="w-[3px] h-[1.5px] rounded-t-[1px] bg-[#06B6D4]" />
        <div className="w-[2.5px] h-[2.5px] bg-[#2563EB]" />
      </div>

      {/* Precision Machined Carriage Housing riding on the 1px guide rail */}
      <div className="relative w-[44px] h-[7px] rounded-[2px] bg-[#071B34] border border-[#1E3A5F] shadow-[0_2px_6px_rgba(7,27,52,0.28)] flex items-center justify-between px-[3px] overflow-hidden">
        {/* Left Machined Titanium Collar Mark */}
        <div className="w-[3px] h-[3px] rounded-[0.5px] bg-slate-400/70" />

        {/* Central Precision Blue Optical Index Bar */}
        <div
          className={`h-[3px] w-[24px] rounded-[1px] transition-colors duration-200 ${
            isMoving ? "bg-[#06B6D4]" : "bg-[#2563EB]"
          }`}
        />

        {/* Right Machined Titanium Collar Mark */}
        <div className="w-[3px] h-[3px] rounded-[0.5px] bg-slate-400/70" />

        {/* Leading Cyan Datum Micro-Edge matching travel direction */}
        <div
          className={`absolute top-0 bottom-0 w-[2px] transition-opacity duration-200 bg-[#06B6D4] ${
            isMoving && travelDirection !== "none" ? "opacity-100" : "opacity-0"
          } ${isMovingLeft ? "left-0" : "right-0"}`}
        />
      </div>
    </div>
  );
};

// Compatibility exports preserving existing module references
export const AutonomousVehicle = PrecisionCarriage;
export default PrecisionCarriage;
