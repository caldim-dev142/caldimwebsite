"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Layers,
  Server,
  Database,
  Cpu,
  Cloud,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";

// ─────────────────────────────────────────────────────────────────────────────
// OFFICIAL HIGH-PRECISION VECTOR SVG LOGOS FOR ALL 30 GENUINE TECHNOLOGIES
// ─────────────────────────────────────────────────────────────────────────────
const TechLogos = {
  // ── Frontend ──
  React: (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  Nextjs: (
    <svg viewBox="0 0 180 180" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="90" cy="90" r="90" fill="#17191C" />
      <path
        d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.16 149.508 157.52Z"
        fill="url(#next_paint0)"
      />
      <path d="M115 54H127V126H115V54Z" fill="url(#next_paint1)" />
      <defs>
        <linearGradient id="next_paint0" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="next_paint1" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 128 128" className="w-5 h-5 shrink-0">
      <rect width="128" height="128" rx="16" fill="#3178C6" />
      <path
        d="M70.16 99.44c1.84 3.04 4.56 5.52 8.16 7.44 3.6 1.92 7.76 2.88 12.48 2.88 4.08 0 7.6-.64 10.56-1.92 2.96-1.28 5.36-3.04 7.2-5.28 1.84-2.24 3.2-4.8 4.08-7.68.88-2.88 1.32-5.92 1.32-9.12 0-3.68-.64-6.96-1.92-9.84-1.28-2.88-3.04-5.36-5.28-7.44-2.24-2.08-4.88-3.84-7.92-5.28-3.04-1.44-6.32-2.72-9.84-3.84-2.72-.88-5.2-1.84-7.44-2.88-2.24-1.04-4.16-2.24-5.76-3.6-1.6-1.36-2.8-2.96-3.6-4.8-.8-1.84-1.2-4-1.2-6.48 0-2.88.64-5.36 1.92-7.44 1.28-2.08 3.04-3.76 5.28-5.04 2.24-1.28 4.88-2.16 7.92-2.64 3.04-.48 6.24-.72 9.6-.72 3.84 0 7.52.48 11.04 1.44 3.52.96 6.64 2.48 9.36 4.56l-5.76 11.76c-2.4-1.6-5.04-2.8-7.92-3.6-2.88-.8-5.84-1.2-8.88-1.2-3.36 0-6.16.48-8.4 1.44-2.24.96-3.92 2.32-5.04 4.08-1.12 1.76-1.68 3.84-1.68 6.24 0 2.24.48 4.16 1.44 5.76.96 1.6 2.32 2.96 4.08 4.08 1.76 1.12 3.84 2.08 6.24 2.88 2.4.8 5.04 1.6 7.92 2.4 3.68 1.04 7.12 2.32 10.32 3.84 3.2 1.52 5.92 3.36 8.16 5.52 2.24 2.16 3.92 4.72 5.04 7.68 1.12 2.96 1.68 6.4 1.68 10.32 0 4.32-.8 8.16-2.4 11.52-1.6 3.36-3.84 6.16-6.72 8.4-2.88 2.24-6.32 3.92-10.32 5.04-4 1.12-8.32 1.68-12.96 1.68-5.28 0-10.32-.8-15.12-2.4-4.8-1.6-8.96-4.08-12.48-7.44l6.96-12.24zM16 41.84h48.72v12.24H44.64v54.72H31.08V54.08H16V41.84z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  TailwindCSS: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"
        fill="#38BDF8"
      />
    </svg>
  ),
  ReactNative: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <rect x="5" y="2" width="14" height="20" rx="3" stroke="#61DAFB" strokeWidth="1.8" />
      <circle cx="12" cy="18" r="1.2" fill="#61DAFB" />
      <ellipse cx="12" cy="9.5" rx="4" ry="1.8" stroke="#61DAFB" strokeWidth="1.2" />
      <ellipse cx="12" cy="9.5" rx="4" ry="1.8" transform="rotate(60 12 9.5)" stroke="#61DAFB" strokeWidth="1.2" />
      <ellipse cx="12" cy="9.5" rx="4" ry="1.8" transform="rotate(120 12 9.5)" stroke="#61DAFB" strokeWidth="1.2" />
      <circle cx="12" cy="9.5" r="0.8" fill="#61DAFB" />
    </svg>
  ),
  Flutter: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M14.314 0L2.3 12.014l3.69 3.69L21.693 0h-7.379z" fill="#42A5F5" />
      <path d="M14.314 11.086L7.843 17.557l3.69 3.69 2.78-2.78 7.38-7.38h-7.379z" fill="#0D47A1" />
      <path d="M11.534 21.247l2.78 2.753h7.379l-6.469-6.443-3.69 3.69z" fill="#01579B" />
      <path d="M14.314 11.086l-2.78 2.78 3.69 3.69 2.78-2.78-3.69-3.69z" fill="#29B6F6" />
    </svg>
  ),

  // ── Backend ──
  Nodejs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M12 2l9 5.2v10.4l-9 5.2-9-5.2V7.2L12 2z" fill="#339933" />
      <path d="M12 6.5l5.5 3.2v6.4L12 19.3l-5.5-3.2V9.7L12 6.5z" fill="#FFFFFF" />
      <path d="M12 9l3 1.7v3.5L12 16l-3-1.8v-3.5L12 9z" fill="#339933" />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M11.914 2C8.618 2 8.826 3.428 8.826 3.428l.006 1.48h3.146v.444H4.516s-2.516.286-2.516 3.626c0 3.34 2.196 3.224 2.196 3.224h1.31v-1.847s-.07-2.196 2.16-2.196h3.704s2.056.035 2.056-1.986V4.14S13.673 2 11.914 2zm-1.742 1.144a.73.73 0 11.002 1.46.73.73 0 01-.002-1.46z"
        fill="#3776AB"
      />
      <path
        d="M12.086 22c3.296 0 3.088-1.428 3.088-1.428l-.006-1.48h-3.146v-.444h7.462s2.516-.286 2.516-3.626c0-3.34-2.196-3.224-2.196-3.224h-1.31v1.847s.07 2.196-2.16 2.196H12.63s-2.056-.035-2.056 1.986v4.032S10.327 22 12.086 22zm1.742-1.144a.73.73 0 11-.002-1.46.73.73 0 01.002 1.46z"
        fill="#FFD43B"
      />
    </svg>
  ),
  RESTAPIs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="4" stroke="#2563EB" strokeWidth="2" />
      <path d="M7 12h10M14 9l3 3-3 3" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  GraphQL: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" stroke="#E10098" strokeWidth="1.8" />
      <circle cx="12" cy="2" r="2.2" fill="#E10098" />
      <circle cx="20.66" cy="7" r="2.2" fill="#E10098" />
      <circle cx="20.66" cy="17" r="2.2" fill="#E10098" />
      <circle cx="12" cy="22" r="2.2" fill="#E10098" />
      <circle cx="3.34" cy="17" r="2.2" fill="#E10098" />
      <circle cx="3.34" cy="7" r="2.2" fill="#E10098" />
      <path d="M12 4.4L18.66 8.3v7.8L12 20l-6.66-3.9V8.3L12 4.4z" stroke="#E10098" strokeWidth="1.2" />
    </svg>
  ),
  Microservices: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <rect x="3" y="3" width="7" height="7" rx="2" fill="#6366F1" />
      <rect x="14" y="3" width="7" height="7" rx="2" fill="#6366F1" />
      <rect x="3" y="14" width="7" height="7" rx="2" fill="#6366F1" />
      <rect x="14" y="14" width="7" height="7" rx="2" fill="#6366F1" />
      <path d="M10 6.5h4M6.5 10v4M17.5 10v4M10 17.5h4" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="2 2" />
    </svg>
  ),
  KafkaSync: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="6" cy="12" r="3" fill="#231F20" />
      <circle cx="18" cy="6" r="3" fill="#231F20" />
      <circle cx="18" cy="18" r="3" fill="#231F20" />
      <path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4" stroke="#231F20" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),

  // ── Database ──
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.2 15.6c-.7.2-1.5.3-2.3.2-1.9-.3-3.2-1.6-3.2-3.3 0-1.4.9-2.6 2.3-3.1-.2-.6-.3-1.3-.2-2 .3-1.6 1.7-2.8 3.3-2.9 1.1-.1 2.2.4 2.8 1.3.8-.3 1.7-.3 2.5.1.9.5 1.4 1.5 1.4 2.5 0 .9-.4 1.8-1.1 2.3.1.5.1 1.1-.1 1.6-.5 1.5-1.9 2.5-3.5 2.5-.6.1-1.3-.1-1.9-.4z"
        fill="#336791"
      />
    </svg>
  ),
  RedisCache: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M2 7l10-4 10 4-10 4L2 7z" fill="#DC382D" />
      <path d="M2 12l10 4 10-4v3l-10 4-10-4v-3z" fill="#B92D23" />
      <path d="M2 17l10 4 10-4v3l-10 4-10-4v-3z" fill="#8C1F17" />
    </svg>
  ),
  VectorDBs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="5" cy="5" r="2.5" fill="#6366F1" />
      <circle cx="19" cy="5" r="2.5" fill="#6366F1" />
      <circle cx="12" cy="12" r="3" fill="#17191C" />
      <circle cx="5" cy="19" r="2.5" fill="#6366F1" />
      <circle cx="19" cy="19" r="2.5" fill="#6366F1" />
      <path d="M5 5l7 7m0 0l7-7m-7 7l-7 7m7-7l7 7" stroke="#6366F1" strokeWidth="1.2" strokeOpacity="0.4" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M12 2C11.5 2 7 7.5 7 13.5c0 4.5 3.5 7.5 5 8.5 1.5-1 5-4 5-8.5C17 7.5 12.5 2 12 2z"
        fill="#47A248"
      />
      <path d="M12 3v17c.5-.3 3-2 3-6.5C15 8 12.5 3.5 12 3z" fill="#58B65A" />
    </svg>
  ),
  Elasticsearch: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#005571" strokeWidth="2" />
      <path d="M7 10h10M7 14h10" stroke="#FEC514" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill="#005571" />
    </svg>
  ),
  Supabase: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M13.5 2.5L3.5 14.5h8l-1.5 7 10-12h-8l1.5-7z" fill="#3ECF8E" />
    </svg>
  ),

  // ── AI & ML ──
  PyTorch: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M13.5 3a7.5 7.5 0 00-6.7 10.9L5 15.7a9.5 9.5 0 1114.7-2.3l-1.5-1.5A7.5 7.5 0 0013.5 3z"
        fill="#EE4C2C"
      />
      <circle cx="15.5" cy="5.5" r="1.5" fill="#EE4C2C" />
    </svg>
  ),
  OpenCV: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="12" cy="7" r="4.5" stroke="#ED1C24" strokeWidth="2.2" />
      <circle cx="7" cy="15.5" r="4.5" stroke="#00A651" strokeWidth="2.2" />
      <circle cx="17" cy="15.5" r="4.5" stroke="#2E3192" strokeWidth="2.2" />
    </svg>
  ),
  CustomLLMs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M12 3l2.5 5.5L20 11l-4.5 4 1.5 6L12 17.5 7 21l1.5-6L4 11l5.5-2.5L12 3z"
        fill="#10A37F"
      />
      <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" />
    </svg>
  ),
  LangChain: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <rect x="3" y="8" width="8" height="8" rx="2" stroke="#1C3C3C" strokeWidth="2" />
      <rect x="13" y="8" width="8" height="8" rx="2" stroke="#2A9D8F" strokeWidth="2" />
      <path d="M11 12h2" stroke="#17191C" strokeWidth="2.5" />
    </svg>
  ),
  HuggingFace: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#FFD21E" />
      <circle cx="8.5" cy="10" r="1.2" fill="#17191C" />
      <circle cx="15.5" cy="10" r="1.2" fill="#17191C" />
      <path d="M8.5 14.5c1.5 2 2.5 2 3.5 2s2.5-.5 3.5-2" stroke="#17191C" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 14c1 0 2.5 1.5 3 2.5M20 14c-1 0-2.5 1.5-3 2.5" stroke="#E0A500" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  TensorFlow: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" fill="#FF6F00" />
      <path d="M12 5.5l5.5 3.5v7L12 19.5 6.5 16V9L12 5.5z" fill="#FFA000" />
      <path d="M12 7.5L8 10v4l4 2.5 4-2.5v-4L12 7.5z" fill="#FFD54F" />
    </svg>
  ),

  // ── DevOps & Cloud ──
  Docker: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M22.5 10.5c-.3-.2-1.3-.4-2-.2-.2-.6-.6-1.1-1.1-1.4l-.5-.3-.3.5c-.4.7-.4 1.5-.2 2.2-.6.3-1.5.5-2.5.5H2c-.4 1.8.2 4.4 2.1 6.3 2 2 5.5 2.4 8.9 2.4 5.5 0 9.5-3.3 10-8 .2-.5.1-1.1-.5-1.5z"
        fill="#2496ED"
      />
      <rect x="5" y="8" width="2" height="2" fill="#2496ED" />
      <rect x="8" y="8" width="2" height="2" fill="#2496ED" />
      <rect x="11" y="8" width="2" height="2" fill="#2496ED" />
      <rect x="8" y="5" width="2" height="2" fill="#2496ED" />
      <rect x="11" y="5" width="2" height="2" fill="#2496ED" />
      <rect x="14" y="8" width="2" height="2" fill="#2496ED" />
    </svg>
  ),
  GitHubActions: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#2088FF" />
      <path d="M9 7.5l6 4.5-6 4.5V7.5z" fill="#FFFFFF" />
      <circle cx="16.5" cy="7.5" r="1.5" fill="#FFFFFF" />
    </svg>
  ),
  AWSCloud: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path
        d="M17.5 12a4 4 0 00-3.9-3.2 4.4 4.4 0 00-4.3 3.4 3.5 3.5 0 00-.8-.1C6.6 12.1 5 13.7 5 15.6c0 1.9 1.6 3.4 3.5 3.4h9c1.9 0 3.5-1.5 3.5-3.4 0-1.8-1.4-3.3-3.5-3.6z"
        fill="#FF9900"
      />
      <path d="M6 19c3.5 2 8.5 2 12 0" stroke="#232F3E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  LinuxNginx: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <path d="M12 2l8 4.6v9.2L12 20.4l-8-4.6V6.6L12 2z" fill="#009639" />
      <path d="M9 7v10l6-10v10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  IndustrialEdge: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <rect x="5" y="5" width="14" height="14" rx="2" fill="#17191C" />
      <rect x="8" y="8" width="8" height="8" rx="1" fill="#FFAD42" />
      <path d="M8 2v3M12 2v3M16 2v3M8 19v3M12 19v3M16 19v3M2 8h3M2 12h3M2 16h3M19 8h3M19 12h3M19 16h3" stroke="#17191C" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  TelemetryAPIs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <rect x="2" y="3" width="20" height="18" rx="3" stroke="#0284C7" strokeWidth="1.8" />
      <path d="M4 12h3l2-5 3 10 3-7 2 3h3" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export interface TechItem {
  id: string;
  name: string;
  role: string;
  dot: string;
  logo: React.ReactNode;
}

