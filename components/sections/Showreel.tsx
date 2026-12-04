"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Play, Maximize2, X, Volume2, VolumeX } from "lucide-react";
import { FadeUp } from "../animations/Animations";

const CAPABILITIES = [
  "MOBILE APPLICATIONS",
  "WEB DEVELOPMENT",
  "AI SOLUTIONS",
  "ENTERPRISE SOFTWARE",
  "INDUSTRIAL DIGITAL ENGINEERING",
];

export const ShowreelSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [videoLoaded, setVideoLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleLoadedData = () => {
      setVideoLoaded(true);
      if (!shouldReduceMotion) {
        video.play().catch(() => setIsPlaying(false));
      }
    };
    const handleError = () => setHasError(true);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);

    if (!shouldReduceMotion) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
    };
  }, [shouldReduceMotion]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const openExpanded = () => {
    setIsExpanded(true);
    if (modalVideoRef.current && videoRef.current) {
      modalVideoRef.current.currentTime = videoRef.current.currentTime;
      modalVideoRef.current.play().catch(() => {});
    }
  };

  const closeExpanded = () => {
    setIsExpanded(false);
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
  };

  return (
    <section
      id="showreel"
      aria-labelledby="showreel-heading"
      className="bg-[#071B34] text-white py-16 sm:py-20 lg:py-28 relative overflow-hidden border-y border-[#102A43]"
    >
      {/* Cinematic Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <div
          className="absolute -top-40 right-1/4 w-[600px] h-[600px] rounded-full opacity-25 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(99, 102, 241, 0.1) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-10 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-caldim relative z-10">
        {/* Section Eyebrow */}
        <FadeUp>
          <div className="flex items-center gap-2 mb-8 sm:mb-12">
            <span className="font-display text-[12px] sm:text-[13px] font-semibold tracking-[0.15em] text-[#60A5FA] bg-[#1E3A8A]/40 border border-[#3B82F6]/30 px-3.5 py-1.5 rounded-full uppercase">
              CINEMATIC SHOWREEL • ENGINEERING IN MOTION
            </span>
            <span className="h-px bg-white/10 flex-1 max-w-[120px]" />
          </div>
        </FadeUp>

        {/* Two-Column Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* ── LEFT COLUMN: Uninterrupted Cinematic MP4 Video ── */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <div className="relative group rounded-2xl overflow-hidden border border-white/20 bg-[#071B34] shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-video select-none">
                {/* Real Continuous HTML5 MP4 Video */}
                <video
                  ref={videoRef}
                  src="/videos/caldim-showreel.mp4"
                  preload="auto"
                  muted={isMuted}
                  loop
                  playsInline
                  autoPlay={!shouldReduceMotion}
                  className="w-full h-full object-cover object-[center_35%] transition-transform duration-700"
                  aria-label="CALDIM Cinematic Showreel"
                />

                {/* Loading state indicator */}
                {!videoLoaded && !hasError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#071B34]/90 backdrop-blur-xs">
                    <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-[#3B82F6] animate-spin" />
                  </div>
                )}

                {/* Error fallback */}
                {hasError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#071B34] p-6 text-center">
                    <p className="font-display text-sm text-white/80 uppercase tracking-[0.1em] mb-2">
                      Video stream initializing...
                    </p>
                    <p className="font-body text-xs text-white/50">
                      /videos/caldim-showreel.mp4
                    </p>
                  </div>
                )}

                {/* Accessible Play Fallback if Autoplay Blocked */}
                {!isPlaying && videoLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Play showreel"
                      className="pointer-events-auto w-12 h-12 rounded-full bg-white/95 hover:bg-white text-[#071B34] flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <Play size={18} className="ml-0.5 fill-current" />
                    </button>
                  </div>
                )}

                {/* Subtle Ambient Hover Controls (Audio & Fullscreen) */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-auto z-10">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute showreel audio" : "Mute showreel audio"}
                    className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white/80 hover:text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  </button>
                  <button
                    type="button"
                    onClick={openExpanded}
                    aria-label="Expand cinematic showreel"
                    className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white/80 hover:text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <Maximize2 size={13} />
                  </button>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* ── RIGHT COLUMN: Editorial Storytelling & Capabilities ── */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <FadeUp delay={0.2}>
              <h2
                id="showreel-heading"
                className="font-display text-[clamp(1.85rem,3.2vw+0.4rem,2.85rem)] font-[440] text-white tracking-[-0.01em] leading-[1.18] mb-5"
              >
                We build digital experiences that move businesses forward.
              </h2>

              <p className="font-body text-[clamp(1rem,1.3vw+0.3rem,1.25rem)] text-white/80 leading-[1.38] font-normal tracking-[-0.015em] mb-8">
                From mobile applications and modern websites to AI-powered solutions,
                enterprise software and industrial digital systems, CALDIM brings design,
                technology and engineering together to solve real business challenges.
              </p>

              <div>
                <div className="font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] text-[#93C5FD] uppercase mb-3.5">
                  Core Engineering Capabilities:
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {CAPABILITIES.map((cap) => (
                    <span
                      key={cap}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 font-display text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.15em] text-white transition-colors"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Expanded Lightbox Modal Presentation */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
            onClick={closeExpanded}
          >
            <div
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                ref={modalVideoRef}
                src="/videos/caldim-showreel.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={closeExpanded}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ShowreelSection;
