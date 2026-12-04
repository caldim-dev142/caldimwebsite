"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import "./EventAnnouncementDialog.css";

export const EVENT_DIALOG_STORAGE_KEY = "caldim_event_dialog_seen";

// In-memory fallback if sessionStorage is unavailable
let hasShownEventDialogInMemory = false;

interface EventInfoConfig {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  supportingHeading: string;
  description: string;
  date: string;
  venue: string;
  boothNumber: string;
  boothSize: string;
  mapSectionTitle: string;
  exploreLabel: string;
  mapImageSrc: string;
  mapImageAlt: string;
  mapHighlights: { code: string; text: string }[];
  closingLine: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

const CODISSIA_GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/CODISSIA+Hall+B/@11.0424523,77.0247883,18z/data=!4m6!3m5!1s0x3ba857ec461cbc93:0xa5e348e9b35d5c08!8m2!3d11.0424508!4d77.02552!16s%2Fg%2F11fy92npr6";

// Verified PSG Technology & Innovation Expo 2026 event details & Booth B45 floor plan
const PSG_EXPO_EVENT_CONFIG: EventInfoConfig = {
  eyebrow: "EVENT INVITATION · 2026",
  headlineLine1: "Ideas that engineer",
  headlineLine2: "a better future.",
  supportingHeading: "Meet CALDIM at PSG Technology & Innovation Expo 2026",
  description:
    "Discover engineering solutions, business software and AI-powered technologies designed to transform modern businesses.",
  date: "9 December – 13 December 2026",
  venue: "CODISSIA Hall B, Coimbatore",
  boothNumber: "B45",
  boothSize: "5 × 3",
  mapSectionTitle: "Exhibition Floor Plan",
  exploreLabel: "Explore Floor Plan",
  mapImageSrc: "/images/psg_expo/CALDIM_B4__Floor_Plan.png",
  mapImageAlt:
    "PSG Technology & Innovation Expo 2026 exhibition floor plan with CALDIM Booth B45 highlighted in blue",
  mapHighlights: [
    { code: "Booth", text: "B45" },
    { code: "Highlight", text: "Blue boundary and CALDIM | B45 label" },
    { code: "Size", text: "5 × 3 exhibition booth footprint" },
  ],
  closingLine: "We look forward to meeting you!",
  primaryCtaLabel: "Explore CALDIM Solutions",
  primaryCtaHref: "/products",
  secondaryCtaLabel: "Get Venue Directions",
  secondaryCtaHref: CODISSIA_GOOGLE_MAPS_URL,
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.35;
const REFINED_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Independent Split-Screen Event Announcement Dialog for the homepage.
 * - Opens after a short delay once any splash curtain finishes
 * - Shows at most once per browser session (sessionStorage + memory fallback)
 * - Embeds the exact PSG Expo floor plan with an interactive lightbox zoom viewer
 * - Locks body scroll only while open and restores it cleanly on dismissal
 */
export const EventAnnouncementDialog: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Enlarged floor-plan zoom & pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const mapTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mapCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const mapStageRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const dragOriginRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(
    null
  );
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef<number>(1);

  const markSeen = useCallback(() => {
    hasShownEventDialogInMemory = true;
    try {
      window.sessionStorage.setItem(EVENT_DIALOG_STORAGE_KEY, "1");
    } catch {
      // Safe fallback when sessionStorage is restricted
    }
  }, []);

  const resetMapTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const applyZoom = useCallback((nextZoom: number) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(nextZoom.toFixed(2))));
    setZoom(clamped);
    if (clamped <= 1) {
      setPan({ x: 0, y: 0 });
    }
  }, []);

  const openMapViewer = useCallback(() => {
    resetMapTransform();
    setIsMapOpen(true);
  }, [resetMapTransform]);

  const closeMapViewer = useCallback(() => {
    setIsMapOpen(false);
    resetMapTransform();
    window.setTimeout(() => {
      mapTriggerRef.current?.focus();
    }, 30);
  }, [resetMapTransform]);

  const handleClose = useCallback(() => {
    markSeen();
    setIsMapOpen(false);
    resetMapTransform();
    setIsOpen(false);
    window.setTimeout(() => {
      previousFocusRef.current?.focus?.();
    }, 40);
  }, [markSeen, resetMapTransform]);

  // Show once per browser session on homepage after short delay (waiting for splash if active)
  useEffect(() => {
    if (typeof window === "undefined") return;

    let alreadySeen = hasShownEventDialogInMemory;
    try {
      if (window.sessionStorage.getItem(EVENT_DIALOG_STORAGE_KEY) === "1") {
        alreadySeen = true;
      }
    } catch {
      // Ignore storage access errors
    }

    if (alreadySeen) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let openTimer: number | null = null;
    let splashObserver: MutationObserver | null = null;

    const scheduleOpen = (delayMs: number) => {
      if (openTimer !== null) window.clearTimeout(openTimer);
      openTimer = window.setTimeout(() => {
        if (cancelled) return;
        markSeen();
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        setIsOpen(true);
      }, delayMs);
    };

    const splashState = document.documentElement.getAttribute("data-caldim-splash");
    if (!splashState) {
      scheduleOpen(reduced ? 300 : 900);
    } else {
      splashObserver = new MutationObserver(() => {
        if (!document.documentElement.hasAttribute("data-caldim-splash")) {
          splashObserver?.disconnect();
          splashObserver = null;
          scheduleOpen(reduced ? 300 : 750);
        }
      });
      splashObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-caldim-splash"],
      });
    }

    return () => {
      cancelled = true;
      if (openTimer !== null) window.clearTimeout(openTimer);
      splashObserver?.disconnect();
    };
  }, [markSeen]);

  // Lock background scroll strictly while open & restore immediately on dismiss
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen]);

  // Escape key hierarchy & initial focus management
  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      if (isMapOpen) {
        mapCloseButtonRef.current?.focus();
      } else {
        closeButtonRef.current?.focus();
      }
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (isMapOpen) {
          closeMapViewer();
        } else {
          handleClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isMapOpen, closeMapViewer, handleClose]);

  // Native non-passive wheel listener for smooth desktop zoom inside the map viewer
  useEffect(() => {
    const stage = mapStageRef.current;
    if (!isMapOpen || !stage) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const direction = e.deltaY < 0 ? 1 : -1;
      setZoom((prev) => {
        const next = Math.min(
          MAX_ZOOM,
          Math.max(MIN_ZOOM, Number((prev + direction * 0.25).toFixed(2)))
        );
        if (next <= 1) {
          setPan({ x: 0, y: 0 });
        }
        return next;
      });
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [isMapOpen]);

  const handleMouseDownPan = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragOriginRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handleMouseMovePan = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.x;
    const dy = e.clientY - dragOriginRef.current.y;
    setPan({ x: dragOriginRef.current.panX + dx, y: dragOriginRef.current.panY + dy });
  };

  const handleMouseUpPan = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const getTouchDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchStartDistRef.current = getTouchDistance(e.touches);
      pinchStartZoomRef.current = zoom;
      dragOriginRef.current = null;
    } else if (e.touches.length === 1 && zoom > 1) {
      dragOriginRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        panX: pan.x,
        panY: pan.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dist = getTouchDistance(e.touches);
      const scaleRatio = dist / pinchStartDistRef.current;
      applyZoom(pinchStartZoomRef.current * scaleRatio);
    } else if (e.touches.length === 1 && zoom > 1 && dragOriginRef.current) {
      const dx = e.touches[0].clientX - dragOriginRef.current.x;
      const dy = e.touches[0].clientY - dragOriginRef.current.y;
      setPan({ x: dragOriginRef.current.panX + dx, y: dragOriginRef.current.panY + dy });
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
    dragOriginRef.current = null;
  };

  // Animation reveal helper (respects prefers-reduced-motion)
  const reveal = (delay: number, yOffset = 8) =>
    shouldReduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1, transition: { duration: 0.16 } },
        }
      : {
          initial: { opacity: 0, y: yOffset },
          animate: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, delay, ease: REFINED_EASE },
          },
        };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="caldim-event-backdrop"
            id="caldim-event-dialog-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: shouldReduceMotion ? 0.12 : 0.35, ease: "easeOut" } }}
            exit={{ opacity: 0, transition: { duration: shouldReduceMotion ? 0.1 : 0.22, ease: "easeOut" } }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget && !isMapOpen) {
                handleClose();
              }
            }}
            className="caldim-event-backdrop"
          >
            <motion.div
              key="caldim-event-dialog"
              id="caldim-event-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="caldim-event-dialog-title"
              aria-describedby="caldim-event-dialog-desc"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 1, transition: { duration: 0.16 } }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      transition: { duration: 0.58, ease: REFINED_EASE },
                    }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0.12 } }
                  : {
                      opacity: 0,
                      scale: 0.97,
                      y: 6,
                      transition: { duration: 0.22, ease: "easeOut" },
                    }
              }
              className="caldim-event-dialog"
            >
              {/* Top-right dialog close button */}
              <button
                ref={closeButtonRef}
                id="caldim-event-dialog-close"
                type="button"
                onClick={handleClose}
                aria-label="Close event invitation"
                className="caldim-event-close-btn"
              >
                <X size={16} strokeWidth={1.85} aria-hidden="true" />
              </button>

              {/* ── MAIN SPLIT-SCREEN EXHIBITION BODY ── */}
              <div className="caldim-event-split-body">
                {/* ── LEFT SECTION: CLASSIC ENTERPRISE INVITATION (~41%) ── */}
                <div className="caldim-event-left">
                  <div>
                    {/* 1. Refined CALDIM Brand & Event Invitation Identifier */}
                    <motion.div
                      {...reveal(0.06, 4)}
                      className="flex flex-wrap items-center justify-between gap-2.5 mb-5 pr-10 md:pr-0"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#17191C] border border-[#27313A] flex items-center justify-center shrink-0 shadow-2xs">
                          <Image
                            src="/logo/image.png"
                            alt="CALDIM Emblem"
                            width={20}
                            height={14}
                            className="w-auto h-3.5 object-contain"
                            priority
                          />
                        </div>
                        <span className="font-display text-xs font-extrabold tracking-[0.22em] uppercase text-[#17191C] leading-none">
                          CALDIM
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EDF4FF] border border-[#DCEAFF] font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        <span>{PSG_EXPO_EVENT_CONFIG.eyebrow}</span>
                      </span>
                    </motion.div>

                    {/* 2. Authoritative Editorial Invitation Headline */}
                    <div className="mb-3.5 pr-4 md:pr-0">
                      <div className="overflow-hidden pb-1 -mb-1">
                        <motion.h2
                          id="caldim-event-dialog-title"
                          {...reveal(0.12, 18)}
                          className="font-display text-[26px] sm:text-[31px] lg:text-[34px] font-extrabold text-[#17191C] tracking-[-0.03em] leading-[1.09]"
                        >
                          {PSG_EXPO_EVENT_CONFIG.headlineLine1}
                          <br />
                          <span className="text-[#27313A]">{PSG_EXPO_EVENT_CONFIG.headlineLine2}</span>
                        </motion.h2>
                      </div>
                      <motion.div
                        {...reveal(0.18, 4)}
                        className="w-10 h-[2.5px] rounded-full bg-[#2563EB] mt-3"
                        aria-hidden="true"
                      />
                    </div>

                    {/* 3. Supporting Heading + Clean Invitation Description */}
                    <motion.div {...reveal(0.22, 8)} className="space-y-1.5 mb-4">
                      <h3 className="font-display text-[14.5px] lg:text-[15.5px] font-bold text-[#27313A] tracking-tight leading-snug">
                        {PSG_EXPO_EVENT_CONFIG.supportingHeading}
                      </h3>
                      <p
                        id="caldim-event-dialog-desc"
                        className="font-sans text-[13px] sm:text-[13.5px] text-[#56616D] leading-[1.62] max-w-[42ch] font-normal"
                      >
                        {PSG_EXPO_EVENT_CONFIG.description}
                      </p>
                    </motion.div>

                    {/* 4. Elegant Event Date & Venue Rows */}
                    <div
                      aria-label="Event dates and venue"
                      className="rounded-xl border border-[#D9E2EE] bg-[#F8FAFC]/70 divide-y divide-[#D9E2EE]/80"
                    >
                      <motion.div
                        {...reveal(0.28, 6)}
                        className="px-3 py-2.5 flex items-center gap-3"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                          <Calendar size={14} strokeWidth={1.85} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D] leading-none">
                            Event Dates
                          </span>
                          <span className="block font-sans text-[12.5px] sm:text-[13px] font-semibold text-[#27313A] leading-snug mt-0.5">
                            {PSG_EXPO_EVENT_CONFIG.date}
                          </span>
                        </div>
                      </motion.div>
                      <motion.div
                        {...reveal(0.34, 6)}
                        className="px-3 py-2.5 flex items-center gap-3"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#EDF4FF] border border-[#DCEAFF] text-[#2563EB] flex items-center justify-center shrink-0">
                          <MapPin size={14} strokeWidth={1.85} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#56616D] leading-none">
                            Venue
                          </span>
                          <span className="block font-sans text-[12.5px] sm:text-[13px] font-semibold text-[#27313A] leading-snug mt-0.5">
                            {PSG_EXPO_EVENT_CONFIG.venue}
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* 6. Visually Distinctive CALDIM Booth & Size Focal Card (Compact) */}
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1, transition: { duration: 0.16 } }
                        : {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: { duration: 0.45, delay: 0.46, ease: REFINED_EASE },
                          }
                    }
                    className="rounded-xl bg-[#EDF4FF] border border-[#DCEAFF] border-t-[3px] border-t-[#2563EB] overflow-hidden shadow-2xs"
                  >
                    <div className="px-4 py-1.5 border-b border-[#DCEAFF] bg-white/65 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.15em] text-[#2563EB]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        <span>Exhibition Stall Location</span>
                      </span>
                      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#56616D]">
                        Highlighted in Blue
                      </span>
                    </div>
                    <div className="px-4 py-3 grid grid-cols-2 divide-x divide-[#D9E2EE]">
                      <div className="pr-3">
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#56616D]">
                          CALDIM Booth
                        </div>
                        <div className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-lg bg-white border border-[#DCEAFF] shadow-2xs">
                          <span className="font-display text-2xl lg:text-[26px] font-extrabold text-[#17191C] tracking-tight leading-none tabular-nums">
                            {PSG_EXPO_EVENT_CONFIG.boothNumber}
                          </span>
                        </div>
                      </div>
                      <div className="pl-4 flex flex-col justify-center">
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#56616D]">
                          Booth Size
                        </div>
                        <div className="font-display text-2xl lg:text-[26px] font-bold text-[#27313A] tracking-tight leading-none mt-1.5">
                          {PSG_EXPO_EVENT_CONFIG.boothSize}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* ── RIGHT SECTION: EXHIBITION FLOOR-PLAN FOCUS (~59%) ── */}
                <div className="caldim-event-right">
                  {/* Map Header & Refined Explore Action */}
                  <motion.div
                    {...reveal(0.18, 6)}
                    className="caldim-event-map-header flex flex-wrap items-center justify-between gap-2.5 md:pr-12"
                  >
                    <div>
                      <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                        {PSG_EXPO_EVENT_CONFIG.mapSectionTitle}
                      </div>
                      <div className="font-sans text-[12.5px] sm:text-[13px] text-[#27313A] font-semibold mt-0.5">
                        Booth {PSG_EXPO_EVENT_CONFIG.boothNumber} · Size{" "}
                        {PSG_EXPO_EVENT_CONFIG.boothSize}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={openMapViewer}
                      className="caldim-event-explore-btn"
                    >
                      <Maximize2 size={11.5} strokeWidth={2} aria-hidden="true" />
                      <span>{PSG_EXPO_EVENT_CONFIG.exploreLabel}</span>
                      <ArrowUpRight
                        size={12.5}
                        strokeWidth={2}
                        className="caldim-event-explore-arrow"
                        aria-hidden="true"
                      />
                    </button>
                  </motion.div>

                  {/* Clipped / Masked Floor-Plan Entrance Reveal */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            scale: 0.985,
                            clipPath: "inset(3% 0% 3% 0% round 14px)",
                          }
                    }
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1, transition: { duration: 0.16 } }
                        : {
                            opacity: 1,
                            scale: 1,
                            clipPath: "inset(0% 0% 0% 0% round 14px)",
                            transition: { duration: 0.56, delay: 0.22, ease: REFINED_EASE },
                          }
                    }
                  >
                    <button
                      ref={mapTriggerRef}
                      id="caldim-event-map-trigger"
                      type="button"
                      onClick={openMapViewer}
                      aria-label="Explore enlarged exhibition floor plan and zoom to inspect Booth B45"
                      className="caldim-event-map-trigger group"
                    >
                      <img
                        id="caldim-event-map-image"
                        src={PSG_EXPO_EVENT_CONFIG.mapImageSrc}
                        alt={PSG_EXPO_EVENT_CONFIG.mapImageAlt}
                        className="caldim-event-map-preview select-none"
                      />
                    </button>
                  </motion.div>

                  {/* Compact, Aligned Explanatory Info Cards Below Floor Plan */}
                  <motion.div
                    {...reveal(0.36, 6)}
                    aria-label="Floor plan key information"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                  >
                    {PSG_EXPO_EVENT_CONFIG.mapHighlights.map((item) => (
                      <div
                        key={item.code}
                        className="rounded-xl bg-white border border-[#D9E2EE] px-3 py-2.5 flex flex-col justify-between shadow-2xs"
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563EB] mb-1">
                          {item.code}
                        </span>
                        <span className="font-sans text-xs font-medium text-[#27313A] leading-snug">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* ── REFINED BOTTOM ACTION FOOTER ── */}
              <div className="caldim-event-footer">
                <p className="font-sans text-xs sm:text-[13.5px] font-medium text-[#56616D]">
                  {PSG_EXPO_EVENT_CONFIG.closingLine}
                </p>
                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5">
                  <a
                    id="caldim-event-venue-directions"
                    href={PSG_EXPO_EVENT_CONFIG.secondaryCtaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Get Venue Directions to CODISSIA Hall B, Coimbatore on Google Maps"
                    className="caldim-event-btn-secondary w-full sm:w-auto"
                  >
                    <span>{PSG_EXPO_EVENT_CONFIG.secondaryCtaLabel}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      className="caldim-event-btn-secondary-icon text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </a>

                  <Link
                    id="caldim-event-dialog-cta"
                    href={PSG_EXPO_EVENT_CONFIG.primaryCtaHref}
                    onClick={handleClose}
                    className="caldim-event-btn-primary w-full sm:w-auto"
                  >
                    <span>{PSG_EXPO_EVENT_CONFIG.primaryCtaLabel}</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="caldim-event-btn-primary-arrow"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── ISOLATED ENLARGED INTERACTIVE FLOOR-PLAN LIGHTBOX VIEWER ── */}
      <AnimatePresence>
        {isMapOpen && (
          <motion.div
            key="caldim-map-viewer"
            id="caldim-event-map-viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged PSG Exhibition Floor Plan Viewer"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: shouldReduceMotion ? 0.12 : 0.22, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              transition: { duration: shouldReduceMotion ? 0.1 : 0.16, ease: "easeOut" },
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              if (e.target === e.currentTarget) {
                closeMapViewer();
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="caldim-map-viewer-overlay"
          >
            {/* Viewer Control Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#17191C] border-b border-white/10 text-white shrink-0">
              <div className="min-w-0">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#DCEAFF] truncate">
                  Booth {PSG_EXPO_EVENT_CONFIG.boothNumber} · Size{" "}
                  {PSG_EXPO_EVENT_CONFIG.boothSize}
                </div>
                <div className="font-sans text-xs sm:text-sm font-medium text-white truncate">
                  {PSG_EXPO_EVENT_CONFIG.venue} — Exhibition Floor Plan
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  id="caldim-map-zoom-out"
                  type="button"
                  onClick={() => applyZoom(zoom - ZOOM_STEP)}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out floor plan"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <span
                  id="caldim-map-zoom-level"
                  className="font-mono text-xs text-white/90 min-w-[46px] text-center tabular-nums"
                >
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  id="caldim-map-zoom-in"
                  type="button"
                  onClick={() => applyZoom(zoom + ZOOM_STEP)}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in floor plan"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
                <button
                  id="caldim-map-zoom-reset"
                  type="button"
                  onClick={resetMapTransform}
                  disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
                  aria-label="Reset floor plan zoom"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                </button>
                <button
                  ref={mapCloseButtonRef}
                  id="caldim-map-viewer-close"
                  type="button"
                  onClick={closeMapViewer}
                  aria-label="Close floor plan viewer"
                  className="ml-1 inline-flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white text-[#17191C] hover:bg-[#EDF4FF] font-sans text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            {/* Interactive Zoomable Floor-Plan Viewport */}
            <div
              ref={mapStageRef}
              onMouseDown={(e) => {
                if (e.target === e.currentTarget && zoom <= 1) {
                  closeMapViewer();
                  return;
                }
                handleMouseDownPan(e);
              }}
              onMouseMove={handleMouseMovePan}
              onMouseUp={handleMouseUpPan}
              onMouseLeave={handleMouseUpPan}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className={`caldim-map-viewer-stage ${
                zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
              }`}
            >
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, transition: { duration: 0.25, ease: REFINED_EASE } }
                }
                className="caldim-map-viewer-frame"
              >
                <img
                  id="caldim-event-map-viewer-image"
                  src={PSG_EXPO_EVENT_CONFIG.mapImageSrc}
                  alt={PSG_EXPO_EVENT_CONFIG.mapImageAlt}
                  draggable={false}
                  onDoubleClick={() => applyZoom(zoom > 1 ? 1 : 2)}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transition:
                      isDragging || shouldReduceMotion ? "none" : "transform 160ms ease-out",
                  }}
                  className="caldim-map-viewer-img"
                />
              </motion.div>
            </div>

            <div className="px-4 py-2 text-center bg-[#17191C] border-t border-white/10 font-mono text-[11px] text-[#D6D6D6]">
              Scroll wheel, pinch, or use +/- controls to zoom · Drag to pan when zoomed · Press Esc to return to invitation
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EventAnnouncementDialog;