export interface PlatformTier {
  id: string;
  title: string;
  tierSubtitle: string;
  icon: React.ElementType;
  iconColor: string;
  technologies: TechItem[];
  isoCoords: { left: number; top: number; width: number; height: number; elevation: number };
}

// ─────────────────────────────────────────────────────────────────────────────
// 5 ELEVATED 3D ISOMETRIC FLOATING PLATFORMS (30 GENUINE TECHNOLOGIES)
// Calibrated spatial coordinates within the 1020x720 isometric plane
// ─────────────────────────────────────────────────────────────────────────────
export const ISOMETRIC_PLATFORMS: PlatformTier[] = [
  {
    id: "frontend-platform",
    title: "Frontend Architecture",
    tierSubtitle: "Deterministic UI & Cross-Platform Engines",
    icon: Layers,
    iconColor: "#0284C7",
    isoCoords: { left: 40, top: 320, width: 320, height: 215, elevation: 24 },
    technologies: [
      { id: "react", name: "React", role: "Component UI", dot: "#61DAFB", logo: TechLogos.React },
      { id: "nextjs", name: "Next.js", role: "Full-Stack Web", dot: "#17191C", logo: TechLogos.Nextjs },
      { id: "typescript", name: "TypeScript", role: "Type Safety", dot: "#3178C6", logo: TechLogos.TypeScript },
      { id: "tailwind", name: "Tailwind CSS", role: "Token Engine", dot: "#38BDF8", logo: TechLogos.TailwindCSS },
      { id: "react-native", name: "React Native", role: "Cross-Platform", dot: "#61DAFB", logo: TechLogos.ReactNative },
      { id: "flutter", name: "Flutter", role: "High-FPS Native", dot: "#02569B", logo: TechLogos.Flutter },
    ],
  },
  {
    id: "ai-platform",
    title: "AI & Machine Learning",
    tierSubtitle: "Neural Inference, Vision & Custom LLMs",
    icon: Cpu,
    iconColor: "#10B981",
    isoCoords: { left: 60, top: 40, width: 330, height: 215, elevation: 32 },
    technologies: [
      { id: "pytorch", name: "PyTorch", role: "Neural Compute", dot: "#EE4C2C", logo: TechLogos.PyTorch },
      { id: "opencv", name: "OpenCV & OCR", role: "Vision Engines", dot: "#5C3EE8", logo: TechLogos.OpenCV },
      { id: "custom-llms", name: "Custom LLMs", role: "Domain RAG", dot: "#10B981", logo: TechLogos.CustomLLMs },
      { id: "langchain", name: "LangChain", role: "Agent Pipelines", dot: "#2563EB", logo: TechLogos.LangChain },
      { id: "huggingface", name: "Hugging Face", role: "Model Hub", dot: "#FFD21E", logo: TechLogos.HuggingFace },
      { id: "tensorflow", name: "TensorFlow", role: "Edge Inference", dot: "#FF6F00", logo: TechLogos.TensorFlow },
    ],
  },
  {
    id: "cloud-platform",
    title: "Cloud & Industrial Edge",
    tierSubtitle: "Containerization, CI/CD & Sensor Telemetry",
    icon: Cloud,
    iconColor: "#D97706",
    isoCoords: { left: 510, top: 25, width: 330, height: 215, elevation: 26 },
    technologies: [
      { id: "docker", name: "Docker", role: "Containers", dot: "#2496ED", logo: TechLogos.Docker },
      { id: "github-actions", name: "GitHub Actions", role: "CI/CD Workflows", dot: "#2088FF", logo: TechLogos.GitHubActions },
      { id: "aws-cloud", name: "AWS Cloud", role: "Cloud Infra", dot: "#FF9900", logo: TechLogos.AWSCloud },
      { id: "linux-nginx", name: "Linux & Nginx", role: "Reverse Proxy", dot: "#009639", logo: TechLogos.LinuxNginx },
      { id: "industrial-edge", name: "Industrial Edge", role: "Gateway Compute", dot: "#17191C", logo: TechLogos.IndustrialEdge },
      { id: "telemetry-apis", name: "Telemetry APIs", role: "Sensor Feeds", dot: "#0284C7", logo: TechLogos.TelemetryAPIs },
    ],
  },
  {
    id: "backend-platform",
    title: "Backend & Microservices",
    tierSubtitle: "High-Throughput APIs & Event Streaming",
    icon: Server,
    iconColor: "#4F46E5",
    isoCoords: { left: 670, top: 240, width: 320, height: 215, elevation: 30 },
    technologies: [
      { id: "nodejs", name: "Node.js", role: "V8 Runtime", dot: "#339933", logo: TechLogos.Nodejs },
      { id: "python", name: "Python", role: "Async Services", dot: "#3776AB", logo: TechLogos.Python },
      { id: "rest-apis", name: "REST APIs", role: "Endpoints", dot: "#2563EB", logo: TechLogos.RESTAPIs },
      { id: "graphql", name: "GraphQL", role: "Typed Schema", dot: "#E10098", logo: TechLogos.GraphQL },
      { id: "microservices", name: "Microservices", role: "Event Mesh", dot: "#6366F1", logo: TechLogos.Microservices },
      { id: "kafka-sync", name: "Kafka Sync", role: "Stream Logs", dot: "#231F20", logo: TechLogos.KafkaSync },
    ],
  },
  {
    id: "database-platform",
    title: "Databases & Storage",
    tierSubtitle: "ACID Relational & High-Dimensional Vector Stores",
    icon: Database,
    iconColor: "#2563EB",
    isoCoords: { left: 440, top: 450, width: 330, height: 215, elevation: 20 },
    technologies: [
      { id: "postgresql", name: "PostgreSQL", role: "ACID Relational", dot: "#336791", logo: TechLogos.PostgreSQL },
      { id: "redis", name: "Redis Cache", role: "In-Memory Store", dot: "#DC382D", logo: TechLogos.RedisCache },
      { id: "vector-dbs", name: "Vector DBs", role: "Embedding Store", dot: "#8B5CF6", logo: TechLogos.VectorDBs },
      { id: "mongodb", name: "MongoDB", role: "Document NoSQL", dot: "#47A248", logo: TechLogos.MongoDB },
      { id: "elasticsearch", name: "Elasticsearch", role: "Search Cluster", dot: "#005571", logo: TechLogos.Elasticsearch },
      { id: "supabase", name: "Supabase", role: "Managed Edge DB", dot: "#3ECF8E", logo: TechLogos.Supabase },
    ],
  },
];

