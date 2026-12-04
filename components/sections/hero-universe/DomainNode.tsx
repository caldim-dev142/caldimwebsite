"use client";

import React from "react";
import { Radio, Layers, Clock, ShoppingCart } from "lucide-react";
import { UniverseProduct } from "./types";

interface DomainNodeProps {
  product: UniverseProduct;
  isSelected: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export const DomainNode: React.FC<DomainNodeProps> = ({
  product,
  isSelected,
  isHovered,
  isDimmed,
  onSelect,
  onHover,
}) => {
  const getIcon = () => {
    switch (product.iconName) {
      case "radio":
        return <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
      case "layers":
        return <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
      case "clock":
        return <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
      case "shopping-cart":
        return <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(product.id);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      id={`node-${product.id}`}
      aria-label={`${product.name}: ${product.role}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(product.id)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => onHover(product.id)}
      onMouseLeave={() => onHover(null)}
      className={`absolute z-25 flex items-center gap-2 sm:gap-2.5 rounded-xl sm:rounded-2xl transition-all duration-250 cursor-pointer outline-none select-none ${
        product.positionClass
      } ${
        /* Touch target compliance: min-h-[44px] on all viewports */
        "min-h-[44px] min-w-[125px] sm:min-w-[145px] lg:min-w-[172px] p-2 sm:p-2.5 lg:p-3"
      } ${
        isSelected
          ? "bg-white border-2 border-[#2563EB] shadow-[0_12px_32px_rgba(37,99,235,0.22)] scale-[1.03] z-30"
          : isHovered
          ? "bg-white/95 border border-[#2563EB] shadow-[0_10px_28px_rgba(37,99,235,0.14)] scale-[1.02] z-30"
          : isDimmed
          ? "bg-white/80 border border-[#CBD5E1] opacity-40 scale-[0.98]"
          : "bg-white/90 backdrop-blur-md border border-[#CBD5E1] shadow-[0_4px_16px_rgba(16,42,67,0.06)] hover:border-[#2563EB]"
      } focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2`}
      style={{
        transform: isSelected
          ? "translateZ(20px)"
          : isHovered
          ? "translateZ(16px)"
          : "translateZ(8px)",
      }}
    >
      {/* Icon Pill */}
      <div
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
          isSelected || isHovered
            ? "bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-sm"
            : "bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB]"
        }`}
        aria-hidden="true"
      >
        {getIcon()}
      </div>

      {/* Module Meta */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1.5">
          <span className="font-display font-extrabold text-[11px] sm:text-[12px] lg:text-[13px] text-[#102A43] tracking-tight leading-tight truncate">
            {product.name}
          </span>
          <span className="font-mono text-[7px] sm:text-[8px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-1 py-0.5 rounded leading-none shrink-0">
            {product.tag}
          </span>
        </div>
        <span className="text-[8px] sm:text-[9px] text-[#64748B] font-medium block truncate mt-0.5">
          {product.role}
        </span>
      </div>
    </div>
  );
};

