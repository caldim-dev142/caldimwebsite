"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote, Info } from "lucide-react";
import { useReducedMotion } from "framer-motion";

interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  quote: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sample-01",
    clientName: "Sample Client 01",
    role: "Engineering Director (Demo Placeholder)",
    quote:
      "CALDIM demonstrated exceptional engineering discipline throughout our engagement. Their team delivered clean software architecture, responsive communication, and dependable milestone execution.",
  },
  {
    id: "sample-02",
    clientName: "Sample Client 02",
    role: "Product Operations Lead (Demo Placeholder)",
    quote:
      "The custom software platform engineered by CALDIM transformed our internal operations. The deployment was smooth and eliminated complex manual spreadsheets across our team.",
  },
  {
    id: "sample-03",
    clientName: "Sample Client 03",
    role: "Technical Systems Architect (Demo Placeholder)",
    quote:
      "High-concurrency cloud stability and strict typing were prioritized from day one. Their attention to technical detail and architectural specifications is commendable.",
  },
  {
    id: "sample-04",
    clientName: "Sample Client 04",
    role: "Digital Innovation Manager (Demo Placeholder)",
    quote:
      "Working with CALDIM felt like having an integrated senior engineering division. Deliverables were tested thoroughly and shipped on time without technical debt.",
  },
  {
    id: "sample-05",
    clientName: "Sample Client 05",
    role: "Operations Strategy Lead (Demo Placeholder)",
    quote:
      "Their pragmatic approach to applied AI and automated workflow processing helped us streamline repetitive tasks with verified precision and deterministic reliability.",
  },
];

export interface WhatOurClientsSayProps {
  className?: string;
}

export const WhatOurClientsSay: React.FC<WhatOurClientsSayProps> = ({
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const total = TESTIMONIALS.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay only when not paused by hover or interaction
  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, shouldReduceMotion, nextSlide]);

  // Mobile swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartXRef.current = null;
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  return (
    <section
      id="clients-say"
      aria-labelledby="clients-heading"
      className={`relative z-30 w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] text-[#17191C] overflow-hidden select-none ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Client testimonials carousel"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-xs font-mono text-[#17191C] font-semibold uppercase tracking-wider mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              CLIENT PERSPECTIVES
            </div>

            <h2
              id="clients-heading"
              style={{ color: "#17191C" }}
              className="font-display text-[clamp(2.2rem,3.6vw,3.5rem)] font-extrabold tracking-tight leading-[1.12] mb-3"
            >
              What Our Clients Say
            </h2>

            <p
              style={{ color: "#56616D" }}
              className="font-sans text-sm sm:text-base leading-relaxed font-normal"
            >
              Discover how thoughtful design and innovative technology can create meaningful digital experiences.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-[#D9E2EE] bg-white hover:border-[#17191C] hover:bg-[#F8FAFC] flex items-center justify-center text-[#17191C] shadow-2xs transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-[#D9E2EE] bg-white hover:border-[#17191C] hover:bg-[#F8FAFC] flex items-center justify-center text-[#17191C] shadow-2xs transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* ── Testimonial Carousel Track ── */}
        <div className="relative overflow-hidden w-full">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {TESTIMONIALS.map((item, index) => {
              // Calculate 3 items to display on desktop starting from index
              const nextIndex1 = (index + 1) % total;
              const nextIndex2 = (index + 2) % total;
              const trio = [item, TESTIMONIALS[nextIndex1], TESTIMONIALS[nextIndex2]];

              return (
                <div
                  key={item.id}
                  className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                >
                  {trio.map((card, cardIndex) => (
                    <div
                      key={`${card.id}-${cardIndex}`}
                      className={`rounded-2xl p-7 sm:p-8 border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col justify-between shadow-[0_8px_25px_rgba(23,25,28,0.04)] transition-all duration-300 hover:border-blue-400/50 hover:bg-white hover:shadow-[0_14px_35px_rgba(23,25,28,0.08)] ${
                        cardIndex === 1
                          ? "hidden md:flex"
                          : cardIndex === 2
                          ? "hidden lg:flex"
                          : "flex"
                      }`}
                    >
                      <div>
                        {/* Quote mark and demo tag */}
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200/60 flex items-center justify-center text-blue-600">
                            <Quote size={18} className="rotate-180" />
                          </div>
                          <span className="font-mono text-[10px] font-bold text-slate-500 px-2 py-0.5 rounded bg-slate-200/60 uppercase">
                            DEMO REVIEW
                          </span>
                        </div>

                        {/* Quote Text */}
                        <p className="font-sans text-sm sm:text-[14.5px] text-[#334155] leading-relaxed mb-6 font-normal">
                          &ldquo;{card.quote}&rdquo;
                        </p>
                      </div>

                      {/* Author Info */}
                      <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                        <div>
                          <h4 className="font-display text-sm sm:text-[15px] font-bold text-[#17191C]">
                            {card.clientName}
                          </h4>
                          <span className="font-sans text-xs text-[#64748B] block mt-0.5">
                            {card.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Dot Indicators Below Carousel ── */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx
                  ? "w-8 bg-[#17191C]"
                  : "w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
            />
          ))}
        </div>

        {/* ── Mandatory Development-Only Demo Disclaimer Note ── */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-center text-xs font-mono text-slate-500">
          <Info size={13} className="shrink-0 text-slate-400" />
          <span>
            * Demonstration Notice: Content above reflects sample placeholders. To be replaced with verified customer testimonials prior to production.
          </span>
        </div>

      </div>
    </section>
  );
};

export default WhatOurClientsSay;
