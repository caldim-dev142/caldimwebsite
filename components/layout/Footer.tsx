"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Building,
  FileText,
  ArrowUp,
} from "lucide-react";
import { ExactCloudBoundary } from "@/components/shared/ExactCloudBoundary";

interface FooterLink {
  label: string;
  href: string;
}

const QUICK_LINKS: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = "" }) => {
  const currentYear = new Date().getFullYear();

  const isRising = className.includes("stage-footer-rising");

  const handleBackToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer
      id="site-footer"
      style={{
        background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
      }}
      className={`relative w-full text-[#17191C] z-60 ${!isRising ? "-mt-16 sm:-mt-20 lg:-mt-24 xl:-mt-28" : ""} pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 ${className}`}
      aria-label="Site footer"
    >
      {/* ── Exact Reference Organic Cloud Silhouette Revealing Continuous Footer Gradient ── */}
      <ExactCloudBoundary position="footer-top" />

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 relative z-10">

        {/* ── Contextual Upper-Right Footer Back-to-Top Interaction ── */}
        <div className="flex items-center justify-start sm:justify-end -mt-2 sm:-mt-3 mb-7 sm:mb-8 lg:mb-9 pb-4 border-b border-[#D9E2EE]/75">
          <button
            id="footer-back-to-top"
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="caldim-backtotop-trigger group inline-flex items-center gap-1.5 min-h-[44px] px-2.5 py-2 -ml-2.5 sm:ml-0 sm:-mr-2.5 rounded-xl text-[12.5px] sm:text-[13.5px] font-sans font-medium text-[#56616D] hover:text-[#17191C] hover:bg-white/45 transition-[background-color,color] duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#CFD9EE]"
          >
            <span className="relative tracking-tight leading-snug text-left sm:text-right">
              <span>Sh*t! I&apos;ve gone too far… </span>
              <span
                className="caldim-backtotop-emoji mx-0.5 text-[15px] leading-none align-middle"
                aria-hidden="true"
              >
                🙈
              </span>
              <span> Take me back up</span>
              <span
                aria-hidden="true"
                className="block h-[1.5px] bg-[#2563EB]/75 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-250 ease-out mt-0.5 motion-reduce:transition-none"
              />
            </span>
            <span
              className="caldim-backtotop-arrow items-center justify-center text-[#2563EB] group-hover:text-[#1D4ED8] shrink-0"
              aria-hidden="true"
            >
              <ArrowUp size={15} strokeWidth={2.25} />
            </span>
          </button>
        </div>

        {/* ── Main Footer Grid (3 Clean Columns) ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-[#D9E2EE]">

          {/* ── Column 1: Company Branding & Social Links (4 cols desktop, 6 cols tablet) ── */}
          <div className="md:col-span-6 lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Brand Logo & Wordmark */}
              <Link
                href="/"
                 aria-label="CALDIM Home"
              >
                <div className="w-10 h-10 rounded-xl bg-[#17191C] border border-[#27313A] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                  <Image
                    src="/logo/image.png"
                    alt="CALDIM Mark"
                    width={26}
                    height={18}
                    className="w-auto h-4.5 object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-medium text-lg tracking-[0.24em] uppercase text-[#17191C] leading-none">
                    C<span className="text-[#17191C] font-bold">A</span>LDIM
                  </span>
                  <span className="font-mono text-[8.5px] font-medium tracking-[0.20em] uppercase text-[#56616D] mt-1 leading-none">
                    ENGINEERING • SOFTWARE • AI
                  </span>
                </div>
              </Link>

              {/* Company Description */}
              <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed max-w-sm mb-6">
                CALDIM Engineering Private Limited delivers integrated engineering, custom enterprise software platforms, and applied AI workflows. Purpose-built systems designed for manufacturing, aerospace, and modern industrial enterprises.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/company/caldim-engineering/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CALDIM on LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white border border-[#D9E2EE] hover:border-[#17191C] hover:bg-[#DCEAFF] text-[#17191C] transition-all duration-200 flex items-center justify-center shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C]"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/caldim_engineering?igsh=a3NpaDZ0aGZlcnQ0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CALDIM on Instagram"
                  className="w-10 h-10 rounded-xl bg-white border border-[#D9E2EE] hover:border-[#17191C] hover:bg-[#DCEAFF] text-[#17191C] transition-all duration-200 flex items-center justify-center shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191C]"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D9E2EE] text-[11px] font-mono text-[#17191C] shadow-2xs">
                  <ShieldCheck size={13} className="text-[#17191C]" />
                  <span>D-U-N-S® <strong>86-039-9952</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Column 2: Quick Links (3 cols desktop, 6 cols tablet) ── */}
          <div className="md:col-span-6 lg:col-span-3">
            <h4 className="font-sans text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#17191C] mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs sm:text-[13.5px] text-[#56616D] hover:text-[#17191C] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Verified Company Legal Information & Contact (5 cols desktop, 12 cols tablet) ── */}
          <div className="md:col-span-12 lg:col-span-5 space-y-5">
            <h4 className="font-sans text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#17191C] mb-4">
              Company Legal Information
            </h4>

            {/* Legal Entity Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D9E2EE] shadow-2xs space-y-3">
              <div className="flex items-start gap-2.5">
                <Building size={16} className="text-[#17191C] shrink-0 mt-0.5" />
                <div>
                  <div className="font-sans text-xs font-semibold text-[#17191C]">
                    CALDIM Engineering Private Limited
                  </div>
                  <div className="font-mono text-[11px] text-[#56616D]">
                    Software &amp; Digital Automation Division
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2 pt-2 border-t border-[#D9E2EE] text-xs font-mono">
                <div>
                  <span className="text-[#56616D] text-[10.5px] block">GSTIN:</span>
                  <span className="font-semibold text-[#17191C]">33AAGCC4916J1ZP</span>
                </div>
                <div>
                  <span className="text-[#56616D] text-[10.5px] block">D-U-N-S®:</span>
                  <span className="font-semibold text-[#17191C]">86-039-9952</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#D9E2EE] text-xs space-y-1">
                <div className="flex items-start gap-2">
                  <MapPin size={13} className="text-[#17191C] shrink-0 mt-0.5" />
                  <span className="text-[11.5px] text-[#56616D] leading-snug">
                    Minimac Business Centre #118, First Floor, Arcot Road, Ramapuram, Chennai – 600087, Tamil Nadu, India
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#D9E2EE] flex flex-wrap items-center gap-4 text-xs font-sans">
                <a
                  href="mailto:support@caldimengg.in"
                  className="inline-flex items-center gap-1.5 text-[#56616D] hover:text-[#17191C] transition-colors"
                >
                  <Mail size={13} className="text-[#17191C]" />
                  <span>support@caldimengg.in</span>
                </a>
                <a
                  href="tel:+918925862845"
                  className="inline-flex items-center gap-1.5 text-[#56616D] hover:text-[#17191C] transition-colors"
                >
                  <Phone size={13} className="text-[#17191C]" />
                  <span>+91 8925862845</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar: Dynamic Copyright & Legal Links ── */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#56616D]">
          <div>
            &copy; {currentYear} CALDIM Engineering Private Limited. All rights reserved.
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-[#56616D] hover:text-[#17191C] transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#D9E2EE]">·</span>
            <Link
              href="/terms"
              className="text-[#56616D] hover:text-[#17191C] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
