"use client";

import React from "react";
import { Footer } from "@/components/layout/Footer";
import {
  FadeUp,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content">
        <section className="bg-[#EDF4FF] py-20 md:py-24 border-b border-[#D9E2EE]">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 text-left">
            <SectionEyebrow
              trigger="mount"
              className="badge mb-5 inline-flex items-center gap-2 shadow-xs bg-white border border-[#D9E2EE] text-[#56616D] font-mono text-xs font-semibold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full"
            >
              <ShieldCheck size={14} className="text-[#2563EB]" />
              <span>Legal &amp; Compliance</span>
            </SectionEyebrow>
            <MaskedHeading
              as="h1"
              trigger="mount"
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-5"
            >
              Privacy Policy
            </MaskedHeading>
            <StaggerText
              trigger="mount"
              delay={0.12}
              className="text-[#56616D] font-sans text-base sm:text-lg max-w-2xl leading-relaxed font-normal"
            >
              How CALDIM Software Division collects, uses, and protects your enterprise data.
            </StaggerText>
          </div>
        </section>

        <div id="privacy-footer-container" className="stage-footer-container relative" style={{ zIndex: 50, backgroundColor: "#FFFFFF" }}>
          <div className="stage-footer-pinned-track">
            <section className="stage-pinned-white min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-12 sm:py-16 bg-white">
              <div className="container-wide max-w-4xl">
                <FadeUp delay={0.1}>
                  <div className="bg-white border border-[#D9E2EE] rounded-3xl p-6 sm:p-10 shadow-sm prose prose-slate max-w-none max-h-[50vh] overflow-y-auto">
                <p className="font-mono text-xs font-bold text-[#56616D] uppercase tracking-wider mb-8">
                  Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">1. Information We Collect</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  CALDIM Software Division ("CALDIM," "we," "us," or "our") collects information necessary to provide enterprise software solutions, scoping consultations, and digital transformation services. This includes personal identification information (Name, Email Address, Phone Number), corporate information, and technical requirements provided voluntarily through our scoping forms or direct correspondence.
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">2. Use of Your Information</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  Information collected is strictly utilized to:
                </p>
                <ul className="list-disc pl-6 font-sans text-[#56616D] leading-relaxed mb-6 space-y-2">
                  <li>Facilitate engineering consultations and project scoping.</li>
                  <li>Deliver, maintain, and secure our enterprise software modules (e.g., CalTIMS, CalRIMS).</li>
                  <li>Provide customer support and technical assistance.</li>
                  <li>Ensure compliance with mutual Non-Disclosure Agreements (NDAs).</li>
                </ul>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">3. Data Security & Architecture</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  As an engineering-first division, we prioritize architectural security. We implement robust cryptographic protocols, automated vulnerability scanning, and isolated tenant environments to protect against unauthorized access, alteration, disclosure, or destruction of your corporate and personal data.
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">4. Data Sharing and Third Parties</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  We do not sell, trade, or rent your proprietary business logic or personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification with our trusted infrastructure partners solely for the purposes of hosting and deployment telemetry.
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">5. Contact Us</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact our engineering operations desk at: <br/>
                  <a href="mailto:support@caldimengg.in" className="text-[#27313A] hover:underline font-semibold">support@caldimengg.in</a>
                </p>
              </div>
            </FadeUp>
          </div>
        </section>
      </div>
      {/* ── Rising Master Footer with Sculpted Cloud Boundary ── */}
      <Footer className="stage-footer-rising" />
    </div>
  </main>
);
}
