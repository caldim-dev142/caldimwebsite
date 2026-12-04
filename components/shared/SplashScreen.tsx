"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export const SPLASH_STORAGE_KEY = "caldim_splash_seen";

// In-memory fallback when browser sessionStorage is blocked or unavailable
let hasShownSplashInMemory = false;

type SplashPhase = "idle" | "active" | "exiting" | "done";

/**
 * SplashScreen
 *
 * Minimal, restrained corporate introduction shown once per browser session on
 * initial website entry:
 * - Clean White (#FFFFFF) to Soft Sky Blue (#EDF4FF) background.
 * - Authentic CALDIM emblem (/logo/image.png) inside its signature #17191C mark tile.
 * - Left-to-right engineering Corporate Blue (#2563EB) rule animation.
 * - "CALDIM" wordmark & "Engineering. Technology. Intelligence." tagline.
 * - Coordinates with document readiness, locks background scroll cleanly during
 *   active intro, respects prefers-reduced-motion, and avoids hydration mismatch.
 */
export const SplashScreen: React.FC = () => {
  const [phase, setPhase] = useState<SplashPhase>("idle");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const currentPath = window.location.pathname || "/";
    // Skip splash entirely on admin routes
    if (currentPath.startsWith("/admin")) {
      document.documentElement.removeAttribute("data-caldim-splash");
      setPhase("done");
      return;
    }

    // Check whether session has already completed the splash introduction
    let alreadySeen = hasShownSplashInMemory;
    try {
      if (window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === "1") {
        alreadySeen = true;
      }
    } catch {
      // Fall back silently to in-memory flag if sessionStorage is restricted
    }

    if (alreadySeen) {
      document.documentElement.removeAttribute("data-caldim-splash");
      setPhase("done");
      return;
    }

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);

    // Promote pending CSS curtain to active lock and reveal animated React layer
    document.documentElement.setAttribute("data-caldim-splash", "active");
    setPhase("active");

    let cancelled = false;
    let loadCompleted = document.readyState === "complete";
    const minDurationMs = prefersReduced ? 480 : 1380;
    let minTimerDone = false;

    const timers: number[] = [];

    const markSeenAndExit = () => {
      if (cancelled) return;
      hasShownSplashInMemory = true;
      try {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      } catch {
        // Safe fallback when storage quota/access is blocked
      }

      // Restore background scroll smoothly as splash begins fading out
      document.documentElement.removeAttribute("data-caldim-splash");
      setPhase("exiting");

      const exitMs = prefersReduced ? 160 : 440;
      const unmountTimer = window.setTimeout(() => {
        if (!cancelled) {
          setPhase("done");
        }
      }, exitMs);
      timers.push(unmountTimer);
    };

    const tryFinish = () => {
      if (minTimerDone && loadCompleted) {
        markSeenAndExit();
      }
    };

    const handleLoad = () => {
      loadCompleted = true;
      tryFinish();
    };

    if (!loadCompleted) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    // Minimum visual introduction window (~1.38s + ~0.44s smooth exit = ~1.8s)
    const minTimer = window.setTimeout(() => {
      minTimerDone = true;
      tryFinish();
    }, minDurationMs);
    timers.push(minTimer);

    // Hard safety ceiling so external assets never trap visitors
    const safetyTimer = window.setTimeout(() => {
      loadCompleted = true;
      minTimerDone = true;
      tryFinish();
    }, 4500);
    timers.push(safetyTimer);

    return () => {
      cancelled = true;
      window.removeEventListener("load", handleLoad);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (phase === "idle" || phase === "done") {
    return null;
  }

  const isExiting = phase === "exiting";

  return (
    <div
      id="caldim-splash-screen"
      role="status"
      aria-label="CALDIM — Engineering. Technology. Intelligence."
      data-phase={phase}
      data-reduced-motion={reducedMotion ? "true" : "false"}
      className={`caldim-splash-overlay ${isExiting ? "is-exiting" : ""}`}
    >
      <div className="caldim-splash-content">
        {/* 1. Authentic CALDIM Mark Inside Global #17191C Brand Tile */}
        <div className="caldim-splash-mark-wrap">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#17191C] border border-[#27313A] shadow-[0_14px_34px_rgba(23,25,28,0.12)] flex items-center justify-center">
            <Image
              src="/logo/image.png"
              alt="CALDIM"
              width={40}
              height={28}
              className="w-8 sm:w-9 h-auto object-contain"
              priority
            />
          </div>
        </div>

        {/* 2. Wordmark */}
        <div className="caldim-splash-wordmark font-display font-semibold text-2xl sm:text-[32px] tracking-[0.28em] pl-[0.28em] uppercase text-[#27313A] leading-none mt-5">
          C<span className="text-[#17191C] font-bold">A</span>LDIM
        </div>

        {/* 3. Refined Left-to-Right Engineering Blue Line */}
        <div className="caldim-splash-rule-track" aria-hidden="true">
          <div className="caldim-splash-rule-fill" />
        </div>

        {/* 4. Tagline */}
        <p className="caldim-splash-tagline font-sans text-xs sm:text-sm font-medium tracking-[0.06em] text-[#56616D]">
          Engineering. Technology. Intelligence.
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
