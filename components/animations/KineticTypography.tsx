"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { CALDIM_EASE, CALDIM_TEXT_TIMING } from "./Animations";

/* ─── Shared Kinetic Motion Tokens ──────────────────────────────────────────
   Aligned with the Products-screen calm mechanical reveal ([0.16, 1, 0.3, 1]).
─────────────────────────────────────────────────────────────────────────── */
export const KINETIC_CALM = {
  duration: CALDIM_TEXT_TIMING.heading.duration,
  ease: CALDIM_EASE,
} as const;

/* ─── 1. Main Kinetic Heading Component ─────────────────────────────────────
   Splits headings into individual lines or phrases with overflow masking.
   Each line rises from +32px with a subtle spring overshoot.
─────────────────────────────────────────────────────────────────────────── */
interface KineticHeadingProps {
  as?: "h1" | "h2" | "h3" | "h4";
  id?: string;
  lines?: (string | React.ReactNode)[];
  text?: string;
  className?: string;
  baseDelay?: number;
  staggerDelay?: number;
  yOffset?: number;
}

export const KineticHeading: React.FC<KineticHeadingProps> = ({
  as: Component = "h2",
  id,
  lines,
  text,
  className = "",
  baseDelay = CALDIM_TEXT_TIMING.heading.delay,
  staggerDelay = 0.06,
  yOffset = CALDIM_TEXT_TIMING.heading.y,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {
    once: true,
    margin: "-8% 0px -8% 0px",
  });
  const shouldReduceMotion = useReducedMotion();

  // If explicit lines array provided, use it; otherwise split text by newline or treat as single line
  const headingLines = lines || (text ? [text] : []);

  return (
    <div ref={containerRef} className="inline-block w-full">
      <Component id={id} className={className}>
        {headingLines.map((line, index) => (
          <span
            key={index}
            className="block overflow-hidden pb-1 -mb-1 select-none"
          >
            <motion.span
              className="block will-change-transform"
              initial={{ opacity: 0, y: yOffset }}
              animate={
                isInView || shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: yOffset }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      ...KINETIC_CALM,
                      delay: baseDelay + index * staggerDelay,
                    }
              }
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Component>
    </div>
  );
};

/* ─── 2. Kinetic Eyebrow / Technical Badge ──────────────────────────────────
   Calm, restrained entrance for uppercase metadata badges.
─────────────────────────────────────────────────────────────────────────── */
interface KineticEyebrowProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const KineticEyebrow: React.FC<KineticEyebrowProps> = ({
  children,
  className = "",
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-6% 0px -6% 0px",
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={
        isInView || shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 12 }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.45, delay, ease: CALDIM_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ─── 3. Kinetic Body Copy ──────────────────────────────────────────────────
   Ensures body paragraphs remain calm, readable, and never jarring.
─────────────────────────────────────────────────────────────────────────── */
interface KineticBodyProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const KineticBody: React.FC<KineticBodyProps> = ({
  children,
  className = "",
  delay = CALDIM_TEXT_TIMING.body.delay,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-8% 0px -8% 0px",
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: CALDIM_TEXT_TIMING.body.y }}
      animate={
        isInView || shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: CALDIM_TEXT_TIMING.body.y }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: CALDIM_TEXT_TIMING.body.duration, delay, ease: CALDIM_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};

