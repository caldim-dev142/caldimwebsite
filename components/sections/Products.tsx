"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeUp, CALDIM_EASE } from "../animations/Animations";
import { getIconComponent } from "@/utils/iconHelper";
import staticProducts from "@/data/products.json";

interface Product {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  contents: string;
  iconName: string;
  capabilities?: string[];
  metrics?: string[];
  hidden?: boolean;
}

const productsList: Product[] = (staticProducts as unknown as Product[]).filter(
  (product) => !product.hidden && product.id !== "caltrack"
);

export const ProductsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeProduct = productsList[activeIndex] || productsList[0];

  if (!activeProduct) return null;

  const ActiveIcon = getIconComponent(activeProduct.iconName);
  const activeNumber = String(activeIndex + 1).padStart(2, "0");

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (index + 1) % productsList.length;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (index - 1 + productsList.length) % productsList.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = productsList.length - 1;
    }

    if (nextIndex !== null) {
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      className="bg-[var(--caldim-canvas,#F7F9FC)] border-b border-[var(--caldim-border,#E2E8F0)] py-16 sm:py-20 lg:py-24"
      id="products"
      aria-labelledby="products-heading"
    >
      <div className="container-caldim">
        {/* Editorial Section Header */}
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 lg:pb-10 border-b border-[var(--caldim-border,#E2E8F0)]">
            <div className="lg:col-span-7">
              <span className="badge-caldim mb-4">
                Enterprise Product Suite
              </span>
              <h2
                id="products-heading"
                className="type-heading text-[var(--caldim-navy-deep,#071B34)] max-w-[22ch]"
              >
                Software Built for Industrial Scale
              </h2>
              <div
                aria-hidden="true"
                className="h-[2px] w-14 bg-[var(--caldim-blue,#2563EB)] mt-5"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="type-body text-[var(--caldim-text-body,#334155)]">
                A specialized suite of enterprise-grade applications covering HR,
                procurement, logistics, and resource management. Hover to explore
                capabilities.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Tier 1: Ten-Product Platform Index (5x2 Desktop/Tablet, 2x5 Mobile) */}
        <div
          role="tablist"
          aria-label="Enterprise Product Suite Platforms"
          className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3 pt-8 lg:pt-10"
        >
          {productsList.map((product, index) => {
            const isSelected = index === activeIndex;
            const ItemIcon = getIconComponent(product.iconName);
            const itemCode = String(index + 1).padStart(2, "0");

            return (
              <button
                key={product.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`product-tab-${product.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls="product-dossier-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setActiveIndex(index);
                  }
                }}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative text-left rounded-lg border p-3.5 sm:p-4 flex flex-col justify-between transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caldim-blue,#2563EB)] focus-visible:ring-offset-1 ${
                  isSelected
                    ? "bg-[var(--caldim-white,#FFFFFF)] border-[var(--caldim-blue,#2563EB)]/40 shadow-sm"
                    : "bg-[var(--caldim-white,#FFFFFF)]/75 border-[var(--caldim-border,#E2E8F0)] hover:bg-[var(--caldim-white,#FFFFFF)] hover:border-[var(--caldim-border-strong,#CBD5E1)]"
                }`}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[var(--caldim-blue,#2563EB)] rounded-t-lg"
                  />
                )}

                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isSelected
                        ? "text-[var(--caldim-blue,#2563EB)]"
                        : "text-[var(--caldim-text-muted,#64748B)]"
                    }`}
                  >
                    {itemCode}
                  </span>

                  <div
                    className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? "bg-[var(--caldim-blue-soft,#DBEAFE)]/60 border-[var(--caldim-blue,#2563EB)]/20 text-[var(--caldim-blue,#2563EB)]"
                        : "bg-[var(--caldim-surface-secondary,#EEF3F9)] border-[var(--caldim-border,#E2E8F0)] text-[var(--caldim-text-muted,#64748B)]"
                    }`}
                  >
                    <ItemIcon size={14} aria-hidden="true" />
                  </div>
                </div>

                <div>
                  <span
                    className={`block font-display text-[13px] sm:text-sm leading-snug ${
                      isSelected
                        ? "font-bold text-[var(--caldim-navy-deep,#071B34)]"
                        : "font-semibold text-[var(--caldim-ink-primary,#102A43)]"
                    }`}
                  >
                    {product.name}
                  </span>
                  <span className="block font-sans text-[11px] sm:text-xs text-[var(--caldim-text-muted-alt,#475569)] leading-snug mt-0.5">
                    {product.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier 2: Asymmetric 7 / 5 Split Product Dossier */}
        <div
          id="product-dossier-panel"
          role="tabpanel"
          aria-labelledby={`product-tab-${activeProduct.id}`}
          className="surface-caldim-panel bg-[var(--caldim-white,#FFFFFF)] mt-5 sm:mt-6"
        >
          <motion.div
            key={activeProduct.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.14, ease: CALDIM_EASE }
            }
            className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--caldim-border,#E2E8F0)]"
          >
            {/* Left 7 Columns: Editorial Specification & Full Overview */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-4 pb-5 border-b border-[var(--caldim-border,#E2E8F0)]">
                  <div className="w-12 h-12 rounded-lg bg-[var(--caldim-surface-secondary,#EEF3F9)] border border-[var(--caldim-border,#E2E8F0)] flex items-center justify-center shrink-0">
                    <ActiveIcon
                      size={22}
                      aria-hidden="true"
                      className="text-[var(--caldim-blue,#2563EB)]"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--caldim-blue,#2563EB)] mb-1.5">
                      {activeNumber} // {activeProduct.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[var(--caldim-navy-deep,#071B34)] leading-tight">
                      {activeProduct.name}
                    </h3>
                    {activeProduct.tagline && (
                      <p className="font-sans text-sm sm:text-[15px] font-semibold text-[var(--caldim-ink-primary,#102A43)] mt-1.5 leading-snug">
                        {activeProduct.tagline}
                      </p>
                    )}
                  </div>
                </div>

                <p className="type-body text-[var(--caldim-text-body,#334155)] mt-5">
                  {activeProduct.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[var(--caldim-border,#E2E8F0)]">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--caldim-accent-cyan,#06B6D4)]"
                    />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--caldim-text-muted-alt,#475569)]">
                      Overview
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[var(--caldim-text-body,#334155)] leading-relaxed">
                    {activeProduct.contents}
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--caldim-border,#E2E8F0)] flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs font-medium text-[var(--caldim-text-muted-alt,#475569)] tabular-nums">
                  Module {activeNumber} /{" "}
                  {String(productsList.length).padStart(2, "0")} ·{" "}
                  {activeProduct.category}
                </span>

                <Link
                  href={`/products/${activeProduct.id}`}
                  className="btn-caldim-primary w-full sm:w-auto"
                >
                  <span>Explore {activeProduct.name}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 5 Columns: Verified Capabilities & Platform Metrics */}
            <div className="lg:col-span-5 bg-[var(--caldim-surface-secondary,#EEF3F9)]/45 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
              {activeProduct.capabilities &&
                activeProduct.capabilities.length > 0 && (
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--caldim-text-muted-alt,#475569)] mb-4">
                      Core Capabilities
                    </h4>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                      {activeProduct.capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="flex items-start gap-2.5 rounded-md bg-[var(--caldim-white,#FFFFFF)] border border-[var(--caldim-border,#E2E8F0)] px-3.5 py-2.5"
                        >
                          <CheckCircle2
                            size={15}
                            aria-hidden="true"
                            className="text-[var(--caldim-blue,#2563EB)] shrink-0 mt-0.5"
                          />
                          <span className="font-sans text-[13px] font-medium text-[var(--caldim-ink-primary,#102A43)] leading-snug">
                            {capability}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {activeProduct.metrics && activeProduct.metrics.length > 0 && (
                <div className="pt-5 border-t border-[var(--caldim-border,#E2E8F0)]">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--caldim-text-muted-alt,#475569)] mb-3.5">
                    Platform Metrics
                  </h4>

                  <ul className="space-y-2.5">
                    {activeProduct.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-start gap-2.5 text-[13px] font-sans font-medium text-[var(--caldim-ink-primary,#102A43)] leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[var(--caldim-accent-cyan,#06B6D4)] shrink-0 mt-1.5"
                        />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
