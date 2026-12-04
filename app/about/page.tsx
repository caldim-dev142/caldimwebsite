import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { OurJourneyTimeline } from "@/components/about/OurJourneyTimeline";
import { CapabilitiesShowcase } from "@/components/about/CapabilitiesShowcase";
import { OurApproach } from "@/components/about/OurApproach";
import { IndustriesWeUnderstand } from "@/components/about/IndustriesWeUnderstand";
import { TechnologyInnovation } from "@/components/about/TechnologyInnovation";
import { TrustAndCredentials } from "@/components/about/TrustAndCredentials";
import { AboutClosingCTA } from "@/components/about/AboutClosingCTA";

export const metadata: Metadata = {
  title: "About CALDIM Software Division • Enterprise Engineering Heritage",
  description:
    "Learn about CALDIM's engineering heritage, our expansion into enterprise software development, applied AI solutions, and digital transformation for industrial enterprises.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main-content" className="relative w-full overflow-x-clip min-h-screen bg-[#FFFFFF]">
      {/* ── HERO: Typography-Led About Hero (Zero Images, Soft Evening Sky Gradient) ── */}
      <AboutHero />

      {/* ── SECTION A: Who We Are (Two-Column Editorial, Oversized 01, Typographic Highlights) ── */}
      <WhoWeAre />

      {/* ── SECTION B: Our Foundation (Refined Vertical Milestone Timeline, Oversized 02) ── */}
      <OurJourneyTimeline />

      {/* ── SECTION C: Our Expertise (Asymmetric Architecture Blocks, Oversized 03) ── */}
      <CapabilitiesShowcase />

      {/* ── SECTION D: Our Approach (Numbered Sequence with Thin Dividers, Oversized 04) ── */}
      <OurApproach />

      {/* ── SECTION E: Industries and Applications (Editorial Image & Text Composition, Oversized 05) ── */}
      <IndustriesWeUnderstand />

      {/* ── SECTION F: Technology and Innovation (Clean Structured Architecture Matrix, Oversized 06) ── */}
      <TechnologyInnovation />

      {/* ── SECTION G: Trust and Company Information (D-U-N-S® Certificate & Client Marquee, Oversized 07) ── */}
      <TrustAndCredentials />

      {/* ── SECTION H: Closing CTA & Rising Footer (Typography-Led, Oversized 08 + Overlapping Cloud) ── */}
      <div
        id="about-footer-container"
        className="stage-footer-container relative"
        style={{
          zIndex: 50,
          background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)",
        }}
      >
        <div className="stage-footer-pinned-track">
          <div className="stage-pinned-white w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-between pt-10 sm:pt-14 pb-14 sm:pb-20 bg-[#FFFFFF]">
            <AboutClosingCTA className="flex-1 flex flex-col justify-center" />
          </div>
        </div>
        {/* Rising Master Footer with Sculpted Cloud Boundary */}
        <Footer className="stage-footer-rising" />
      </div>
    </main>
  );
}
