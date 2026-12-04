"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { NAVIGATION_CONFIG, NavItemConfig } from "@/lib/navigationConfig";
import { GetInTouchButton } from "@/components/ui/Button";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const [mobileOpenPathname, setMobileOpenPathname] = useState<string | null>(null);
  const mobileOpen = mobileOpenPathname === pathname;

  const headerRef = useRef<HTMLElement>(null);
  const capsuleRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const logoBoxRef = useRef<HTMLDivElement>(null);
  const logoWordmarkRef = useRef<HTMLSpanElement>(null);
  const logoSubRef = useRef<HTMLSpanElement>(null);
  const ctaBoxRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const mobileToggleBtnRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  // Explicit path matching against defined navigation config items
  const getActiveItem = useCallback((): NavItemConfig | undefined => {
    return NAVIGATION_CONFIG.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    );
  }, [pathname]);

  const activeItem = getActiveItem();

  // Ultra-smooth momentum lerp + Hermite smoothstep scroll animation
  useEffect(() => {
    let rafId: number | null = null;
    let targetProgress = 0;
    let currentProgress = 0;
    let isRunning = false;

    // Smoothstep Hermite polynomial: zero jerk at t=0 and zero snap at t=1
    const smoothstep = (t: number) => {
      const clamped = Math.max(0, Math.min(1, t));
      return clamped * clamped * (3 - 2 * clamped);
    };

    const applyScrollProgress = (p: number) => {
      const capsule = capsuleRef.current;
      if (!capsule) return;

      const winW = window.innerWidth;
      const isDesktop = winW >= 768;

      if (shouldReduceMotion) {
        // Reduced motion: preserve resting layout with Soft Evening Sky gradient
        capsule.style.maxWidth = "100%";
        capsule.style.transform = "translateY(0px)";
        capsule.style.height = isDesktop ? "90px" : "80px";
        capsule.style.borderRadius = "0px";
        capsule.style.paddingLeft = isDesktop ? "56px" : "20px";
        capsule.style.paddingRight = isDesktop ? "56px" : "20px";
        capsule.style.background = "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)";
        capsule.style.backdropFilter = "none";
        (capsule.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = "none";
        capsule.style.boxShadow = p > 0.02 ? "0 4px 20px rgba(23, 25, 28, 0.06)" : "none";
        capsule.style.borderColor = p > 0.02 ? "rgba(217, 226, 238, 0.85)" : "transparent";
        capsule.style.setProperty("--nav-text-color", "#27313A");
        capsule.style.setProperty("--nav-active-color", "#17191C");
        capsule.style.setProperty("--nav-arrow-color", "#56616D");
        capsule.style.setProperty("--logo-text-color", "#17191C");
        capsule.style.setProperty("--logo-sub-color", "#56616D");
        capsule.style.setProperty("--toggle-bg", "#FFFFFF");
        capsule.style.setProperty("--toggle-border", "#D9E2EE");
        capsule.style.setProperty("--toggle-text", "#17191C");
        return;
      }

      if (isDesktop) {
        // Desktop: Continuous inward gathering into floating frosted glass capsule
        const targetW = Math.min(1060, winW - 48);
        const currentW = winW - p * (winW - targetW);
        const currentY = p * 14; // Floats down 14px from top
        const currentH = 90 - p * 28; // 90px down to 62px
        const padX = 56 - p * 32; // 56px gutters down to 24px capsule padding
        const radius = p * 9999; // 0px to rounded-full pill

        capsule.style.maxWidth = `${currentW}px`;
        capsule.style.transform = `translateY(${currentY}px)`;
        capsule.style.height = `${currentH}px`;
        capsule.style.borderRadius = `${Math.min(radius, 9999)}px`;
        capsule.style.paddingLeft = `${padX}px`;
        capsule.style.paddingRight = `${padX}px`;

        // ── Permanent Soft Evening Sky Gradient: Identical to Hero & Footer across All Scroll States ──
        capsule.style.background = "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)";

        if (p > 0.02) {
          capsule.style.borderColor = "rgba(217, 226, 238, 0.85)";
          capsule.style.boxShadow = `0 ${(p * 8).toFixed(1)}px ${(p * 24).toFixed(1)}px rgba(23, 25, 28, ${(p * 0.08).toFixed(3)})`;
        } else {
          capsule.style.borderColor = "transparent";
          capsule.style.boxShadow = "none";
        }
        capsule.style.backdropFilter = "none";
        (capsule.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = "none";

        // Hairline bottom runner fades in only when edge-anchored if needed, otherwise hidden
        if (hairlineRef.current) {
          hairlineRef.current.style.opacity = "0";
        }

        // ── Typography & Navigation Color State ──
        capsule.style.setProperty("--logo-text-color", "#17191C");
        capsule.style.setProperty("--logo-sub-color", "#56616D");
        capsule.style.setProperty("--nav-text-color", p > 0.5 ? "#17191C" : "#27313A");
        capsule.style.setProperty("--nav-active-color", "#17191C");
        capsule.style.setProperty("--nav-arrow-color", "#56616D");

        // Subtly scale logo icon and CTA button for ultra-refined capsule fit
        if (logoBoxRef.current) {
          const logoScale = 1 - p * 0.05; // 1.0 -> 0.95
          logoBoxRef.current.style.transform = `scale(${logoScale})`;
        }
        if (ctaBoxRef.current) {
          const ctaScale = 1 - p * 0.04; // 1.0 -> 0.96
          ctaBoxRef.current.style.transform = `scale(${ctaScale})`;
        }
      } else {
        // Mobile / Tablet portrait: Smooth compact floating pill
        const currentW = winW - p * 24;
        const currentY = p * 12;
        const currentH = 80 - p * 24; // 80px down to 56px
        const padX = 20 - p * 6; // 20px down to 14px

        capsule.style.maxWidth = `${currentW}px`;
        capsule.style.transform = `translateY(${currentY}px)`;
        capsule.style.height = `${currentH}px`;
        capsule.style.borderRadius = `${p * 9999}px`;
        capsule.style.paddingLeft = `${padX}px`;
        capsule.style.paddingRight = `${padX}px`;

        // Mobile: Permanent Soft Evening Sky Gradient identical to Desktop, Hero & Footer
        capsule.style.background = "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)";

        if (p > 0.02) {
          capsule.style.borderColor = "rgba(217, 226, 238, 0.85)";
          const ambientShadow = `0 ${(p * 6).toFixed(1)}px ${(p * 18).toFixed(1)}px rgba(23, 25, 28, 0.08)`;
          capsule.style.boxShadow = ambientShadow;
        } else {
          capsule.style.borderColor = "transparent";
          capsule.style.boxShadow = "none";
        }
        capsule.style.backdropFilter = "none";
        (capsule.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = "none";

        capsule.style.setProperty("--logo-text-color", "#17191C");
        capsule.style.setProperty("--logo-sub-color", "#56616D");
        capsule.style.setProperty("--toggle-bg", "#FFFFFF");
        capsule.style.setProperty("--toggle-border", "#D9E2EE");
        capsule.style.setProperty("--toggle-text", "#17191C");

        if (hairlineRef.current) {
          hairlineRef.current.style.opacity = "0";
        }
      }

      // Synchronize exact rendered bottom edge of main navbar to CSS variable for sticky sub-navbars
      const currentBottom = isDesktop ? (90 - p * 14) : (80 - p * 12);
      document.documentElement.style.setProperty("--main-navbar-height", `${currentBottom}px`);
    };

    const animateLoop = () => {
      const diff = targetProgress - currentProgress;
      // Settled condition: stop animation loop when within threshold
      if (Math.abs(diff) < 0.0008) {
        currentProgress = targetProgress;
        const easedP = smoothstep(currentProgress);
        applyScrollProgress(easedP);
        isRunning = false;
        return;
      }

      // Responsive momentum lerp factor: 0.22 gives instant fluid settling without lag
      currentProgress = currentProgress + diff * 0.22;
      const easedP = smoothstep(currentProgress);
      applyScrollProgress(easedP);

      rafId = window.requestAnimationFrame(animateLoop);
    };

    const onScroll = () => {
      const scrollY = window.scrollY;
      targetProgress = Math.min(Math.max(scrollY / 130, 0), 1);

      if (!isRunning) {
        isRunning = true;
        rafId = window.requestAnimationFrame(animateLoop);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Initial sync
    targetProgress = Math.min(Math.max(window.scrollY / 130, 0), 1);
    currentProgress = targetProgress;
    applyScrollProgress(smoothstep(currentProgress));

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpenPathname(null);
        mobileToggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      mobileCloseBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      {/* 
        STATIC SPACER IN NORMAL DOCUMENT FLOW:
        Guarantees zero layout shift and prevents page content jumping when navbar transforms.
        Omitted on pages where the hero occupies the initial viewport directly behind the navbar.
      */}
      {!["/", "/services", "/industries", "/about"].includes(pathname) && (
        <div
          className="w-full h-20 md:h-[90px] lg:h-[90px] pointer-events-none select-none"
          aria-hidden="true"
        />
      )}

      {/* 
        FIXED NAVBAR HEADER CONTAINER (z-[100]):
        Stays permanently pinned at top of viewport so sections scroll smoothly underneath.
      */}
      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-[100] pointer-events-none select-none"
      >
        {/* 
          CONTINUOUSLY GATHERING FLOATING CAPSULE CONTAINER:
          - Starts edge-anchored (100% width, 56px gutters, 90px height, deep navy solid).
          - As user scrolls, width smoothly draws inward to 1060px, height contracts to 62px,
            corners round to full capsule pill, and surface transitions into luminous frosted glass.
          - On scroll up, smoothly expands back to full-width with zero jump or snap.
        */}
        <div
          ref={capsuleRef}
          className="pointer-events-auto mx-auto relative flex items-center justify-between border transition-none will-change-[transform,max-width,height,border-radius,background-color,box-shadow,border-color,padding]"
          style={{
            maxWidth: "100%",
            height: "90px",
            transform: "translateY(0px)",
            borderRadius: "0px",
            background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
            borderColor: "transparent",
            boxShadow: "none",
            paddingLeft: "56px",
            paddingRight: "56px",
          }}
        >
          {/* Subtle bottom hairline runner (visible only when edge-anchored at top) */}
          <div
            ref={hairlineRef}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#D9E2EE] to-transparent pointer-events-none transition-opacity duration-200"
          />

          {/* ══════════════════════════════════════════════════════════════════
              1. LEFT EDGE: CALDIM BRAND IDENTITY (Acts as Home)
                 Smoothly travels inward from the left as the capsule gathers.
          ══════════════════════════════════════════════════════════════════ */}
          <div
            ref={logoBoxRef}
            className="flex items-center justify-start shrink-0 relative z-20 origin-left will-change-transform"
          >
            <Link
              href="/"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-xl py-1 px-1.5 transition-all duration-200 select-none hover:opacity-90"
              aria-label="CALDIM Home"
            >
              {/* Premium High-Contrast Logo Icon Container (Deep Black #17191C with White Emblem) */}
              <div className="w-10 h-10 rounded-xl bg-[#17191C] border border-[#27313A] flex items-center justify-center shrink-0 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#27313A]">
                <Image
                  src="/logo/image.png"
                  alt="CALDIM Mark"
                  width={26}
                  height={18}
                  className="w-auto h-4.5 object-contain transition-transform duration-200 group-hover:scale-110"
                  priority
                />
              </div>

              {/* Wordmark & Technical Subtitle with CSS Variable Color Transition */}
              <div className="flex flex-col">
                <span
                  ref={logoWordmarkRef}
                  className="font-display font-medium text-[18px] tracking-[0.24em] uppercase transition-colors duration-150 leading-none text-[#17191C] group-hover:text-[#27313A]"
                  style={{ color: "var(--logo-text-color, #17191C)" }}
                >
                  C<span className="text-[#17191C] font-bold">A</span>LDIM
                </span>
                <span
                  ref={logoSubRef}
                  className="font-mono text-[8.5px] font-medium tracking-[0.20em] uppercase leading-none mt-1 hidden sm:block text-[#56616D] transition-colors duration-150"
                  style={{ color: "var(--logo-sub-color, #56616D)" }}
                >
                  ENGINEERING • SOFTWARE • AI
                </span>
              </div>
            </Link>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              2. CENTER ZONE: MATHEMATICALLY & VISUALLY CENTERED NAVIGATION
                 Remains exactly centered relative to the viewport at all times.
                 Logo and CTA move inward around it without ever colliding.
          ══════════════════════════════════════════════════════════════════ */}
          <div className="hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto">
            <nav
              ref={navContainerRef}
              className="flex items-center justify-center gap-5 lg:gap-7 xl:gap-8 h-full whitespace-nowrap"
              aria-label="Main navigation"
            >
              {NAVIGATION_CONFIG.map((item) => {
                const isCurrentActive = activeItem?.id === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={isCurrentActive ? "page" : undefined}
                    data-active={isCurrentActive ? "true" : "false"}
                    className={`caldim-nav-link group relative py-1.5 inline-flex items-center font-sans tracking-normal whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-white text-[14.5px] lg:text-[15px] xl:text-[15.5px] hover:text-[#17191C] ${
                      item.hasArrow ? "gap-1.5" : "gap-0"
                    } ${isCurrentActive ? "font-semibold" : "font-normal"}`}
                    style={{
                      color: isCurrentActive
                        ? "var(--nav-active-color, #17191C)"
                        : "var(--nav-text-color, #27313A)",
                    }}
                  >
                    <span className="caldim-nav-label relative inline-block">
                      {item.label}
                      <span className="caldim-nav-underline" aria-hidden="true" />
                    </span>

                    {/* Animated navigation arrow for items with child sections */}
                    {item.hasArrow && (
                      <ChevronDown
                        size={12}
                        aria-hidden="true"
                        className={`transition-all duration-250 ease-out group-hover:translate-y-1 group-hover:text-[#17191C] ${
                          isCurrentActive ? "opacity-100" : "opacity-85"
                        }`}
                        style={{
                          color: isCurrentActive
                            ? "var(--nav-active-color, #17191C)"
                            : "var(--nav-arrow-color, #56616D)",
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              3. RIGHT EDGE: GET IN TOUCH ACTION BUTTON WITH CIRCULAR REVEAL
                 Deep Black with white text and smooth interaction.
          ══════════════════════════════════════════════════════════════════ */}
          <div
            ref={ctaBoxRef}
            className="flex items-center justify-end shrink-0 relative z-20 origin-right will-change-transform"
          >
            {/* Desktop CTA Button — Lime Pill + Independently Sliding Arrow */}
            <div className="hidden md:flex items-center shrink-0">
              <GetInTouchButton
                id="navbar-get-in-touch"
                href="/contact"
                label="Get in Touch"
                aria-label="Get in Touch with CALDIM"
              />
            </div>

            {/* Mobile Menu Toggle Button (< 768px) */}
            <button
              ref={mobileToggleBtnRef}
              type="button"
              onClick={() =>
                setMobileOpenPathname((prev) => (prev === pathname ? null : pathname))
              }
              className="md:hidden rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C] shrink-0 flex items-center justify-center w-10 h-10 p-2 border shadow-xs"
              style={{
                backgroundColor: "var(--toggle-bg, #FFFFFF)",
                borderColor: "var(--toggle-border, #D9E2EE)",
                color: "var(--toggle-text, #17191C)",
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════════
          MOBILE SLIDE-IN NAVIGATION DRAWER (< 768px) (z-[120])
      ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-[120] md:hidden flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            id="mobile-navigation"
          >
            {/* Backdrop */}
            <div
              onClick={() => setMobileOpenPathname(null)}
              className="fixed inset-0 bg-[#17191C]/50 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Slide-In Right Drawer in Clean White */}
            <motion.div
              ref={mobileDrawerRef}
              initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative z-10 w-[88vw] max-w-[360px] h-[100dvh] bg-white border-l border-[#D9E2EE] shadow-2xl flex flex-col overflow-y-auto"
            >
              {/* Drawer Top Bar */}
              <div className="flex items-center justify-between px-5 h-20 border-b border-[#D9E2EE] shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F8FAFC] border border-[#D9E2EE] flex items-center justify-center">
                    <Image
                      src="/logo/image.png"
                      alt="CALDIM"
                      width={20}
                      height={14}
                      className="h-3.5 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-medium text-[17px] tracking-[0.22em] text-[#17191C] uppercase leading-none">
                      C<span className="text-[#17191C] font-bold">A</span>LDIM
                    </span>
                    <span className="text-[8.5px] font-medium tracking-[0.20em] text-[#56616D] uppercase mt-1 leading-none font-mono">
                      ENGINEERING • SOFTWARE • AI
                    </span>
                  </div>
                </div>
                <button
                  ref={mobileCloseBtnRef}
                  type="button"
                  onClick={() => setMobileOpenPathname(null)}
                  className="p-2 rounded-lg text-[#17191C] hover:text-black bg-[#F8FAFC] border border-[#D9E2EE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C]"
                  aria-label="Close navigation drawer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Navigation Items */}
              <nav
                className="flex-1 px-4 py-6 flex flex-col gap-2 overflow-y-auto"
                aria-label="Mobile sections"
              >
                {NAVIGATION_CONFIG.map((item) => {
                  const isCurrentActive = activeItem?.id === item.id;

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpenPathname(null)}
                      aria-current={isCurrentActive ? "page" : undefined}
                      className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-sm transition-all border ${isCurrentActive
                        ? "bg-[#F8FAFC] border-[#D9E2EE] text-[#17191C] shadow-xs"
                        : "text-[#56616D] hover:text-[#17191C] hover:bg-[#F8FAFC] border-transparent"
                        }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-sans text-[14.5px] font-semibold text-[#17191C] tracking-normal">
                          {item.label}
                        </span>
                        <span className="text-[12px] text-[#56616D] font-sans">
                          {item.description}
                        </span>
                      </div>

                      {item.hasArrow ? (
                        <ChevronRight
                          size={16}
                          className={isCurrentActive ? "text-[#17191C]" : "text-[#56616D]"}
                        />
                      ) : (
                        <ArrowRight
                          size={15}
                          className={isCurrentActive ? "text-[#17191C]" : "text-[#56616D]"}
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Drawer Footer CTA */}
              <div className="p-5 border-t border-[#D9E2EE] bg-[#EDF4FF]/50 flex flex-col items-center gap-3 shrink-0">
                <GetInTouchButton
                  id="mobile-drawer-get-in-touch"
                  href="/contact"
                  label="Get in Touch"
                  compact
                  aria-label="Get in Touch with CALDIM"
                  onClick={() => setMobileOpenPathname(null)}
                />
                <div className="text-center text-[10px] text-[#56616D] font-mono">
                  CALDIM Engineering • Aerospace &amp; Industrial Systems
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
