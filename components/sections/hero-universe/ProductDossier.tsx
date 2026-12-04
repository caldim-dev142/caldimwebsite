"use client";

import React, { useEffect, useCallback } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";
import { UniverseProduct } from "./types";

interface ProductDossierProps {
  product: UniverseProduct | null;
  isOpen: boolean;
  onClose: () => void;
  isMobileOrTablet?: boolean;
}

export const ProductDossier: React.FC<ProductDossierProps> = ({
  product,
  isOpen,
  onClose,
  isMobileOrTablet = false,
}) => {
  // Global Escape key dismissal listener
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!product) return null;

  // On Mobile / Tablet (< 1024px), render as docked panel below the universe to eliminate core occlusion
  if (isMobileOrTablet) {
    if (!isOpen) return null;
    return (
      <div
        id="dossierPanel"
        role="dialog"
        aria-label={`${product.name} Technical Dossier`}
        className="w-full mt-3 bg-white rounded-2xl border-2 border-[#2563EB] p-4 shadow-[0_12px_32px_rgba(16,42,67,0.12)] transition-all duration-300 animate-in fade-in slide-in-from-top-2"
      >
        <div className="flex items-center justify-between mb-2">
          <span
            id="dossierBadge"
            className="font-mono text-[9px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 rounded-full uppercase tracking-wider"
          >
            {product.badge}
          </span>
          {/* Accessible 44x44px touch target close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="w-11 h-11 -mr-2 -my-2 flex items-center justify-center text-[#64748B] hover:text-[#102A43] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h4 id="dossierTitle" className="font-display font-extrabold text-sm text-[#102A43] tracking-tight mb-1">
          {product.name} • {product.tag}
        </h4>

        <p id="dossierDesc" className="text-xs text-[#334155] leading-relaxed mb-3">
          {product.description}
        </p>

        <Link
          id="dossierCta"
          href={product.route}
          className="inline-flex items-center justify-center gap-1.5 px-4 h-[40px] rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6366F1] text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all active:scale-[0.99] w-full sm:w-auto"
        >
          <span id="dossierCtaText">Explore {product.name} Architecture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  // On Desktop (>= 1024px), render as internal elevated drawer with solid opaque background (no text bleed)
  return (
    <div
      id="dossierPanel"
      role="dialog"
      aria-label={`${product.name} Technical Dossier`}
      className={`absolute bottom-3 left-3 right-3 z-50 bg-white rounded-2xl border-2 border-[#2563EB] p-4 shadow-[0_16px_40px_rgba(16,42,67,0.18)] transition-all duration-300 ${
        isOpen
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
      style={{
        transform: isOpen ? "translateZ(40px)" : "translateZ(0px)",
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          id="dossierBadge"
          className="font-mono text-[9.5px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 rounded-full uppercase tracking-wider"
        >
          {product.badge}
        </span>
        {/* Accessible 44x44px touch target close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dossier"
          className="w-11 h-11 -mr-2 -my-2 flex items-center justify-center text-[#64748B] hover:text-[#102A43] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <h4 id="dossierTitle" className="font-display font-extrabold text-[14px] text-[#102A43] tracking-tight mb-1">
        {product.name} • {product.tag}
      </h4>

      <p id="dossierDesc" className="text-[12px] text-[#334155] leading-relaxed mb-3.5">
        {product.description}
      </p>

      <Link
        id="dossierCta"
        href={product.route}
        className="inline-flex items-center gap-1.5 px-4 h-[38px] rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6366F1] text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0"
      >
        <span id="dossierCtaText">Explore {product.name} Architecture</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
};

