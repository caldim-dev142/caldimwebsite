"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Radio,
  Layers,
  Clock,
  Database,
  CheckCircle2,
  Cpu,
  Activity,
  Zap,
} from "lucide-react";
import { CALDIM_EASE } from "../animations/Animations";

interface SatelliteModule {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  metric: string;
  icon: React.ElementType;
  positionClasses: string;
  delay: number;
}

// 4 Satellite Modules with live technical telemetry (Zero text truncation)
const SATELLITE_MODULES: SatelliteModule[] = [
  {
    id: "operations",
    name: "Operations",
    subtitle: "Fleet & Telemetry",
    tag: "CALTRACK",
    metric: "12ms Latency • 99.98%",
    icon: Radio,
    positionClasses: "top-1 left-1 sm:top-3 sm:left-3",
    delay: 0.48,
  },
  {
    id: "procurement",
    name: "Procurement",
    subtitle: "Multi-Gate RFQ",
    tag: "CALBUY",
    metric: "1.4k Tx/sec • Verified",
    icon: Layers,
    positionClasses: "top-1 right-1 sm:top-3 sm:right-3",
    delay: 0.58,
  },
  {
    id: "workforce",
    name: "Workforce",
    subtitle: "Biometric Payroll",
    tag: "CalTIMS",
    metric: "42k Active • Synced",
    icon: Clock,
    positionClasses: "bottom-1 left-1 sm:bottom-3 sm:left-3",
    delay: 0.68,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "Cloud ERP & Audit",
    tag: "PMS / EMS",
    metric: "ACID Bus • Zero-Drift",
    icon: Database,
    positionClasses: "bottom-1 right-1 sm:bottom-3 sm:right-3",
    delay: 0.78,
  },
];

