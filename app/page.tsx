import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/Hero";
import { WhatWeDoBest } from "@/components/sections/WhatWeDoBest";
import { DigitalPossibilitiesVideo2 } from "@/components/sections/DigitalPossibilitiesVideo2";
import { WorkingFlowProcess } from "@/components/sections/WorkingFlowProcess";
import { TechnologyStack } from "@/components/sections/TechnologyStack";
import { OurWork } from "@/components/sections/OurWork";
import { LetsGetInTouch } from "@/components/sections/LetsGetInTouch";
import { EventAnnouncementDialog } from "@/components/shared/EventAnnouncementDialog";

export const metadata: Metadata = {
  title: "CALDIM Software Division — Enterprise Engineering & AI Solutions",
  description:
    "CALDIM delivers precision engineering, enterprise software systems, and applied AI workflows for manufacturing, automotive, and modern industrial enterprises.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main id="main-content" data-page="home" className="relative overflow-x-clip bg-[#FFFFFF]">
        <EventAnnouncementDialog />
        {/* ── 01. Header / Hero (Soft Sky Blue: #EDF4FF with Cloud Transition) ── */}
        <HeroSection />

        {/* ── 02 & 03. Pinned Services Track (02) + Rising Twin-Arch Butterfly Video Section (03) ── */}
        <div
          id="video-showcase-container"
          className="stage-pair-container product-pair-container"
          style={{ position: "relative", zIndex: 28, backgroundColor: "#FFFFFF" }}
        >
          <div className="stage-pinned-track product-pinned-track">
            {/* ── 02. What We Do Best (Clean White: #FFFFFF, 6 Services with Hover Color-Fade) ── */}
            <WhatWeDoBest className="stage-pinned-white product-stage-white-pinned" />
          </div>
          {/* ── 03. Video Section (Rising Pure Black Butterfly Stage: #000000 Solid Video Showcase) ── */}
          <DigitalPossibilitiesVideo2 className="stage-rising-dark product-stage-black-rising product-stage-butterfly-dark" />
        </div>

        {/* ── 04. Development Stages / Working Process (White Stage — Tucks under Video Bottom Butterfly) ── */}
        <div
          id="stage-wrapper-workflow"
          style={{ position: "relative", zIndex: 25, marginTop: "-34px" }}
        >
          <WorkingFlowProcess />
        </div>

        {/* ── 05. Tech Stack We Use (Clean White: #FFFFFF, 5 Structured Tech Categories) ── */}
        <TechnologyStack variant="light" />

        {/* ── 06. Our Work Portfolio (Pure Black: #000000, 6 Portfolio Cards with Unique Gradients) ── */}
        <OurWork />

        {/* ── 07 & 08. Let's Get in Touch (Pinned Stage) -> Rising Footer (Overlapping Cloud Boundary) ── */}
        <div id="homepage-footer-container" className="stage-footer-container relative" style={{ zIndex: 50, background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)" }}>
          <div className="stage-footer-pinned-track">
            {/* ── 07. Let's Get in Touch (Clean White: #FFFFFF, Contact Card & Trusted Client Logos) ── */}
            <LetsGetInTouch className="stage-pinned-white" />
          </div>
          {/* ── 08. Footer (Rising Stage: #EDF4FF with Sculpted Cloud Top Boundary) ── */}
          <Footer className="stage-footer-rising" />
        </div>
      </main>
  );
}
