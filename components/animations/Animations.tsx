"use client";

import React, { useRef, useEffect } from "react";
import {
  motion,
  MotionConfig,
  useInView,
  useAnimation,
  useReducedMotion,
} from "framer-motion";

/* ─── CALDIM 2.0 Shared Motion Tokens ──────────────────────────── */
export const CALDIM_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const CALDIM_TRANSITION_FAST = {
  duration: 0.16,
  ease: CALDIM_EASE,
} as const;

export const CALDIM_TRANSITION_BASE = {
  duration: 0.32,
  ease: CALDIM_EASE,
} as const;

export const CALDIM_TRANSITION_REVEAL = {
  duration: 0.45,
  ease: CALDIM_EASE,
} as const;

export const CALDIM_VIEWPORT = {
  once: true,
  margin: "-8% 0px -8% 0px",
} as const;

/**
 * Products-screen reference timing & stagger parameters (ProductShowcaseStage.tsx).
 * Used as the single source of truth for section/hero text choreography sitewide.
 */
export const CALDIM_TEXT_TIMING = {
  eyebrow: { y: 12, duration: 0.45, delay: 0 },
  heading: { y: 28, duration: 0.55, delay: 0.06 },
  subheading: { y: 14, duration: 0.50, delay: 0.12 },
  body: { y: 14, duration: 0.50, delay: 0.16 },
  itemBaseDelay: 0.20,
  itemStagger: 0.06,
  itemDuration: 0.42,
  cta: { y: 12, duration: 0.45, delay: 0.24 },
} as const;

/* ─── Global Reduced-Motion Provider ───────────────────────────── */
export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

/* ─── Standard Scroll-Triggered Reveal (CALDIM 2.0 Primitive) ──── */
interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  delay = 0,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, CALDIM_VIEWPORT);
  const controls = useAnimation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      controls.set("visible");
    } else if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.45, delay, ease: CALDIM_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ─── Legacy-Compatible Animation Utilities (Upgraded for a11y) ─── */
interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  delay = 0,
  duration = 0.55,
  className = "",
  once = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-80px" });
  const controls = useAnimation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      controls.set("visible");
    } else if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: shouldReduceMotion
            ? { duration: 0 }
            : { duration, delay, ease: CALDIM_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerRevealProps {
  children: React.ReactNode[];
  staggerDelay?: number;
  baseDelay?: number;
  className?: string;
}

export const StaggerReveal: React.FC<StaggerRevealProps> = ({
  children,
  staggerDelay = 0.08,
  baseDelay = 0,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={
            isInView || shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.45,
                  delay: baseDelay + i * staggerDelay,
                  ease: CALDIM_EASE,
                }
          }
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
};

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export const Counter: React.FC<CounterProps> = ({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
  className = "",
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setCount(end);
      return;
    }

    let rafId = 0;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isInView, end, duration, shouldReduceMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

/* ─── Products-Screen Signature Text Reveal Primitives ─── */
export type TextRevealTrigger = "inView" | "mount";

function useCaldimTextReveal(trigger: TextRevealTrigger = "inView") {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, CALDIM_VIEWPORT);
  const controls = useAnimation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      controls.set("visible");
    } else if (trigger === "mount" || isInView) {
      controls.start("visible");
    }
  }, [trigger, isInView, controls, shouldReduceMotion]);

  return { ref, controls, shouldReduceMotion };
}

interface CaldimTextPrimitiveProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  trigger?: TextRevealTrigger;
  className?: string;
}

interface MaskedHeadingProps extends CaldimTextPrimitiveProps {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  id?: string;
  style?: React.CSSProperties;
}

/**
 * Masked upward heading reveal matching ProductShowcaseStage's heading treatment:
 * `overflow-hidden pb-1 -mb-1` wrapper + smooth upward rise (28px, 0.55s, CALDIM_EASE).
 */
export const MaskedHeading: React.FC<MaskedHeadingProps> = ({
  children,
  as: Component = "h2",
  id,
  style,
  delay = CALDIM_TEXT_TIMING.heading.delay,
  duration = CALDIM_TEXT_TIMING.heading.duration,
  yOffset = CALDIM_TEXT_TIMING.heading.y,
  trigger = "inView",
  className = "",
}) => {
  const { ref, controls, shouldReduceMotion } = useCaldimTextReveal(trigger);
  const MotionHeading =
    (motion as unknown as Record<string, React.ElementType>)[Component] || motion.h2;

  return (
    <div ref={ref} className="overflow-hidden pb-1 -mb-1">
      <MotionHeading
        id={id}
        style={style}
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, y: yOffset },
          visible: {
            opacity: 1,
            y: 0,
            transition: shouldReduceMotion
              ? { duration: 0 }
              : { duration, delay, ease: CALDIM_EASE },
          },
        }}
        className={className}
      >
        {children}
      </MotionHeading>
    </div>
  );
};

interface StaggerTextProps extends CaldimTextPrimitiveProps {
  as?: "p" | "div" | "span" | "h3" | "h4";
  id?: string;
  style?: React.CSSProperties;
}

/**
 * Calm staggered entrance for taglines, descriptions, eyebrows, and CTA rows,
 * following ProductShowcaseStage's gentle 14px rise and CALDIM_EASE curve.
 */
export const StaggerText: React.FC<StaggerTextProps> = ({
  children,
  as: Component = "p",
  id,
  style,
  delay = CALDIM_TEXT_TIMING.body.delay,
  duration = CALDIM_TEXT_TIMING.body.duration,
  yOffset = CALDIM_TEXT_TIMING.body.y,
  trigger = "inView",
  className = "",
}) => {
  const { ref, controls, shouldReduceMotion } = useCaldimTextReveal(trigger);
  const MotionNode =
    (motion as unknown as Record<string, React.ElementType>)[Component] || motion.p;

  return (
    <MotionNode
      ref={ref}
      id={id}
      style={style}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: shouldReduceMotion
            ? { duration: 0 }
            : { duration, delay, ease: CALDIM_EASE },
        },
      }}
      className={className}
    >
      {children}
    </MotionNode>
  );
};

/**
 * Standardized section eyebrow / badge entrance (delay: 0s, y: 12px -> 0, 0.45s).
 */
export const SectionEyebrow: React.FC<StaggerTextProps> = ({
  children,
  delay = CALDIM_TEXT_TIMING.eyebrow.delay,
  duration = CALDIM_TEXT_TIMING.eyebrow.duration,
  yOffset = CALDIM_TEXT_TIMING.eyebrow.y,
  trigger = "inView",
  className = "",
  ...rest
}) => (
  <StaggerText
    as="div"
    delay={delay}
    duration={duration}
    yOffset={yOffset}
    trigger={trigger}
    className={className}
    {...rest}
  >
    {children}
  </StaggerText>
);

/* ─── Standard Kinetic Heading & Text Reveal Primitives ─── */
interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export const KineticHeading: React.FC<TextRevealProps> = ({
  children,
  delay = CALDIM_TEXT_TIMING.heading.delay,
  className = "",
  as: Component = "h2",
}) => (
  <MaskedHeading as={Component} delay={delay} className={className}>
    {children}
  </MaskedHeading>
);

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  delay = CALDIM_TEXT_TIMING.body.delay,
  className = "",
  as: Component = "p",
}) => (
  <StaggerText
    as={Component === "h1" || Component === "h2" ? "div" : Component}
    delay={delay}
    className={className}
  >
    {children}
  </StaggerText>
);