export const IndustrialIntelligenceHub: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeModule, setActiveModule] = useState<string | null>(null);

  return (
    <div
      className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[500px] xl:max-w-[530px] aspect-square mx-auto flex items-center justify-center select-none"
      aria-label="CALDIM Industrial Intelligence Hub Architecture Illustration"
    >
      {/* ── Soft Ambient Backlighting Glow ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <div
          className="w-4/5 h-4/5 rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(37, 99, 235, 0.05) 50%, transparent 72%)",
          }}
        />
        <div
          className="absolute w-1/2 h-1/2 rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(99, 102, 241, 0.05) 50%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Vector SVG Radar & Circuit Bus Architecture ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hubGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="streamPulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>

          {/* Sweeping Radar Scanner Conic Beam */}
          <radialGradient id="radarSweepGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#6366F1" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Orbit Guide Ring with Degree Markings */}
        <circle
          cx="250"
          cy="250"
          r="180"
          stroke="#CBD5E1"
          strokeWidth="1.2"
          strokeDasharray="4 8"
          opacity="0.6"
        />

        {/* Rotating Intermediate Reticle Ring */}
        {!shouldReduceMotion ? (
          <motion.circle
            cx="250"
            cy="250"
            r="140"
            stroke="#93C5FD"
            strokeWidth="1"
            strokeDasharray="3 6"
            opacity="0.45"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "250px 250px" }}
          />
        ) : (
          <circle
            cx="250"
            cy="250"
            r="140"
            stroke="#93C5FD"
            strokeWidth="1"
            strokeDasharray="3 6"
            opacity="0.45"
          />
        )}

        {/* Inner Hub Orbit Ring */}
        <circle
          cx="250"
          cy="250"
          r="86"
          stroke="#93C5FD"
          strokeWidth="1.2"
          strokeDasharray="2 4"
          opacity="0.7"
        />

        {/* 360° Radar Scanner Sweep Beam (Distinctive Enterprise Radar Motion) */}
        {!shouldReduceMotion && (
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "250px 250px" }}
          >
            {/* Radar scanner sweep line */}
            <line
              x1="250"
              y1="250"
              x2="250"
              y2="70"
              stroke="url(#hubGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.75"
            />
            {/* Faint scanner trail sector */}
            <path
              d="M 250 250 L 250 70 A 180 180 0 0 1 370 120 Z"
              fill="url(#radarSweepGrad)"
              opacity="0.35"
            />
          </motion.g>
        )}

        {/* 3. SVG Connection Lines Draw Outward from Center (250, 250) to Satellites */}
        {/* Top-Left: Operations (from center to 115, 110) */}
        <motion.line
          x1="250"
          y1="250"
          x2="115"
          y2="110"
          stroke={activeModule === "operations" ? "#2563EB" : "#CBD5E1"}
          strokeWidth={activeModule === "operations" ? "2" : "1.5"}
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: activeModule === "operations" ? 1 : 0.7 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.35,
            ease: CALDIM_EASE,
          }}
        />

        {/* Top-Right: Procurement (from center to 385, 110) */}
        <motion.line
          x1="250"
          y1="250"
          x2="385"
          y2="110"
          stroke={activeModule === "procurement" ? "#6366F1" : "#CBD5E1"}
          strokeWidth={activeModule === "procurement" ? "2" : "1.5"}
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: activeModule === "procurement" ? 1 : 0.7 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.35,
            ease: CALDIM_EASE,
          }}
        />

        {/* Bottom-Left: Workforce (from center to 115, 390) */}
        <motion.line
          x1="250"
          y1="250"
          x2="115"
          y2="390"
          stroke={activeModule === "workforce" ? "#2563EB" : "#CBD5E1"}
          strokeWidth={activeModule === "workforce" ? "2" : "1.5"}
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: activeModule === "workforce" ? 1 : 0.7 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.35,
            ease: CALDIM_EASE,
          }}
        />

        {/* Bottom-Right: Enterprise (from center to 385, 390) */}
        <motion.line
          x1="250"
          y1="250"
          x2="385"
          y2="390"
          stroke={activeModule === "enterprise" ? "#8B5CF6" : "#CBD5E1"}
          strokeWidth={activeModule === "enterprise" ? "2" : "1.5"}
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: activeModule === "enterprise" ? 1 : 0.7 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.35,
            ease: CALDIM_EASE,
          }}
        />

        {/* 4. Small Data-Flow Points Move Along the Paths toward Hub */}
        {!shouldReduceMotion && (
          <>
            <motion.circle
              r="3"
              fill="#2563EB"
              initial={{ cx: 115, cy: 110, opacity: 0 }}
              animate={{
                cx: [115, 195, 250],
                cy: [110, 195, 250],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.95,
              }}
            />
            <motion.circle
              r="3"
              fill="#6366F1"
              initial={{ cx: 385, cy: 110, opacity: 0 }}
              animate={{
                cx: [385, 305, 250],
                cy: [110, 195, 250],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.65,
              }}
            />
            <motion.circle
              r="3"
              fill="#2563EB"
              initial={{ cx: 115, cy: 390, opacity: 0 }}
              animate={{
                cx: [115, 195, 250],
                cy: [390, 305, 250],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2.35,
              }}
            />
            <motion.circle
              r="3"
              fill="#8B5CF6"
              initial={{ cx: 385, cy: 390, opacity: 0 }}
              animate={{
                cx: [385, 305, 250],
                cy: [390, 305, 250],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3.05,
              }}
            />
          </>
        )}
      </svg>

      {/* 1. Central CALDIM Intelligence Hub Entrance */}
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.5,
          delay: shouldReduceMotion ? 0 : 0.18,
          ease: CALDIM_EASE,
        }}
        className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-3xl bg-[#FFFFFF] border-2 border-[#CBD5E1] shadow-[0_10px_32px_rgba(16,42,67,0.09)] flex flex-col items-center justify-center p-3 text-center group hover:border-[#2563EB] transition-colors"
      >
        {/* Subtle Breathing Ring around Hub */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.45, 0.2] }}
            transition={{
              duration: 5.0,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.0,
            }}
            className="absolute inset-0 rounded-3xl border border-[#2563EB]/40 pointer-events-none"
          />
        )}

        {/* CALDIM Emblem */}
        <div className="relative w-8 h-8 sm:w-9 sm:h-9 mb-1 flex items-center justify-center">
          <Image
            src="/logo/image.png"
            alt="CALDIM Emblem"
            width={38}
            height={38}
            className="h-7 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            priority
          />
        </div>

        {/* Core Labels (Exact brand spelling: CALDIM CORE) */}
        <span className="font-mono text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#102A43] block">
          CALDIM CORE
        </span>
        <span className="font-sans text-[8px] sm:text-[8.5px] text-[#475569] font-semibold tracking-wider uppercase leading-none mt-0.5">
          Intelligence Hub
        </span>

        {/* Active Status Badge */}
        <div className="mt-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
          <span className="font-mono text-[7.5px] sm:text-[8px] font-bold text-[#2563EB] tracking-wider uppercase">
            ORCHESTRATOR
          </span>
        </div>
      </motion.div>

      {/* 2. Four Connected Modules Appear Sequentially (Wide & Crisp, Zero Truncation) */}
      {SATELLITE_MODULES.map((module) => {
        const Icon = module.icon;
        const isHovered = activeModule === module.id;

        return (
          <motion.div
            key={module.id}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : module.delay,
              ease: CALDIM_EASE,
            }}
            onMouseEnter={() => setActiveModule(module.id)}
            onMouseLeave={() => setActiveModule(null)}
            className={`absolute z-10 ${module.positionClasses}`}
          >
            <div
              className={`bg-[#FFFFFF] border rounded-2xl p-2.5 sm:p-3 sm:px-3.5 shadow-[0_4px_16px_rgba(16,42,67,0.06)] transition-all duration-200 flex items-center gap-2.5 w-[155px] sm:w-[185px] lg:w-[195px] group cursor-pointer ${
                isHovered
                  ? "border-[#2563EB] shadow-[0_8px_24px_rgba(37,99,235,0.14)] scale-[1.02]"
                  : "border-[#CBD5E1] hover:border-[#2563EB]"
              }`}
            >
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-150 shrink-0 ${
                  isHovered
                    ? "bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-sm"
                    : "bg-[#EFF6FF] border border-[#BFDBFE]/60 text-[#2563EB] group-hover:bg-gradient-to-br group-hover:from-[#2563EB] group-hover:to-[#6366F1] group-hover:text-white"
                }`}
              >
                <Icon size={15} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display text-[11px] sm:text-[12px] font-bold text-[#102A43] tracking-tight group-hover:text-[#2563EB] transition-colors whitespace-nowrap">
                    {module.name}
                  </span>
                  <span className="font-mono text-[8px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE]/60 px-1 py-0.2 rounded shrink-0">
                    {module.tag}
                  </span>
                </div>
                <span className="font-sans text-[8.5px] sm:text-[9.5px] text-[#475569] font-medium block leading-tight mt-0.5 whitespace-nowrap">
                  {module.subtitle}
                </span>
                <span className="font-mono text-[7.5px] sm:text-[8px] text-[#047857] font-semibold block leading-none mt-1">
                  {module.metric}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* 5. Selected Interface Panels Reveal with Subtle Motion & Gentle Float */}
      {/* Top Floating Interface Badge (Schema Verified Telemetry) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 1, y: [-2, 2, -2] }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 0.45, delay: 0.65, ease: CALDIM_EASE },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
              }
        }
        className="absolute top-1/4 sm:top-[22%] z-20 pointer-events-none"
      >
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFFFF]/95 border border-[#CBD5E1] shadow-[0_4px_14px_rgba(16,42,67,0.06)] backdrop-blur-xs">
          <CheckCircle2 size={12} className="text-[#059669] shrink-0" />
          <span className="font-mono text-[8.5px] sm:text-[9.5px] font-semibold text-[#102A43]">
            Schema Verified • Sub-Second Sync
          </span>
        </div>
      </motion.div>

      {/* Bottom Floating Interface Badge (10 Connected Engines) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 1, y: [2, -2, 2] }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 0.45, delay: 0.8, ease: CALDIM_EASE },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.25 },
              }
        }
        className="absolute bottom-1/4 sm:bottom-[22%] z-20 pointer-events-none"
      >
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFFFF]/95 border border-[#CBD5E1] shadow-[0_4px_14px_rgba(16,42,67,0.06)] backdrop-blur-xs">
          <Cpu size={12} className="text-[#2563EB] shrink-0" />
          <span className="font-mono text-[8.5px] sm:text-[9.5px] font-semibold text-[#102A43]">
            10 Enterprise Engines Connected
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default IndustrialIntelligenceHub;
