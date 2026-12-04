import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { ContactInquirySection } from "@/components/contact/ContactInquirySection";
import { OfficeLocation } from "@/components/contact/OfficeLocation";
import { ContactClosingCTA } from "@/components/contact/ContactClosingCTA";

export const metadata: Metadata = {
  title: "Get in Touch & Consultation • CALDIM Engineering Software Division",
  description:
    "Connect directly with CALDIM's senior software architects and engineering practitioners. Start an architecture scoping conversation, review operational requirements, and plan enterprise deployments.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="relative w-full overflow-x-clip min-h-screen bg-[#FFFFFF]">
      {/* ── Section A: Editorial Contact Introduction with Signature Cloud Boundary ── */}
      <ContactHero />

      {/* ── Section B: Direct Contact Information Rail (3 Horizontal Columns + Thin Dividers) ── */}
      <ContactChannels />

      {/* ── Section C: Consultation Inquiry Workspace (Asymmetric Numbered Timeline + Open Form) ── */}
      <ContactInquirySection />

      {/* ── Section D: Headquarters and Google Maps Experience ── */}
      <OfficeLocation />

      {/* ── Section E: Full-Width Photographic Image CTA & Rising Global Footer ── */}
      <div
        id="contact-footer-container"
        className="stage-footer-container relative"
        style={{
          zIndex: 50,
          background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
        }}
      >
        <div className="stage-footer-pinned-track">
          <div className="stage-pinned-white w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-between pt-8 sm:pt-12 pb-20 sm:pb-28 bg-[#FFFFFF]">
            <ContactClosingCTA className="flex-1 flex flex-col justify-center" />
          </div>
        </div>
        {/* ── Shared Master Global Footer (Rising Stage with Sculpted Cloud Boundary) ── */}
        <Footer className="stage-footer-rising" />
      </div>
    </main>
  );
}
