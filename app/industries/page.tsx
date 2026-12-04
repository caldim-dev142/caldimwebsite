import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { IndustriesHero } from "@/components/industries/IndustriesHero";
import { IndustriesWeSupport } from "@/components/industries/IndustriesWeSupport";
import { TechnologyPoweringIndustries } from "@/components/industries/TechnologyPoweringIndustries";
import { TrustedCompaniesMarquee } from "@/components/sections/TrustedCompaniesMarquee";
import { IndustriesClosingCTA } from "@/components/industries/IndustriesClosingCTA";

export const metadata: Metadata = {
  title: "Industries We Serve • CALDIM IT, Software & AI Solutions",
  description:
    "Explore how CALDIM delivers custom software development, enterprise applications, intelligent automation, and AI solutions across ten core business industries.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <main id="main-content" className="relative w-full overflow-x-clip min-h-screen bg-[#FFFFFF]">
      {/* ── Section A: Editorial Industry Hero ── */}
      <IndustriesHero />

      {/* ── Section B: Ten-Industry Editorial Showcase (5 Balanced Rows × 2 Columns) ── */}
      <IndustriesWeSupport />

      {/* ── Section C: Technology Powering Industries (4 Capability Groups) ── */}
      <TechnologyPoweringIndustries />

      {/* ── Sections D & E: Trusted By + Closing CTA -> Rising Master Footer ── */}
      <div
        id="industries-footer-container"
        className="stage-footer-container relative"
        style={{ zIndex: 50, background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)" }}
      >
        <div className="stage-footer-pinned-track">
          <div className="stage-pinned-white w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-between pt-12 sm:pt-16 pb-16 sm:pb-24 bg-[#FFFFFF]">
            {/* ── Section D: Trusted By (Reused Homepage Marquee) ── */}
            <section
              id="industries-trusted-companies"
              aria-label="Trusted Enterprise Clients"
              className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 pb-6 sm:pb-8"
            >
              <TrustedCompaniesMarquee />
            </section>

            {/* ── Section E: Closing CTA ── */}
            <IndustriesClosingCTA className="flex-1 flex flex-col justify-center" />
          </div>
        </div>
        {/* ── Rising Master Footer with Sculpted Cloud Boundary ── */}
        <Footer className="stage-footer-rising" />
      </div>
    </main>
  );
}
