"use client";

import React from "react";
import { Box, Search, SlidersHorizontal, Activity, Layers, ArrowDown } from "lucide-react";
import { ProductItem } from "./ProductShowcaseStage";

export interface CategoryGroup {
  id: string;
  label: string;
}

interface ProductsHeroIntroProps {
  products: ProductItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  categoryGroups: CategoryGroup[];
  filteredCount: number;
}

export const ProductsHeroIntro: React.FC<ProductsHeroIntroProps> = ({
  products,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categoryGroups,
  filteredCount,
}) => {
  const scrollToStage = (productId: string) => {
    const el = document.getElementById(`stage-${productId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-[#071B34] text-white pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden border-b border-white/10">
      {/* Ambient Lighting Orbs */}
      <div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[540px] h-[540px] bg-[#2563EB]/[0.10] rounded-full blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/2 right-1/4 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-[#00F0FF]/[0.06] rounded-full blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Technical Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold uppercase tracking-[0.14em] mb-5 shadow-xs bg-[#2563EB]/15 border border-[#2563EB]/30 text-[#93C5FD]">
          <Box className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>Enterprise Product Suite • 11 Applied Engines</span>
        </div>

        {/* Main Display Heading */}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.10] mb-5 max-w-4xl mx-auto">
          Purpose-Built <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#818CF8] bg-clip-text text-transparent">Enterprise Software Engines</span>
        </h1>

        {/* Body Description */}
        <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-3xl mx-auto leading-relaxed font-normal mb-8">
          Inspect our complete software division across {products.length} specialized enterprise platforms — engineered with strict type safety, real-time machine telemetry, and autonomous process orchestration.
        </p>

        {/* ─────────────────────────────────────────────────────────────
            COMMAND & FILTER BAR: Category Pills & Interactive Search
           ───────────────────────────────────────────────────────────── */}
        <div className="max-w-3xl mx-auto bg-white/[0.04] border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-2xl mb-8">
          
          {/* Top Row: Search Input */}
          <div className="relative w-full mb-4">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search engines, verified capabilities, or operational modules..."
              className="w-full pl-10 pr-16 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs sm:text-sm text-white placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#94A3B8] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Bottom Row: Category Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {categoryGroups.map((group) => {
              const isActive = activeCategory === group.id;
              return (
                <button
                  key={group.id}
                  onClick={() => setActiveCategory(group.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#2563EB] to-[#6366F1] text-white shadow-md border border-white/20"
                      : "bg-white/[0.05] border border-white/10 text-[#CBD5E1] hover:text-white hover:bg-white/[0.09]"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

        </div>

        {/* Quick Engine Jump Rail */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] flex items-center gap-2">
            <SlidersHorizontal size={12} className="text-[#38BDF8]" />
            <span>Direct Cinematic Jump Rail ({filteredCount} available):</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-4xl mx-auto">
            {products.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => scrollToStage(p.id)}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-[#38BDF8] text-white/90 hover:text-white font-mono text-[11px] transition-all cursor-pointer flex items-center gap-1"
              >
                <span className="text-[#38BDF8] font-bold">0{idx + 1}</span>
                <span>{p.name}</span>
                <ArrowDown size={10} className="text-white/50" />
              </button>
            ))}
          </div>

          {/* Secondary jump links to matrix & workspace */}
          <div className="flex items-center gap-4 mt-2 text-xs font-mono text-[#94A3B8]">
            <a href="#process-automation-agents" className="hover:text-[#38BDF8] transition-colors flex items-center gap-1">
              <span>AI Automation Workspace</span>
              <span>↓</span>
            </a>
            <span>•</span>
            <a href="#specification-matrix" className="hover:text-[#38BDF8] transition-colors flex items-center gap-1">
              <span>Specification Register</span>
              <span>↓</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
