"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Globe,
  Layers,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ButterflyBoundary } from "../shared/ButterflyBoundary";
import {
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
  CALDIM_EASE,
  CALDIM_VIEWPORT,
  CALDIM_TEXT_TIMING,
} from "@/components/animations/Animations";

export interface DigitalPossibilitiesVideo2Props {
  className?: string;
}

export const DigitalPossibilitiesVideo2: React.FC<DigitalPossibilitiesVideo2Props> = ({
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const userPausedRef = useRef<boolean>(false);

  const playVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  const pauseVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      playVideo();
    } else {
      userPausedRef.current = true;
      pauseVideo();
    }
  };

  // IntersectionObserver: Autoplay when in viewport (>= 30% visible) and pause when scrolled out
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPausedRef.current && !shouldReduceMotion) {
            playVideo();
          }
        } else {
          pauseVideo();
        }
      },
      { threshold: 0.30 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      pauseVideo();
    };
  }, [shouldReduceMotion, playVideo, pauseVideo]);

  return (
    <section
      ref={containerRef}
      id="video2-showcase"
      className={className}
      aria-label="Digital Possibilities Showcase"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="product-stage-content">
        {/* ═════════════════════════════════════════════════════════════
            TWIN-ARCH BUTTERFLY BOUNDARY SYSTEM (Solid Pure Black #000000)
            Exact sculpted butterfly silhouette (top & bottom) with zero color seams
            ═════════════════════════════════════════════════════════════ */}
        <ButterflyBoundary
          id="boundary-showreel"
          hasSculptedTop={true}
          hasSculptedBottom={true}
          theme="dark"
          strokeColor="rgba(255, 255, 255, 0.12)"
          className="w-full h-full min-h-screen lg:min-h-svh py-16 sm:py-20 lg:py-0 flex items-center bg-[#000000] text-white"
        >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">
          
          {/* ── Two-Column Layout: Left Editorial Content (38%), Right 16:9 Video (62%) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            
            {/* ═════════════════════════════════════════════════════════════
                LEFT COLUMN: Editorial Narrative, Capabilities & CTA (~38–40%)
            ═════════════════════════════════════════════════════════════ */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 order-1">
              
              {/* Section Eyebrow, Heading & Lead */}
              <div>
                <SectionEyebrow className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-[#60A5FA] font-bold uppercase tracking-[0.16em] mb-4 shadow-sm backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#60A5FA] animate-pulse" />
                  APPLIED ENGINEERING • SOFTWARE &amp; AI
                </SectionEyebrow>

                <MaskedHeading
                  as="h2"
                  id="video2-heading"
                  style={{ color: "#FFFFFF" }}
                  className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-extrabold text-white tracking-tight leading-[1.08] mb-3.5"
                >
                  Technology That Transforms{" "}
                  <span className="text-white block sm:inline">
                    Ideas Into Reality
                  </span>
                </MaskedHeading>

                <StaggerText
                  style={{ color: "#D6D6D6" }}
                  className="font-sans text-sm sm:text-base leading-relaxed font-normal text-[#D6D6D6]"
                >
                  We combine artificial intelligence, modern software development and innovative digital solutions to help businesses work smarter, grow faster and stay ahead in a rapidly evolving digital world.
                </StaggerText>
              </div>

              {/* 3 Architectural Capability Feature Blocks */}
              <div className="space-y-3 pt-1">
                
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={CALDIM_VIEWPORT}
                  transition={{ duration: 0.42, delay: CALDIM_TEXT_TIMING.itemBaseDelay, ease: CALDIM_EASE }}
                  className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.07] shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Cpu size={15} className="text-[#60A5FA] shrink-0" />
                    <h4 
                      style={{ color: "#FFFFFF" }}
                      className="font-display text-[15px] sm:text-base font-bold text-white transition-colors leading-snug"
                    >
                      Intelligent AI Solutions
                    </h4>
                  </div>
                  <p 
                    style={{ color: "#D6D6D6" }}
                    className="font-sans text-xs sm:text-[12.5px] leading-relaxed font-normal text-[#D6D6D6]"
                  >
                    Deploy pragmatic machine intelligence, custom model workflows, and automated reasoning to accelerate complex business operations.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={CALDIM_VIEWPORT}
                  transition={{ duration: 0.42, delay: CALDIM_TEXT_TIMING.itemBaseDelay + CALDIM_TEXT_TIMING.itemStagger, ease: CALDIM_EASE }}
                  className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.07] shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Layers size={15} className="text-[#60A5FA] shrink-0" />
                    <h4 
                      style={{ color: "#FFFFFF" }}
                      className="font-display text-[15px] sm:text-base font-bold text-white transition-colors leading-snug"
                    >
                      Innovative Software Development
                    </h4>
                  </div>
                  <p 
                    style={{ color: "#D6D6D6" }}
                    className="font-sans text-xs sm:text-[12.5px] leading-relaxed font-normal text-[#D6D6D6]"
                  >
                    Engineer scalable cloud architectures, high-performance web platforms, and reliable software systems with enterprise-grade precision.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={CALDIM_VIEWPORT}
                  transition={{ duration: 0.42, delay: CALDIM_TEXT_TIMING.itemBaseDelay + CALDIM_TEXT_TIMING.itemStagger * 2, ease: CALDIM_EASE }}
                  className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.07] shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Globe size={15} className="text-[#60A5FA] shrink-0" />
                    <h4 
                      style={{ color: "#FFFFFF" }}
                      className="font-display text-[15px] sm:text-base font-bold text-white transition-colors leading-snug"
                    >
                      Seamless Digital Experiences
                    </h4>
                  </div>
                  <p 
                    style={{ color: "#D6D6D6" }}
                    className="font-sans text-xs sm:text-[12.5px] leading-relaxed font-normal text-[#D6D6D6]"
                  >
                    Craft intuitive, responsive user interfaces and modern digital portals designed for effortless interaction and measurable growth.
                  </p>
                </motion.div>

              </div>

              {/* CTA Button with Global Circular Animation for Dark Video Section */}
              <div className="pt-2">
                <Button
                  href="/contact"
                  id="v2-discuss-cta"
                  variant="light"
                  size="lg"
                  icon="arrow"
                  className="font-bold tracking-wider uppercase"
                  aria-label="Discuss digital solutions with CALDIM Software Division"
                >
                  DISCUSS DIGITAL SOLUTIONS
                </Button>
              </div>

            </div>

            {/* ═════════════════════════════════════════════════════════════
                RIGHT COLUMN: Cinema-Grade 16:9 Video Player (~60–62%)
                Clean, minimal, premium corporate media presentation
            ═════════════════════════════════════════════════════════════ */}
            <div className="lg:col-span-7 order-2">
              <div
                onClick={togglePlay}
                className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 ring-0 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.90)] aspect-video cursor-pointer select-none group"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    togglePlay();
                  }
                }}
                aria-label={isPlaying ? "Pause CALDIM video" : "Play CALDIM video"}
              >
                {/* Primary Video Asset: Video 1 (CALDIM Showreel) */}
                <video
                  ref={videoRef}
                  src="/videos/caldim-showreel.mp4"
                  poster="/videos/caldim-showreel-poster.jpg"
                  preload="metadata"
                  muted={isMuted}
                  playsInline
                  loop
                  className="w-full h-full object-cover"
                  aria-label="CALDIM Engineering & Technology Showcase"
                />

                {/* Elegant Circular Play Button (Centered over poster; hidden when playing) */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 transition-opacity duration-300">
                    <div
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-md border border-white/60 flex items-center justify-center text-[#29272B] shadow-[0_8px_32px_rgba(0,0,0,0.60)] group-hover:scale-110 group-hover:bg-white group-hover:shadow-[0_12px_40px_rgba(255,255,255,0.25)] transition-all duration-300"
                      aria-hidden="true"
                    >
                      <Play size={26} className="fill-current translate-x-0.5 sm:w-8 sm:h-8" />
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </ButterflyBoundary>
      </div>
    </section>
  );
};

export default DigitalPossibilitiesVideo2;
