"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  Maximize2,
  X,
  FileText,
  Lock,
  ExternalLink,
} from "lucide-react";
import { SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";
import { TrustedCompaniesMarquee } from "@/components/sections/TrustedCompaniesMarquee";
import { Button } from "@/components/ui/Button";

const DUNS_PROFILE_URL =
  "https://profiles.dunsregistered.com/IndiaBasicProfile.aspx?PaArea=Email&SealkeyQ=E38723204810";

export const TrustAndCredentials: React.FC = () => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showModal]);

  const credentialDetails = [
    { label: "Registered Entity", value: "CALDIM ENGINEERING PRIVATE LIMITED" },
    { label: "D-U-N-S® Number", value: "86-039-9952" },
    { label: "Validity Period", value: "July 2026 – July 2027" },
    { label: "GST Registration", value: "33AAGCC4916J1ZP" },
    { label: "Place of Issue", value: "Mumbai, India" },
    {
      label: "Registered Address",
      value:
        "First Floor, 118, Minimac Business Centre, Arcot Road, Ramapuram, Chennai - 600087, Tamil Nadu, India",
    },
  ];

  return (
    <section
      id="credentials"
      aria-labelledby="trust-credentials-heading"
      className="relative z-20 w-full bg-[#FFFFFF] py-24 sm:py-28 lg:py-36 border-b border-[#D9E2EE] select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Header with Oversized Number */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            <span className="font-display text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-[#DCEAFF] tracking-tighter leading-none select-none block mb-2">
              07
            </span>
            <SectionEyebrow className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#56616D] mb-3">
              TRUST &amp; COMPANY INFORMATION • VERIFIED CREDENTIALS
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              id="trust-credentials-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
            >
              Built on Verified Engineering Trust.
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4">
            <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed font-normal">
              Official enterprise credentials, verified regulatory registrations, and industrial client
              partnerships.
            </StaggerText>
          </div>
        </div>

        {/* 1. Client Trust Infinite Marquee */}
        <div className="mb-14 sm:mb-18 p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-[#D9E2EE]">
          <TrustedCompaniesMarquee showHeader={true} className="bg-transparent" />
        </div>

        {/* 2. D-U-N-S Verified Corporate Entity Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column (7 cols): Verified D&B Information & Seal */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-7 sm:p-10 border border-[#D9E2EE] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-sans text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-[#27313A] inline-flex items-center gap-1.5">
                  <Award size={14} className="text-[#27313A]" />
                  <span>Official D&amp;B Certificate</span>
                </span>
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  Verified Active
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#27313A] tracking-tight mb-2">
                CALDIM ENGINEERING PRIVATE LIMITED
              </h3>
              <p className="font-sans text-sm text-[#56616D] leading-relaxed mb-6 font-normal">
                Officially registered with Dun &amp; Bradstreet (D&amp;B) and certified under global
                industrial enterprise compliance protocols.
              </p>

              {/* Verified Details Table */}
              <div className="space-y-3 font-sans text-xs border-t border-[#D9E2EE]/60 pt-4 mb-6">
                {credentialDetails.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-[#D9E2EE]/40 gap-1"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#56616D] uppercase">
                      {item.label}
                    </span>
                    <span className="font-sans text-xs font-bold text-[#27313A] sm:text-right max-w-sm">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#D9E2EE]/60">
              <Button
                type="button"
                onClick={() => setShowModal(true)}
                variant="primary"
                size="sm"
              >
                <Maximize2 size={14} className="mr-1.5" />
                <span>Inspect Official Certificate</span>
              </Button>

              <Button
                href={DUNS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                icon="external-link"
              >
                <span>Dun &amp; Bradstreet Profile</span>
              </Button>
            </div>
          </div>

          {/* Right Column (5 cols): Official Certificate Preview Thumbnail */}
          <div className="lg:col-span-5 bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-[#D9E2EE] flex flex-col items-center justify-center text-center">
            <div
              onClick={() => setShowModal(true)}
              className="group relative w-full aspect-[3/4] max-w-[280px] bg-white rounded-2xl shadow-md border border-[#D9E2EE] overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <Image
                src="/credentials/duns-certificate.png"
                alt="CALDIM Official D-U-N-S Registration Certificate"
                fill
                unoptimized
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white p-4">
                <Maximize2 size={24} />
                <span className="font-sans text-xs font-bold">Click to Expand Certificate</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-mono font-semibold text-[#56616D]">
              <Lock size={13} className="text-[#56616D]" />
              <span>D&amp;B Verified Digital Credential</span>
            </div>
          </div>
        </div>
      </div>

      {/* Official Certificate Fullscreen Modal */}
      {mounted &&
        showModal &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setShowModal(false)}
          >
            <div
              className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-3xl p-6 overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#D9E2EE] mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#27313A]">
                    D-U-N-S® Registration Certificate
                  </h3>
                  <p className="font-mono text-xs text-[#56616D]">
                    CALDIM ENGINEERING PRIVATE LIMITED • 86-039-9952
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-full bg-[#F1F5F9] hover:bg-[#D9E2EE] text-[#27313A] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative flex-1 min-h-[450px] w-full rounded-2xl bg-[#F8FAFC] overflow-hidden flex items-center justify-center">
                <Image
                  src="/credentials/duns-certificate.png"
                  alt="Official Dun and Bradstreet Certificate"
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#D9E2EE]">
                <a
                  href="/credentials/duns-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#27313A] hover:underline"
                >
                  <FileText size={14} />
                  <span>Open Full PDF Document</span>
                </a>
                <Button
                  type="button"
                  onClick={() => setShowModal(false)}
                  variant="primary"
                  size="sm"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
