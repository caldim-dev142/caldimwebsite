import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ServicesHero } from "@/components/services/ServicesHero";
import { OurServices } from "@/components/services/OurServices";
import { TechnologyStack } from "@/components/sections/TechnologyStack";
import { WhatWeDoBest } from "@/components/sections/WhatWeDoBest";
import { LetsGetInTouch } from "@/components/sections/LetsGetInTouch";

export const metadata: Metadata = {
  title: "Services & Solutions | CALDIM Software Division",
  description:
    "Explore CALDIM's engineering software services and industrial digital solutions — bridging mechanical engineering, industrial hardware, and high-concurrency cloud architectures.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
        {/* ── 1. Services Hero ── */}
        <ServicesHero />

        {/* ── 2. Our Services (Exact Our Work layout & bottom-to-top scroll animations) ── */}
        <OurServices />

        {/* ── 3. Technology We Use (Light Enterprise Stack) ── */}
        <TechnologyStack variant="light" />

        {/* ── 4. What We Do Best (Core Capabilities) ── */}
        <WhatWeDoBest />

        {/* ── 5. Let's Get In Touch (Exact Homepage Pinned Stage) -> Rising Footer (Overlapping Cloud Boundary) ── */}
        <div id="services-footer-container" className="stage-footer-container relative" style={{ zIndex: 50, background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)" }}>
          <div className="stage-footer-pinned-track">
            <LetsGetInTouch className="stage-pinned-white" />
          </div>
          {/* ── Rising Master Footer with Sculpted Cloud Boundary ── */}
          <Footer className="stage-footer-rising" />
        </div>
      </main>
  );
}
