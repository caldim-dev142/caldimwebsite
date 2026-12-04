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

export default function TermsOfServicePage() {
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
              Terms of Service
            </MaskedHeading>
            <StaggerText
              trigger="mount"
              delay={0.12}
              className="text-[#56616D] font-sans text-base sm:text-lg max-w-2xl leading-relaxed font-normal"
            >
              General conditions and engineering SLAs for CALDIM software products.
            </StaggerText>
          </div>
        </section>

        <div id="terms-footer-container" className="stage-footer-container relative" style={{ zIndex: 50, backgroundColor: "#FFFFFF" }}>
          <div className="stage-footer-pinned-track">
            <section className="stage-pinned-white min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-12 sm:py-16 bg-white">
              <div className="container-wide max-w-4xl">
                <FadeUp delay={0.1}>
                  <div className="bg-white border border-[#D9E2EE] rounded-3xl p-6 sm:p-10 shadow-sm prose prose-slate max-w-none max-h-[50vh] overflow-y-auto">
                <p className="font-mono text-xs font-bold text-[#56616D] uppercase tracking-wider mb-8">
                  Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">1. Acceptance of Terms</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  By accessing or utilizing software, engineering modules, or consultation services provided by CALDIM Software Division ("CALDIM"), you agree to be bound by these Terms of Service. If you do not agree with any part of the terms, you may not access the Service.
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">2. Engineering & Scoping Services</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  CALDIM provides custom enterprise software development, system integrations, and pre-built operational modules. All technical estimates, architectural blueprints, and deployment timelines discussed during scoping phases are estimates based on provided requirements and are subject to final formalized Master Service Agreements (MSAs).
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">3. Intellectual Property</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  Unless otherwise explicitly stated in a custom engineering contract, all software architecture, source code, UI/UX designs, and proprietary modules (including but not limited to CalTIMS, CalRIMS, and CalTrack) remain the exclusive intellectual property of CALDIM. Client data processed through these platforms remains the exclusive property of the client.
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">4. Warranties and Limitation of Liability</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  CALDIM engineers software to the highest industry standards. However, services and platforms are provided "as is" and "as available" without any warranty or condition, express, implied, or statutory. In no event shall CALDIM be liable for any lost profits or special, incidental, or consequential damages arising out of or in connection with our site, our services, or these Terms.
                </p>
                
                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">5. Governing Law</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                </p>

                <h3 className="text-xl font-display font-bold text-[#27313A] mt-8 mb-4">6. Contact Us</h3>
                <p className="font-sans text-[#56616D] leading-relaxed mb-6">
                  For legal inquiries or clarifications regarding these Terms of Service, please contact us at: <br/>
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
