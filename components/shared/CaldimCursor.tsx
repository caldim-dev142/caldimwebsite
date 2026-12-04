"use client";

import React, { useEffect, useRef, useState } from "react";

export const CaldimCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [hasMoved, setHasMoved] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [isTextInput, setIsTextInput] = useState<boolean>(false);

  useEffect(() => {
    // 1. Detect touch-only / mobile devices — completely disable custom cursor
    const touchCheck =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0);

    if (touchCheck) {
      setIsTouchDevice(true);
      return;
    }

    // 2. Reduced motion check
    const prefersReducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Coordinated physics state (bypassing React re-render loops for 120fps smoothness)
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let trailX = -100;
    let trailY = -100;
    let isVisible = false;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        setHasMoved(true);
        curX = mouseX;
        curY = mouseY;
        trailX = mouseX;
        trailY = mouseY;
      }

      // Detect interactive targets for hover states
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = !!target.closest(
          'a, button, [role="button"], input[type="submit"], input[type="button"], [data-interactive="true"], .cursor-pointer, select, video, iframe, [role="tab"], [role="link"], label, summary'
        );
        setIsHovered(isInteractive);

        const isInputTarget = !!target.closest(
          'input[type="text"], input[type="email"], input[type="tel"], input[type="password"], textarea, [contenteditable="true"]'
        );
        setIsTextInput(isInputTarget);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseLeave = () => {
      isVisible = false;
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
      if (trailRef.current) trailRef.current.style.opacity = "0";
    };

    const onMouseEnter = () => {
      isVisible = true;
      if (cursorRef.current) cursorRef.current.style.opacity = "1";
      if (trailRef.current) trailRef.current.style.opacity = "1";
    };

    // Smooth physics loop via requestAnimationFrame with high-fluidity damping
    const render = () => {
      if (isVisible) {
        // High-fluidity damping factors: snappy tracking with zero perceived lag
        const leadLerp = prefersReducedMotion ? 1 : 0.48;
        const trailLerp = prefersReducedMotion ? 1 : 0.20;

        const dx = mouseX - curX;
        const dy = mouseY - curY;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
          curX = mouseX;
          curY = mouseY;
        } else {
          curX += dx * leadLerp;
          curY += dy * leadLerp;
        }

        const tdx = mouseX - trailX;
        const tdy = mouseY - trailY;
        if (Math.abs(tdx) < 0.1 && Math.abs(tdy) < 0.1) {
          trailX = mouseX;
          trailY = mouseY;
        } else {
          trailX += tdx * trailLerp;
          trailY += tdy * trailLerp;
        }

        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }

        if (trailRef.current) {
          trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    animationFrameId = requestAnimationFrame(render);

    // Add root cursor-none class safely to hide default OS pointer on desktop
    document.documentElement.classList.add("caldim-custom-cursor-active");

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animationFrameId);
      document.documentElement.classList.remove("caldim-custom-cursor-active");
    };
  }, []);

  // Return nothing on touch / mobile devices
  if (isTouchDevice) {
    return null;
  }

  return (
    <>
      {/* ── Subtitle Flowing Light Trail (Organic Electric-Blue Aura) ── */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none z-[99998] transition-opacity duration-300"
        style={{
          width: "48px",
          height: "48px",
          marginLeft: "-24px",
          marginTop: "-24px",
          opacity: hasMoved && !isTextInput ? (isHovered ? 0.65 : 0.45) : 0,
          willChange: "transform",
        }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full transition-transform duration-300"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(37, 99, 235, 0.25) 45%, transparent 70%)",
            filter: "blur(4px)",
            transform: isHovered ? "scale(1.35)" : "scale(1)",
          }}
        />
      </div>

      {/* ── Primary CALDIM Branded Cursor Emblem ── */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[99999] transition-opacity duration-200"
        style={{
          opacity: hasMoved ? (isTextInput ? 0.2 : 1) : 0,
          willChange: "transform",
        }}
        aria-hidden="true"
      >
        {/* Centered Anchor Container */}
        <div
          className="relative flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `translate(-50%, -50%) scale(${
              isClicking ? 0.88 : isHovered ? 1.18 : 1
            })`,
          }}
        >
          {/* Neon Cyan Circular Ring with Multi-Layered Illumination */}
          <div
            className="relative w-[38px] h-[38px] rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              backgroundColor: "rgba(7, 27, 52, 0.82)", // Obsidian contrast backplate
              border: isHovered
                ? "1.75px solid #00F0FF"
                : "1.5px solid rgba(0, 240, 255, 0.85)",
              boxShadow: isHovered
                ? "0 0 16px rgba(0, 240, 255, 0.85), 0 0 30px rgba(37, 99, 235, 0.55), inset 0 0 10px rgba(0, 240, 255, 0.45)"
                : "0 0 10px rgba(0, 240, 255, 0.6), 0 0 20px rgba(37, 99, 235, 0.35), inset 0 0 6px rgba(0, 240, 255, 0.25)",
              backdropFilter: "blur(4px)",
            }}
          >
            {/* Center Genuine CALDIM Logo Emblem */}
            <div
              className="relative w-[21px] h-[13.5px] transition-transform duration-200 flex items-center justify-center"
              style={{
                filter:
                  "drop-shadow(0 0 3px rgba(0, 240, 255, 0.8)) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5))",
                transform: isHovered ? "scale(1.08)" : "scale(1)",
              }}
            >
              <img
                src="/logo/image.png"
                alt="CALDIM Emblem"
                width={21}
                height={14}
                className="object-contain w-full h-full pointer-events-none select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaldimCursor;
