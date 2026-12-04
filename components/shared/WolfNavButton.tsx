"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Calendar, Mail, ArrowRight, X, PhoneCall } from "lucide-react";
import { CALDIM_EASE } from "../animations/Animations";

export const WolfNavButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        isOpen &&
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={popoverRef}
      className="fixed z-[90] bottom-5 right-4 sm:bottom-6 sm:right-6 pointer-events-auto select-none"
    >
      {/* ── User-Friendly Quick Contact Popover ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25, ease: CALDIM_EASE }}
            className="absolute bottom-16 sm:bottom-18 right-0 w-[300px] sm:w-[330px] rounded-2xl bg-[#FFFFFF] border border-[#CBD5E1] shadow-[0_16px_40px_rgba(16,42,67,0.18)] p-4 sm:p-5 text-left z-50"
            role="dialog"
            aria-label="Contact CALDIM Engineering"
          >
            {/* Popover Header */}
            <div className="flex items-start justify-between pb-3 border-b border-[#E2E8F0] mb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                  <Image
                    src="/logo/image.png"
                    alt="CALDIM Emblem"
                    width={22}
                    height={22}
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#102A43] leading-tight">
                    Contact CALDIM
                  </h3>
                  <span className="font-mono text-[10px] text-[#2563EB] font-medium block">
                    Engineering Team • Online
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#102A43] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                aria-label="Close contact popover"
              >
                <X size={15} />
              </button>
            </div>

            {/* Quick Contact Options */}
            <p className="font-sans text-xs text-[#475569] mb-3.5 leading-relaxed">
              Have an enterprise project or automation inquiry? Connect directly with our lead architects.
            </p>

            <div className="space-y-2">
              {/* Primary Consultation Link */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6366F1] text-white hover:opacity-95 shadow-[0_4px_12px_rgba(37,99,235,0.25)] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Calendar size={15} className="shrink-0" />
                  <span className="font-sans text-xs font-semibold">
                    Book Consultation
                  </span>
                </div>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              {/* Direct Email Action */}
              <a
                href="mailto:contact@caldim.com"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#6366F1]/50 hover:bg-[#FFFFFF] text-[#102A43] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Mail size={15} className="text-[#2563EB] shrink-0" />
                  <div>
                    <span className="font-sans text-xs font-semibold block text-[#102A43]">
                      Email Engineering
                    </span>
                    <span className="font-mono text-[9.5px] text-[#64748B]">
                      contact@caldim.com
                    </span>
                  </div>
                </div>
                <ArrowRight
                  size={13}
                  className="text-[#94A3B8] group-hover:text-[#2563EB] transition-transform group-hover:translate-x-0.5"
                />
              </a>

              {/* Direct Solutions Page */}
              <Link
                href="/services"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3.5 py-2 rounded-xl text-[#475569] hover:text-[#2563EB] hover:bg-[#F8FAFC] transition-colors"
              >
                <span className="font-sans text-xs font-medium">
                  View Technical Capabilities
                </span>
                <span className="font-mono text-[10px] text-[#6366F1]">
                  Explore →
                </span>
              </Link>
            </div>

            {/* Response Time Guarantee */}
            <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[10px] font-mono text-[#64748B]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                Rapid response from our engineering team
              </span>
              <span className="text-[#94A3B8]">IST / UTC+5:30</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── User-Friendly Floating Trigger Button (No Evasion, Always Clickable) ── */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className={`group relative flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full border shadow-[0_8px_24px_rgba(16,42,67,0.14)] hover:shadow-[0_12px_32px_rgba(37,99,235,0.22)] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
          isOpen
            ? "bg-[#102A43] text-white border-[#102A43]"
            : "bg-[#FFFFFF] text-[#102A43] border-[#CBD5E1] hover:border-[#2563EB]"
        }`}
        aria-expanded={isOpen}
        aria-label="Toggle contact CALDIM engineering options"
      >
        {/* Pulsing Green "Online/Available" Beacon */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
        </span>

        {/* Message Icon or Close Icon */}
        {isOpen ? (
          <X size={16} className="text-white" />
        ) : (
          <MessageSquare size={16} className="text-[#2563EB] group-hover:scale-110 transition-transform" />
        )}

        {/* Friendly Text Label (Hidden on small mobile, clear on sm+) */}
        <span className="font-sans text-xs sm:text-[13px] font-bold tracking-tight">
          {isOpen ? "Close" : "Contact Us"}
        </span>
      </motion.button>
    </div>
  );
};

export default WolfNavButton;
