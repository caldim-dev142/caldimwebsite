"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";

/**
 * FloatingConnectWidget
 *
 * Signature bottom-right circular quick-contact control anchored to the
 * CALDIM enterprise color system (#27313A, #EDF4FF, #DCEAFF, #17191C, #D9E2EE):
 * - Outer circular text ring rotates smoothly in direct proportion to vertical
 *   page scrolling (downward = clockwise, upward = counter-clockwise).
 * - Central dual-eye vector illustration stays permanently upright and blinks
 *   naturally at organic, irregular intervals via clipped SVG eyelid curtains.
 * - Fully accessible (<Link href="/contact">) with reduced-motion support.
 */
export const FloatingConnectWidget: React.FC = () => {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const baseId = useId().replace(/:/g, "");

  const outerRingRef = useRef<SVGGElement>(null);
  const [leftClosed, setLeftClosed] = useState(false);
  const [rightClosed, setRightClosed] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  // Observe #site-footer entering/leaving viewport across route transitions & resizes
  useEffect(() => {
    if (pathname?.startsWith("/admin")) {
      return;
    }

    let io: IntersectionObserver | null = null;
    let observedEl: Element | null = null;

    const evaluateRectVisibility = (el: Element | null) => {
      if (!el || !el.isConnected) {
        setIsFooterVisible(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      // Visible when footer enters lower viewport band and still has area on screen
      const visible =
        rect.height > 0 &&
        rect.top <= window.innerHeight - 16 &&
        rect.bottom >= 0;
      setIsFooterVisible(visible);
    };

    const syncObserver = () => {
      const footerEl = document.getElementById("site-footer");
      if (!footerEl) {
        if (observedEl) {
          io?.disconnect();
          observedEl = null;
        }
        setIsFooterVisible(false);
        return;
      }

      if (observedEl !== footerEl || !observedEl.isConnected) {
        io?.disconnect();
        observedEl = footerEl;

        io = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            setIsFooterVisible(entry.isIntersecting);
          },
          {
            root: null,
            rootMargin: "0px 0px -16px 0px",
            threshold: 0,
          }
        );

        io.observe(footerEl);
        evaluateRectVisibility(footerEl);
      }
    };

    syncObserver();

    // Keep watching body children so delayed/transitioned Footer swaps always rebind IO
    const mo = new MutationObserver(() => {
      syncObserver();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Sync immediately on resize or scroll settle as an extra safeguard
    const handleSync = () => {
      syncObserver();
      evaluateRectVisibility(observedEl);
    };
    window.addEventListener("resize", handleSync, { passive: true });
    window.addEventListener("scroll", handleSync, { passive: true });

    return () => {
      io?.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", handleSync);
      window.removeEventListener("scroll", handleSync);
    };
  }, [pathname]);

  // Scroll-linked smooth damped rotation for the outer circular text ring
  useEffect(() => {
    const ringEl = outerRingRef.current;
    if (!ringEl) return;

    if (shouldReduceMotion) {
      ringEl.style.transform = "rotate(0deg)";
      return;
    }

    const DEGREES_PER_PIXEL = 0.22;
    let targetAngle = window.scrollY * DEGREES_PER_PIXEL;
    let currentAngle = targetAngle;
    let rafId: number | null = null;

    ringEl.style.transform = `rotate(${currentAngle.toFixed(2)}deg)`;

    const animate = () => {
      const delta = targetAngle - currentAngle;
      if (Math.abs(delta) < 0.05) {
        currentAngle = targetAngle;
        ringEl.style.transform = `rotate(${currentAngle.toFixed(2)}deg)`;
        rafId = null;
        return;
      }
      currentAngle += delta * 0.16;
      ringEl.style.transform = `rotate(${currentAngle.toFixed(2)}deg)`;
      rafId = window.requestAnimationFrame(animate);
    };

    const handleScroll = () => {
      targetAngle = window.scrollY * DEGREES_PER_PIXEL;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [shouldReduceMotion, pathname]);

  // Natural irregular two-eye blinking scheduler (independent of hover/scroll)
  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    let cancelled = false;
    const timers: number[] = [];
    let blinkCount = 0;

    const addTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const triggerSingleBlink = (onComplete?: () => void) => {
      if (cancelled) return;
      // Subtle 18ms organic micro-offset between left and right eyelid closure
      setLeftClosed(true);
      addTimer(() => {
        if (!cancelled) setRightClosed(true);
      }, 18);

      // Gently reopen after natural ~145ms closure peak
      addTimer(() => {
        if (!cancelled) setLeftClosed(false);
      }, 155);

      addTimer(() => {
        if (!cancelled) {
          setRightClosed(false);
          onComplete?.();
        }
      }, 175);
    };

    const scheduleNext = () => {
      if (cancelled) return;
      // Irregular human-like intervals between 2.8s and 5.6s
      const nextDelay = 2800 + Math.floor(Math.random() * 2800);
      addTimer(() => {
        if (cancelled) return;
        blinkCount += 1;
        const doDoubleBlink = blinkCount % 4 === 0;
        triggerSingleBlink(() => {
          if (cancelled) return;
          if (doDoubleBlink) {
            addTimer(() => triggerSingleBlink(scheduleNext), 210);
          } else {
            scheduleNext();
          }
        });
      }, nextDelay);
    };

    // Initial calm blink slightly after mount so visitors notice life subtly
    addTimer(() => {
      triggerSingleBlink(scheduleNext);
    }, 1600);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [shouldReduceMotion]);

  // Keep admin routes distraction-free
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/contact") {
      const formEl = document.getElementById("inquiry-form");
      if (formEl) {
        e.preventDefault();
        formEl.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
      }
    }
  };

  const textPathId = `caldim-connect-ring-${baseId}`;
  const leftClipId = `caldim-eye-left-${baseId}`;
  const rightClipId = `caldim-eye-right-${baseId}`;
  const isLeftClosed = !shouldReduceMotion && leftClosed;
  const isRightClosed = !shouldReduceMotion && rightClosed;
  const isBlinking = isLeftClosed || isRightClosed;

  return (
    <Link
      href="/contact"
      onClick={handleClick}
      id="floating-connect-widget"
      aria-label="Let's Connect – Get in Touch"
      title="Let's Connect – Get in Touch"
      aria-hidden={isFooterVisible ? "true" : undefined}
      tabIndex={isFooterVisible ? -1 : undefined}
      data-footer-visible={isFooterVisible ? "true" : "false"}
      data-blinking={isBlinking ? "true" : "false"}
      className={`caldim-connect-widget group rounded-full bg-[#27313A] hover:bg-[#34414D] active:bg-[#17191C] border border-[#D9E2EE]/30 hover:border-[#DCEAFF]/65 shadow-[0_10px_28px_rgba(23,25,28,0.28)] hover:shadow-[0_14px_34px_rgba(23,25,28,0.36)] flex items-center justify-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
        isFooterVisible ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* ── 1. OUTER SCROLL-ROTATED CIRCULAR TEXT RING ── */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full pointer-events-none overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Circle path with radius 37 centered at (50, 50) */}
          <path
            id={textPathId}
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>

        {/* Stationary subtle inner structural ring framing the central eyes */}
        <circle
          cx="50"
          cy="50"
          r="25"
          fill="#1F2830"
          stroke="#DCEAFF"
          strokeOpacity="0.18"
          strokeWidth="0.9"
          className="transition-colors duration-250 group-hover:fill-[#27313A]"
        />

        {/* Rotating text ring controlled via scroll listener (around exact center 50,50) */}
        <g
          ref={outerRingRef}
          style={{
            transformOrigin: "50px 50px",
            willChange: "transform",
          }}
        >
          <text
            fill="#EDF4FF"
            fontSize="8.35"
            fontWeight="600"
            letterSpacing="0.13em"
            className="font-mono uppercase transition-colors duration-200 group-hover:fill-[#FFFFFF]"
          >
            <textPath
              href={`#${textPathId}`}
              startOffset="0%"
              textLength="227"
            >
              LET&apos;S CONNECT · LET&apos;S CONNECT ·
            </textPath>
          </text>
        </g>
      </svg>

      {/* ── 2. STATIONARY UPRIGHT TWO EYES WITH NATURAL VECTOR BLINKING ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 56 36"
          className="w-[34px] h-[22px] sm:w-[40px] sm:h-[26px] lg:w-[44px] lg:h-[28px] overflow-visible"
        >
          <defs>
            {/* Left Eye Oval Clip */}
            <clipPath id={leftClipId}>
              <ellipse cx="18.5" cy="18" rx="7.2" ry="10.2" />
            </clipPath>
            {/* Right Eye Oval Clip */}
            <clipPath id={rightClipId}>
              <ellipse cx="37.5" cy="18" rx="7.2" ry="10.2" />
            </clipPath>
          </defs>

          {/* ── LEFT EYE ── */}
          <g clipPath={`url(#${leftClipId})`}>
            {/* Sclera */}
            <ellipse cx="18.5" cy="18" rx="7.2" ry="10.2" fill="#FFFFFF" />
            {/* Subtle soft sky shading near upper sclera */}
            <ellipse cx="18.5" cy="11.5" rx="7.2" ry="4" fill="#DCEAFF" fillOpacity="0.45" />
            {/* Dark Pupil / Iris */}
            <ellipse
              cx="19.1"
              cy="18.2"
              rx="3.7"
              ry="4.9"
              fill="#17191C"
              className="transition-transform duration-300 ease-out group-hover:translate-x-[0.6px] group-hover:-translate-y-[0.5px]"
            />
            {/* Restrained Specular Catchlight */}
            <circle
              cx="17.7"
              cy="16.1"
              r="1.15"
              fill="#EDF4FF"
              className="transition-transform duration-300 ease-out group-hover:translate-x-[0.6px] group-hover:-translate-y-[0.5px]"
            />
            {/* Animated Upper Eyelid Curtain */}
            <g
              style={{
                transform: isLeftClosed ? "translateY(0px)" : "translateY(-23px)",
                transition: shouldReduceMotion
                  ? "none"
                  : isLeftClosed
                  ? "transform 130ms cubic-bezier(0.4, 0, 0.7, 1)"
                  : "transform 170ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <rect
                x="9"
                y="5"
                width="19"
                height="24"
                fill="#1F2830"
                className="transition-colors duration-250 group-hover:fill-[#27313A]"
              />
              <line
                x1="9"
                y1="28.5"
                x2="28"
                y2="28.5"
                stroke="#DCEAFF"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </g>
          </g>
          {/* Crisp Outer Eye Rim (Left) */}
          <ellipse
            cx="18.5"
            cy="18"
            rx="7.2"
            ry="10.2"
            fill="none"
            stroke="#D9E2EE"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />

          {/* ── RIGHT EYE ── */}
          <g clipPath={`url(#${rightClipId})`}>
            {/* Sclera */}
            <ellipse cx="37.5" cy="18" rx="7.2" ry="10.2" fill="#FFFFFF" />
            {/* Subtle soft sky shading near upper sclera */}
            <ellipse cx="37.5" cy="11.5" rx="7.2" ry="4" fill="#DCEAFF" fillOpacity="0.45" />
            {/* Dark Pupil / Iris */}
            <ellipse
              cx="38.1"
              cy="18.2"
              rx="3.7"
              ry="4.9"
              fill="#17191C"
              className="transition-transform duration-300 ease-out group-hover:translate-x-[0.6px] group-hover:-translate-y-[0.5px]"
            />
            {/* Restrained Specular Catchlight */}
            <circle
              cx="36.7"
              cy="16.1"
              r="1.15"
              fill="#EDF4FF"
              className="transition-transform duration-300 ease-out group-hover:translate-x-[0.6px] group-hover:-translate-y-[0.5px]"
            />
            {/* Animated Upper Eyelid Curtain */}
            <g
              style={{
                transform: isRightClosed ? "translateY(0px)" : "translateY(-23px)",
                transition: shouldReduceMotion
                  ? "none"
                  : isRightClosed
                  ? "transform 130ms cubic-bezier(0.4, 0, 0.7, 1)"
                  : "transform 170ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <rect
                x="28"
                y="5"
                width="19"
                height="24"
                fill="#1F2830"
                className="transition-colors duration-250 group-hover:fill-[#27313A]"
              />
              <line
                x1="28"
                y1="28.5"
                x2="47"
                y2="28.5"
                stroke="#DCEAFF"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </g>
          </g>
          {/* Crisp Outer Eye Rim (Right) */}
          <ellipse
            cx="37.5"
            cy="18"
            rx="7.2"
            ry="10.2"
            fill="none"
            stroke="#D9E2EE"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    </Link>
  );
};

export default FloatingConnectWidget;