export interface TechnologyStackProps {
  variant?: "light" | "default" | string;
}

export const TechnologyStack: React.FC<TechnologyStackProps> = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activePlatformId, setActivePlatformId] = useState<string | null>(null);

  return (
    <section
      id="technologies"
      aria-label="Technology Stack"
      className="relative w-full py-12 sm:py-16 lg:py-18 bg-[#FFFFFF] border-b border-[#D9E2EE] overflow-hidden select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
        
        {/* ── Section Header ── */}
        <div className="relative z-20 text-left max-w-3xl mb-4 sm:mb-6 lg:mb-10">
          <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] shadow-xs mb-3">
            <Sparkles size={13} className="text-[#2563EB]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#56616D]">
              ENTERPRISE TECH STACK • MODERN TOOLING
            </span>
          </SectionEyebrow>

          <MaskedHeading
            as="h2"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#27313A] leading-[1.08]"
          >
            Technology That Powers Our Solutions
          </MaskedHeading>

          <StaggerText className="font-sans text-base sm:text-lg text-[#56616D] mt-2.5 leading-relaxed font-normal">
            A carefully selected technology ecosystem powering our software, AI and digital solutions.
          </StaggerText>
        </div>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* DESKTOP VIEW: TRUE 3D ISOMETRIC FLOATING ECOSYSTEM (lg:flex)       */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        <div className="hidden lg:flex w-full justify-center items-center overflow-visible h-[560px] xl:h-[600px] mt-10 xl:mt-14">
          <div
            id="technology-stack-iso-stage"
            className="relative lg:scale-[0.98] xl:scale-[1.06] transition-transform duration-300"
            style={{
              width: "1020px",
              height: "720px",
              transformStyle: "preserve-3d",
              transform: "rotateX(48deg) rotateZ(-45deg)",
            }}
          >
            {/* SVG Connecting Circuit Paths on the Ground (Z = 1px) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ transform: "translateZ(1px)" }}
              viewBox="0 0 1020 720"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="iso-arrow"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#60A5FA" />
                </marker>
              </defs>

              {/* Circuit paths to Central Hub */}
              <motion.path
                d="M 330 400 L 380 400 L 380 390"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeDasharray="5 3"
                fill="none"
                markerEnd="url(#iso-arrow)"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              />
              <motion.path
                d="M 360 170 L 420 170 L 420 250"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeDasharray="5 3"
                fill="none"
                markerEnd="url(#iso-arrow)"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
              <motion.path
                d="M 600 170 L 560 170 L 560 250"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeDasharray="5 3"
                fill="none"
                markerEnd="url(#iso-arrow)"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 }}
              />
              <motion.path
                d="M 690 350 L 640 350"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeDasharray="5 3"
                fill="none"
                markerEnd="url(#iso-arrow)"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <motion.path
                d="M 550 450 L 550 470"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeDasharray="5 3"
                fill="none"
                markerEnd="url(#iso-arrow)"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6 }}
              />

              {/* Terminal Connection Node Dots */}
              <circle cx="330" cy="400" r="4.5" fill="#3B82F6" />
              <circle cx="360" cy="170" r="4.5" fill="#3B82F6" />
              <circle cx="600" cy="170" r="4.5" fill="#3B82F6" />
              <circle cx="690" cy="350" r="4.5" fill="#3B82F6" />
              <circle cx="550" cy="450" r="4.5" fill="#3B82F6" />
            </svg>

            {/* ── Central Dark Device Hub (CALDIM AI Core) ── */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: CALDIM_EASE }}
              className="absolute group/hub cursor-pointer"
              style={{
                left: 380,
                top: 250,
                width: 260,
                height: 220,
                transformStyle: "preserve-3d",
                transform: "translateZ(48px)",
              }}
              whileHover={{ transform: "translateZ(64px)" }}
            >
              {/* Hub Ground Shadow */}
              <div
                className="absolute inset-0 rounded-[30px] bg-slate-900/45 filter blur-[22px] pointer-events-none"
                style={{ transform: "translate3d(40px, 40px, -40px)" }}
              />

              {/* Hub Lower Blue Rim */}
              <div
                className="absolute inset-0 rounded-[30px] bg-[#0284C7]"
                style={{ transform: "translateZ(4px)" }}
              />

              {/* Hub 3D Layer Extrusion */}
              <div
                className="absolute inset-0 rounded-[30px] bg-[#14181E]"
                style={{ transform: "translateZ(8px)" }}
              />
              <div
                className="absolute inset-0 rounded-[30px] bg-[#181D24]"
                style={{ transform: "translateZ(16px)" }}
              />
              <div
                className="absolute inset-0 rounded-[30px] bg-[#1E232B]"
                style={{ transform: "translateZ(24px)" }}
              />
              <div
                className="absolute inset-0 rounded-[30px] bg-[#242A33]"
                style={{ transform: "translateZ(32px)" }}
              />
              <div
                className="absolute inset-0 rounded-[30px] bg-[#2A313C]"
                style={{ transform: "translateZ(40px)" }}
              />

              {/* Hub Top Face */}
              <div
                className="absolute inset-0 rounded-[30px] bg-[#12161A] border border-[#334155] p-5 flex flex-col items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] select-none"
                style={{ transform: "translateZ(46px)" }}
              >
                {/* Colorful Ray Ring Emblem matching the reference image */}
                <div className="relative w-18 h-18 rounded-full border-[3px] border-[#38BDF8] flex items-center justify-center">
                  <div className="w-6.5 h-6.5 rounded-full bg-[#38BDF8] shadow-[0_0_18px_#38BDF8]" />
                  <div className="absolute -top-1.5 w-3 h-1.5 bg-[#F43F5E] rounded-xs" />
                  <div className="absolute -bottom-1.5 w-3 h-1.5 bg-[#10B981] rounded-xs" />
                  <div className="absolute -left-1.5 w-1.5 h-3 bg-[#F59E0B] rounded-xs" />
                  <div className="absolute -right-1.5 w-1.5 h-3 bg-[#8B5CF6] rounded-xs" />
                </div>

                <div className="font-display font-extrabold text-[13.5px] text-white mt-3 tracking-wide">
                  CALDIM AI ENGINE
                </div>
                <div className="font-mono text-[9px] text-[#94A3B8] tracking-widest uppercase mt-0.5">
                  Intelligent Orchestrator
                </div>
              </div>
            </motion.div>

            {/* ── 5 Floating White 3D Isometric Platforms ── */}
            {ISOMETRIC_PLATFORMS.map((platform, idx) => {
              const Icon = platform.icon;
              const isHovered = activePlatformId === platform.id;

              return (
                <motion.div
                  key={platform.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 30 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.6,
                    delay: idx * 0.08,
                    ease: CALDIM_EASE,
                  }}
                  onMouseEnter={() => setActivePlatformId(platform.id)}
                  onMouseLeave={() => setActivePlatformId(null)}
                  className="absolute group/slab cursor-pointer"
                  style={{
                    left: platform.isoCoords.left,
                    top: platform.isoCoords.top,
                    width: platform.isoCoords.width,
                    height: platform.isoCoords.height,
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${platform.isoCoords.elevation}px)`,
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  whileHover={{
                    transform: `translateZ(${platform.isoCoords.elevation + 18}px)`,
                  }}
                >
                  {/* Platform Soft Ground Shadow */}
                  <div
                    className="absolute inset-0 rounded-[26px] bg-slate-900/12 filter blur-[16px] pointer-events-none transition-all duration-300"
                    style={{
                      transform: isHovered
                        ? "translate3d(36px, 36px, 0)"
                        : "translate3d(28px, 28px, 0)",
                      opacity: isHovered ? 0.2 : 0.12,
                    }}
                  />

                  {/* Platform Thin Blue Bottom Edge (Reference Signature) */}
                  <div
                    className="absolute inset-0 rounded-[26px] bg-[#93C5FD]"
                    style={{ transform: "translateZ(2px)" }}
                  />

                  {/* Seamless 3D Solid Layer Extrusions */}
                  <div
                    className="absolute inset-0 rounded-[26px] bg-[#CBD5E1]"
                    style={{ transform: "translateZ(5px)" }}
                  />
                  <div
                    className="absolute inset-0 rounded-[26px] bg-[#D8E1EC]"
                    style={{ transform: "translateZ(10px)" }}
                  />
                  <div
                    className="absolute inset-0 rounded-[26px] bg-[#E2E8F0]"
                    style={{ transform: "translateZ(15px)" }}
                  />

                  {/* Platform Top Surface Face */}
                  <div
                    tabIndex={0}
                    role="region"
                    aria-label={platform.title}
                    className="absolute inset-0 rounded-[26px] bg-[#FFFFFF] border border-[#E2E8F0] p-4 flex flex-col justify-between shadow-[inset_0_1px_0_#FFFFFF] select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C]"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    {/* Header: Title + Tools Count */}
                    <div className="flex items-center justify-between pb-1.5 border-b border-[#F1F5F9]">
                      <div className="flex items-center gap-1.5">
                        <Icon size={14} style={{ color: platform.iconColor }} className="stroke-[2.2]" />
                        <h3 className="font-display text-[13.5px] font-bold text-[#27313A] tracking-tight">
                          {platform.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[9.5px] font-bold text-[#56616D] bg-[#EDF4FF] px-2 py-0.5 rounded-md border border-[#D9E2EE]">
                        6 Tools
                      </span>
                    </div>

                    {/* 6 Technology Badges Laid Out Directly on Platform Surface */}
                    <div className="grid grid-cols-2 gap-1.5 my-1.5">
                      {platform.technologies.map((tech) => (
                        <div
                          key={tech.id}
                          className="flex items-center gap-2 p-1.5 rounded-lg bg-[#F8FAFC] hover:bg-white border border-[#D9E2EE] hover:border-[#94A3B8] shadow-2xs hover:shadow-xs transition-all duration-150"
                        >
                          <div className="w-5.5 h-5.5 rounded-md bg-white border border-[#D9E2EE] flex items-center justify-center shrink-0 p-0.5">
                            {tech.logo}
                          </div>
                          <div className="min-w-0">
                            <div className="font-display text-[11px] font-bold text-[#27313A] leading-none truncate">
                              {tech.name}
                            </div>
                            <div className="font-sans text-[9px] text-[#56616D] leading-none truncate mt-0.5">
                              {tech.role}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Status Label */}
                    <div className="flex items-center justify-between text-[9px] font-mono text-[#56616D] uppercase pt-0.5 border-t border-[#F8FAFC]">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>CALDIM Verified</span>
                      </span>
                      <span className="text-[#56616D] lowercase">{platform.id.replace("-platform", "")}</span>
                    </div>

                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* MOBILE & TABLET VIEW: BALANCED 3D ELEVATED SLABS (lg:hidden)        */}
        {/* Fully accessible, clear typography, zero horizontal overflow        */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        <div className="lg:hidden flex flex-col gap-6">

          {/* Central Hub Mobile Banner */}
          <div className="w-full bg-[#12161A] rounded-2xl p-5 border border-[#334155] border-b-[6px] border-b-[#0284C7] shadow-lg flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full border-2 border-[#38BDF8] flex items-center justify-center shrink-0">
              <div className="w-4 h-4 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
              <div className="absolute -top-1 w-2.5 h-1 bg-[#F43F5E] rounded-xs" />
              <div className="absolute -bottom-1 w-2.5 h-1 bg-[#10B981] rounded-xs" />
              <div className="absolute -left-1 w-1 h-2.5 bg-[#F59E0B] rounded-xs" />
              <div className="absolute -right-1 w-1 h-2.5 bg-[#8B5CF6] rounded-xs" />
            </div>
            <div>
              <div className="font-display font-extrabold text-[15px] text-white">
                CALDIM AI ENGINE
              </div>
              <div className="font-mono text-[10px] text-[#94A3B8] tracking-wider uppercase">
                Intelligent Ecosystem Orchestrator
              </div>
            </div>
          </div>

          {/* 5 Layered 3D Platforms Stacked */}
          {ISOMETRIC_PLATFORMS.map((platform, pIdx) => {
            const Icon = platform.icon;

            return (
              <motion.div
                key={platform.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.5,
                  delay: pIdx * 0.05,
                  ease: CALDIM_EASE,
                }}
                className="w-full bg-white rounded-2xl border border-[#D9E2EE] border-b-[8px] border-b-[#CBD5E1] shadow-[0_16px_36px_rgba(23,25,28,0.06)] p-5 sm:p-6"
              >
                {/* Platform Header */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#D9E2EE]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FAFCFF] border border-[#D9E2EE] flex items-center justify-center">
                      <Icon size={17} style={{ color: platform.iconColor }} className="stroke-[2.2]" />
                    </div>
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-[#27313A]">
                        {platform.title}
                      </h3>
                      <p className="font-sans text-[11px] text-[#56616D]">
                        {platform.tierSubtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#56616D] bg-[#EDF4FF] px-2.5 py-1 rounded-md border border-[#D9E2EE] shrink-0">
                    6 Tools
                  </span>
                </div>

                {/* 6 Technology Badges */}
                <div className="grid grid-cols-2 gap-2.5">
                  {platform.technologies.map((tech) => (
                    <div
                      key={tech.id}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] shadow-2xs"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white border border-[#D9E2EE] flex items-center justify-center p-1 shrink-0">
                        {tech.logo}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-[12.5px] font-bold text-[#27313A] leading-tight truncate">
                          {tech.name}
                        </div>
                        <div className="font-sans text-[10px] text-[#56616D] leading-tight truncate">
                          {tech.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Platform Base Accent */}
                <div className="pt-3.5 mt-4 border-t border-[#F1F5F9] flex items-center justify-between text-[10px] font-mono text-[#56616D]">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-600" />
                    <span>Production Standard</span>
                  </span>
                  <span className="uppercase text-[#27313A] font-semibold tracking-wider">
                    CALDIM Verified
                  </span>
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default TechnologyStack;
