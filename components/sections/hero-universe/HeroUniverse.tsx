"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import { UNIVERSE_PRODUCTS, UniverseProduct } from "./types";
import { IntelligenceCore } from "./IntelligenceCore";
import { OrbitalRings } from "./OrbitalRings";
import { ConduitNetwork } from "./ConduitNetwork";
import { DomainNode } from "./DomainNode";
import { ProductDossier } from "./ProductDossier";

export const HeroUniverse: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [isMobileOrTablet, setIsMobileOrTablet] = useState<boolean>(false);

  // Responsive breakpoint tracker for dossier placement (under viewport vs in-viewport)
  useEffect(() => {
    const checkBreakpoint = () => {
      setIsMobileOrTablet(window.innerWidth < 1024);
    };
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint, { passive: true });
    return () => window.removeEventListener("resize", checkBreakpoint);
  }, []);

  // ── Throttled RequestAnimationFrame Parallax Engine (Fixes Audit Defect 4) ──
  const rafId = useRef<number | null>(null);
  const mouseCoords = useRef<{ x: number; y: number } | null>(null);
  const currentRotation = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const updateParallax = useCallback(() => {
    if (!sceneRef.current || shouldReduceMotion) return;

    if (mouseCoords.current) {
      // Calculate target rotation limited strictly to ±4 degrees
      const targetY = mouseCoords.current.x * 4;
      const targetX = -mouseCoords.current.y * 4;

      // Smooth lerp (0.12 factor)
      currentRotation.current.x += (targetX - currentRotation.current.x) * 0.12;
      currentRotation.current.y += (targetY - currentRotation.current.y) * 0.12;
    } else {
      // Return to neutral (0, 0)
      currentRotation.current.x += (0 - currentRotation.current.x) * 0.1;
      currentRotation.current.y += (0 - currentRotation.current.y) * 0.1;
    }

    sceneRef.current.style.transform = `perspective(1000px) rotateX(${currentRotation.current.x.toFixed(
      2
    )}deg) rotateY(${currentRotation.current.y.toFixed(2)}deg)`;

    // Continue loop if not settled
    if (
      mouseCoords.current ||
      Math.abs(currentRotation.current.x) > 0.05 ||
      Math.abs(currentRotation.current.y) > 0.05
    ) {
      rafId.current = requestAnimationFrame(updateParallax);
    } else {
      currentRotation.current = { x: 0, y: 0 };
      sceneRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      rafId.current = null;
    }
  }, [shouldReduceMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1 to 1
    mouseCoords.current = { x, y };

    if (!rafId.current) {
      rafId.current = requestAnimationFrame(updateParallax);
    }
  };

  const handlePointerLeave = () => {
    mouseCoords.current = null;
    if (!rafId.current) {
      rafId.current = requestAnimationFrame(updateParallax);
    }
  };

  const activeProductData = UNIVERSE_PRODUCTS.find((p) => p.id === selectedProduct) || null;

  const handleSelect = (id: string) => {
    setSelectedProduct((prev) => (prev === id ? null : id));
  };

  const handleCloseDossier = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* ── 3D Universe Viewport Container ── */}
      <div
        ref={containerRef}
        id="universeViewport"
        aria-label="CALDIM Autonomous Industrial Intelligence Universe"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[500px] xl:max-w-[520px] aspect-square rounded-[24px] sm:rounded-[28px] bg-white border border-[#CBD5E1] shadow-[0_16px_48px_-12px_rgba(16,42,67,0.09),0_2px_8px_rgba(16,42,67,0.03)] overflow-hidden select-none touch-manipulation"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08) 0%, rgba(37, 99, 235, 0.03) 50%, transparent 72%), #FFFFFF",
        }}
      >
        {/* 3D Scene Layer */}
        <div
          ref={sceneRef}
          className="absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-out"
          style={{
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          {/* Layer 1: Concentric Tilted Orbital Rings */}
          <OrbitalRings reducedMotion={shouldReduceMotion ?? false} />

          {/* Layer 2: Curved Data Conduits & Traveling Particles */}
          <ConduitNetwork
            selectedProduct={selectedProduct}
            hoveredProduct={hoveredProduct}
            reducedMotion={shouldReduceMotion ?? false}
          />

          {/* Layer 3: Central Faceted Intelligence Core */}
          <IntelligenceCore
            selectedProduct={selectedProduct}
            activeProductName={activeProductData?.name}
          />

          {/* Layer 4: Four Floating Domain Modules */}
          {UNIVERSE_PRODUCTS.map((product) => {
            const isSelected = selectedProduct === product.id;
            const isHovered = hoveredProduct === product.id;
            const isDimmed = selectedProduct !== null && !isSelected;

            return (
              <DomainNode
                key={product.id}
                product={product}
                isSelected={isSelected}
                isHovered={isHovered}
                isDimmed={isDimmed}
                onSelect={handleSelect}
                onHover={setHoveredProduct}
              />
            );
          })}
        </div>

        {/* Layer 5: Product Dossier (Desktop in-viewport slide-up drawer with solid opaque background) */}
        {!isMobileOrTablet && (
          <ProductDossier
            product={activeProductData}
            isOpen={selectedProduct !== null}
            onClose={handleCloseDossier}
            isMobileOrTablet={false}
          />
        )}
      </div>

      {/* ── Responsive Dossier for Mobile/Tablet (< 1024px) (Fixes Audit Defect 1: Zero Core Overlap) ── */}
      {isMobileOrTablet && (
        <div className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px]">
          <ProductDossier
            product={activeProductData}
            isOpen={selectedProduct !== null}
            onClose={handleCloseDossier}
            isMobileOrTablet={true}
          />
        </div>
      )}
    </div>
  );
};

export default HeroUniverse;

