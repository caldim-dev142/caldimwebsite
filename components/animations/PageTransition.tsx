"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion, Variants } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * CALDIM Enterprise Page Transition Variants
 * Phase 2 Approved Transition Style:
 * - Exit: Smooth fade-out (0.18s), 0px movement (minimal, unobtrusive).
 * - Enter: Starts 10px below final position with opacity 0, smoothly moves up to y: 0 with opacity 1 (0.25s, ease-out).
 */
const transitionVariants: Variants = {
  initial: {
    opacity: 0,
  },
  enter: {
    opacity: 1,
    transition: {
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1] as const, // Natural, premium ease-out
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.18,
      ease: "easeOut",
    },
  },
};

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  // Ensure scroll is restored to top when navigating to a new route
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // Accessibility: respect prefers-reduced-motion
  if (shouldReduceMotion) {
    return <div className="w-full min-h-screen">{children}</div>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        variants={transitionVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="w-full min-h-screen flex flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
