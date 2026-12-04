"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  SlidersHorizontal, Search, ArrowDown, ChevronRight, Activity, 
  Layers, ChevronLeft, Sparkles, Filter, X
} from "lucide-react";
import { ProductItem } from "./ProductShowcaseStage";

export interface CategoryGroup {
  id: string;
  label: string;
}

interface ProductNavBarProps {
  products: ProductItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  categoryGroups: CategoryGroup[];
  filteredCount: number;
}

export const ProductNavBar: React.FC<ProductNavBarProps> = ({
  products,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categoryGroups,
  filteredCount,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(products[0]?.id || "caltims");
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observerCallback: IntersectionObserverCallback = (entries) => {
      const intersecting = entries.filter((e) => e.isIntersecting);
      if (intersecting.length > 0) {
        intersecting.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = intersecting[0].target.id.replace("stage-", "");
        if (topId) {
          setActiveSectionId(topId);
        }
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: "-20% 0px -45% 0px",
      threshold: [0.05, 0.2, 0.5, 0.8],
    });

    products.forEach((p) => {
      const el = document.getElementById(`stage-${p.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [products]);

  // Smooth scroll active tab into view inside the horizontal rail ONLY
  // Strictly scoped to horizontal rail; NEVER calls window.scrollIntoView or activeTab.scrollIntoView
  useEffect(() => {
    const activeTab = tabRefs.current[activeSectionId];
    const rail = railRef.current;
    if (activeTab && rail) {
      const tabLeft = activeTab.offsetLeft;
      const tabWidth = activeTab.offsetWidth;
      const railWidth = rail.offsetWidth;
      const scrollGoal = tabLeft - (railWidth / 2) + (tabWidth / 2);
      rail.scrollTo({
        left: scrollGoal,
        behavior: "smooth",
      });
    }
  }, [activeSectionId]);

  // Smooth scroll to stage with accurate navbar offset compensation on user click
  const scrollToStage = (productId: string) => {
    setActiveSectionId(productId);
    const target = document.getElementById(`stage-${productId}`);
    if (target) {
      const totalOffset = 136;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - totalOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const activeIndex = products.findIndex((p) => p.id === activeSectionId);
  const activeProduct = products[activeIndex] || products[0];

  return (
    <div
      id="product-navbar-container"
      className="sticky z-50 w-full bg-[#071B34]/95 backdrop-blur-md border-b border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
      style={{ top: "var(--main-navbar-height, 80px)" }}
    >
      <nav
        aria-label="Product Showcase Navigation"
        className="w-full"
      >
        <div className="max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-13 sm:h-14 gap-2 sm:gap-4">
            
            {/* Active Stage Indicator Eyebrow */}
            <div className="hidden xl:flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 shrink-0 font-mono text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
              <span className="text-[#38BDF8] font-bold">
                {String(activeIndex + 1).padStart(2, "0")} / {products.length}
              </span>
              <span className="text-white/40">|</span>
              <span className="text-white font-semibold truncate max-w-[120px]">
                {activeProduct?.name || "CALTIMS"}
              </span>
            </div>

            {/* Scrollable Product Jump Rail */}
            <div 
              ref={railRef}
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 custom-scrollbar scroll-smooth flex-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {products.map((p, idx) => {
                const isActive = p.id === activeSectionId;
                const pNum = String(idx + 1).padStart(2, "0");
                const isDarkTheme = p.theme === "dark" || (!p.theme && idx % 2 === 0);

                return (
                  <button
                    key={p.id}
                    ref={(el) => {
                      tabRefs.current[p.id] = el;
                    }}
                    onClick={() => scrollToStage(p.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`px-3 py-1.5 sm:py-2 rounded-xl text-xs font-mono font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                      isActive
                        ? "bg-gradient-to-r from-[#2563EB] to-[#00F0FF] text-white border-white/40 shadow-[0_0_18px_rgba(0,240,255,0.45)] scale-[1.02]"
                        : "bg-white/[0.04] hover:bg-white/[0.09] text-[#94A3B8] hover:text-white border-white/10 hover:border-white/20"
                    }`}
                  >
                    <span className={isActive ? "text-white font-bold" : "text-[#38BDF8] font-bold"}>
                      {pNum}
                    </span>
                    <span className="whitespace-nowrap font-sans font-medium text-[12px] sm:text-[13px]">
                      {p.name}
                    </span>
                    <span 
                      className={`w-1.5 h-1.5 rounded-full ${
                        isDarkTheme ? "bg-white/40" : "bg-sky-400"
                      } ${isActive ? "bg-white scale-125" : ""}`} 
                      title={isDarkTheme ? "Dark section" : "Light section"}
                    />
                  </button>
                );
              })}
            </div>

            {/* Quick Actions: Prev/Next Chevrons + Search Toggle + Matrix Link */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Prev / Next Chevrons */}
              <div className="hidden sm:flex items-center gap-1">
                <button
                  onClick={() => {
                    const prevIdx = Math.max(0, activeIndex - 1);
                    scrollToStage(products[prevIdx].id);
                  }}
                  disabled={activeIndex === 0}
                  className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-white transition-all cursor-pointer border border-white/10"
                  aria-label="Previous product stage"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => {
                    const nextIdx = Math.min(products.length - 1, activeIndex + 1);
                    scrollToStage(products[nextIdx].id);
                  }}
                  disabled={activeIndex === products.length - 1}
                  className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-white transition-all cursor-pointer border border-white/10"
                  aria-label="Next product stage"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Search Toggle Button */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all border cursor-pointer ${
                  isSearchOpen || searchQuery
                    ? "bg-[#2563EB] text-white border-white/30 shadow-md"
                    : "bg-white/[0.04] hover:bg-white/10 text-[#CBD5E1] border-white/10"
                }`}
                aria-label="Toggle search and filters"
              >
                <Search size={13} className={isSearchOpen || searchQuery ? "text-white" : "text-[#38BDF8]"} />
                <span className="hidden md:inline">Search</span>
                {searchQuery && (
                  <span className="w-3.5 h-3.5 rounded-full bg-white text-[#2563EB] text-[9px] flex items-center justify-center font-bold">
                    !
                  </span>
                )}
              </button>

              {/* Matrix Link */}
              <a
                href="#stage-matrix-footer"
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-mono text-xs font-semibold bg-white/[0.04] hover:bg-white/10 text-[#CBD5E1] hover:text-white border border-white/10 transition-all"
              >
                <Activity size={13} className="text-[#38BDF8]" />
                <span>Matrix</span>
                <ArrowDown size={11} className="text-white/60" />
              </a>
            </div>

          </div>
        </div>

        {/* Expandable Search & Category Filtering Bar (Drops down cleanly when toggled) */}
        {(isSearchOpen || searchQuery || activeCategory !== "all") && (
          <div className="border-t border-white/10 bg-[#0A2240] px-4 py-2.5 max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center gap-2.5">
            <div className="relative w-full sm:w-72">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by capability or engine..."
                className="w-full pl-8 pr-7 py-1 rounded-lg bg-white/[0.07] border border-white/15 text-xs text-white placeholder-[#94A3B8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 flex-1">
              {categoryGroups.map((group) => {
                const isSelected = activeCategory === group.id;
                return (
                  <button
                    key={group.id}
                    onClick={() => setActiveCategory(group.id)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#2563EB] text-white shadow-xs border border-white/20"
                        : "bg-white/[0.04] text-[#94A3B8] hover:text-white border border-white/10"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="text-white/60 hover:text-white text-xs font-mono shrink-0 ml-auto cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </nav>
    </div>
  );
};
