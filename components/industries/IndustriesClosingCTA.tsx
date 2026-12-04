"use client";

import React from "react";
import { FadeUp, SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";

export interface IndustriesClosingCTAProps {
  className?: string;
}

export const IndustriesClosingCTA: React.FC<IndustriesClosingCTAProps> = ({ className = "" }) => {
  return (
    <section
      id="industries-cta"
      aria-labelledby="industries-cta-heading"
      className={`relative z-20 w-full py-10 sm:py-14 lg:py-16 select-none ${className}`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        <div
          className="relative rounded-2xl border border-[#D9E2EE] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 overflow-hidden"
          style={{
            background: "linear-gradient(125deg, #EDF4FF 0%, #FFFFFF 55%, #DCEAFF 100%)",
          }}
        >
          <div>
            <div className="max-w-3xl text-left">
              <SectionEyebrow className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D]">
                  START A CONVERSATION
                </span>
              </SectionEyebrow>

              <MaskedHeading
                as="h2"
                id="industries-cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-4"
              >
                Let&apos;s Build Solutions for Your Industry.
              </MaskedHeading>

              <StaggerText className="font-sans text-base sm:text-lg text-[#56616D] leading-relaxed font-normal max-w-2xl mb-8">
                Have a business challenge or a digital transformation requirement? Let&apos;s explore how the right software and AI solutions can help.
              </StaggerText>

              <FadeUp delay={0.2}>
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon="arrow"
                    aria-label="Discuss your requirements with CALDIM"
                  >
                    Discuss Your Requirements
                  </Button>

                  <Button
                    href="/products"
                    variant="secondary"
                    size="lg"
                    aria-label="Explore CALDIM software products"
                  >
                    Explore Products
                  </Button>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesClosingCTA;
