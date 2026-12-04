"use client";

import React, { useState, useEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { ProductsHero } from "@/components/products/ProductsHero";
import { ProcessAutomationAgents } from "@/components/sections/ProcessAutomationAgents";
import { LetsGetInTouch } from "@/components/sections/LetsGetInTouch";
import { ProductShowcaseStage, ProductItem } from "@/components/products/ProductShowcaseStage";
import staticProducts from "@/data/products.json";

const filterPublicProducts = (items: ProductItem[]): ProductItem[] =>
  items.filter((item) => !item.hidden && item.id !== "caltrack");

const PUBLIC_STATIC_PRODUCTS = filterPublicProducts(staticProducts as ProductItem[]);

export default function ProductsPage() {
  const [productsList, setProductsList] = useState<ProductItem[]>(PUBLIC_STATIC_PRODUCTS);

  // Sync initial product from URL search params (e.g. ?product=calbuy) and scroll to its stage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const paramId = params.get("product") || params.get("id");
      if (paramId && PUBLIC_STATIC_PRODUCTS.some((p) => p.id === paramId)) {
        setTimeout(() => {
          const target = document.getElementById(`stage-${paramId}`);
          if (target) {
            const totalOffset = 136;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = target.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            window.scrollTo({
              top: elementPosition - totalOffset,
              behavior: "smooth",
            });
          }
        }, 500);
      }
    }
  }, []);

  // Fetch latest products from dynamic API if available, preserving 11 verified public products
  useEffect(() => {
    fetch("/api/admin/products")
      .then((res) => {
        if (res.ok) return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data)) {
          const publicItems = filterPublicProducts(data as ProductItem[]);
          if (publicItems.length >= 11) {
            setProductsList(publicItems);
          }
        }
      })
      .catch((err) => console.error("Error refreshing products list:", err));
  }, []);

  return (
    <main id="main-content" className="relative overflow-x-clip bg-white">
        {/* ── 1. PRODUCTS HERO SECTION (Intelligent Software Ecosystem) ── */}
        <ProductsHero />

        {/* ── 2. IMMERSIVE 11-STAGE CINEMATIC PRODUCT SHOWCASE ──
            Repeating Sequence: 2 WHITE Rectangular stages followed by 1 DARK BUTTERFLY stage.
            - 01 (CAL STEEL):            WHITE (rectangular standalone)
            - 02 (CAL RIMS):             WHITE (pinned rectangular)
            - 03 (CAL TIMS):             DARK  (symmetrical butterfly top & bottom, overlapping scroll)
            - 04 (CAL EMS):              WHITE (rectangular)
            - 05 (CAL BUY):              WHITE (pinned rectangular)
            - 06 (Warehouse Management): DARK  (symmetrical butterfly top & bottom, overlapping scroll)
            - 07 (Asset Management):     WHITE (rectangular)
            - 08 (CAL MISC):             WHITE (pinned rectangular)
            - 09 (CAL CART):             DARK  (symmetrical butterfly top & bottom, overlapping scroll)
            - 10 (Project Management):   WHITE (rectangular)
            - 11 (AI Beauty Consultant): WHITE (rectangular)
        */}
        <div id="cinematic-showcase" className="relative w-full">
          {/* ── STAGE 01: CAL STEEL (White, Rectangular Standalone — Below Navbar) ── */}
          {productsList[0] && (
            <div
              id={`stage-wrapper-${productsList[0].id}`}
              style={{ position: "relative", zIndex: 30 }}
            >
              <ProductShowcaseStage
                product={productsList[0]}
                index={0}
                totalProducts={productsList.length}
                stageRole="standalone"
                hasSculptedTop={false}
                hasSculptedBottom={false}
                themeOverride="light"
              />
            </div>
          )}

          {/* ── PAIR 1: Stage 02 (CAL RIMS, Pinned White) -> Stage 03 (CAL TIMS, Rising Dark Butterfly) ── */}
          {productsList[1] && productsList[2] && (
            <div
              id="pair-calrims-calbuy"
              className="stage-pair-container product-pair-container"
              style={{ position: "relative", zIndex: 28 }}
            >
              <div className="stage-pinned-track product-pinned-track">
                <ProductShowcaseStage
                  product={productsList[1]}
                  index={1}
                  totalProducts={productsList.length}
                  stageRole="pinned-white"
                  hasSculptedTop={false}
                  hasSculptedBottom={false}
                  themeOverride="light"
                />
              </div>
              <ProductShowcaseStage
                product={productsList[2]}
                index={2}
                totalProducts={productsList.length}
                stageRole="rising-dark"
                hasSculptedTop={true}
                hasSculptedBottom={true}
                themeOverride="dark"
              />
            </div>
          )}

          {/* ── STAGE 04: CAL EMS (White, Rectangular — Tucks under Stage 03 Bottom Butterfly) ── */}
          {productsList[3] && (
            <div
              id={`stage-wrapper-${productsList[3].id}`}
              style={{ position: "relative", zIndex: 25, marginTop: "-34px" }}
            >
              <ProductShowcaseStage
                product={productsList[3]}
                index={3}
                totalProducts={productsList.length}
                stageRole="white-normal"
                hasSculptedTop={false}
                hasSculptedBottom={false}
                themeOverride="light"
              />
            </div>
          )}

          {/* ── PAIR 2: Stage 05 (CAL BUY, Pinned White) -> Stage 06 (Warehouse Management, Rising Dark Butterfly) ── */}
          {productsList[4] && productsList[5] && (
            <div
              id="pair-aibeauty-projmgmt"
              className="stage-pair-container product-pair-container"
              style={{ position: "relative", zIndex: 22 }}
            >
              <div className="stage-pinned-track product-pinned-track">
                <ProductShowcaseStage
                  product={productsList[4]}
                  index={4}
                  totalProducts={productsList.length}
                  stageRole="pinned-white"
                  hasSculptedTop={false}
                  hasSculptedBottom={false}
                  themeOverride="light"
                />
              </div>
              <ProductShowcaseStage
                product={productsList[5]}
                index={5}
                totalProducts={productsList.length}
                stageRole="rising-dark"
                hasSculptedTop={true}
                hasSculptedBottom={true}
                themeOverride="dark"
              />
            </div>
          )}

          {/* ── STAGE 07: Asset Management (White, Rectangular — Tucks under Stage 06 Bottom Butterfly) ── */}
          {productsList[6] && (
            <div
              id={`stage-wrapper-${productsList[6].id}`}
              style={{ position: "relative", zIndex: 19, marginTop: "-34px" }}
            >
              <ProductShowcaseStage
                product={productsList[6]}
                index={6}
                totalProducts={productsList.length}
                stageRole="white-normal"
                hasSculptedTop={false}
                hasSculptedBottom={false}
                themeOverride="light"
              />
            </div>
          )}

          {/* ── PAIR 3: Stage 08 (CAL MISC, Pinned White) -> Stage 09 (CAL CART, Rising Dark Butterfly) ── */}
          {productsList[7] && productsList[8] && (
            <div
              id="pair-warehouse-assetmgmt"
              className="stage-pair-container product-pair-container"
              style={{ position: "relative", zIndex: 16 }}
            >
              <div className="stage-pinned-track product-pinned-track">
                <ProductShowcaseStage
                  product={productsList[7]}
                  index={7}
                  totalProducts={productsList.length}
                  stageRole="pinned-white"
                  hasSculptedTop={false}
                  hasSculptedBottom={false}
                  themeOverride="light"
                />
              </div>
              <ProductShowcaseStage
                product={productsList[8]}
                index={8}
                totalProducts={productsList.length}
                stageRole="rising-dark"
                hasSculptedTop={true}
                hasSculptedBottom={true}
                themeOverride="dark"
              />
            </div>
          )}

          {/* ── STAGE 10: Project Management (White, Rectangular — Tucks under Stage 09 Bottom Butterfly) ── */}
          {productsList[9] && (
            <div
              id={`stage-wrapper-${productsList[9].id}`}
              style={{ position: "relative", zIndex: 13, marginTop: "-34px" }}
            >
              <ProductShowcaseStage
                product={productsList[9]}
                index={9}
                totalProducts={productsList.length}
                stageRole="white-normal"
                hasSculptedTop={false}
                hasSculptedBottom={false}
                themeOverride="light"
              />
            </div>
          )}

          {/* ── STAGE 11: AI Beauty Consultant (White, Rectangular Standalone) ── */}
          {productsList[10] && (
            <div
              id={`stage-wrapper-${productsList[10].id}`}
              style={{ position: "relative", zIndex: 10, marginTop: "0" }}
            >
              <ProductShowcaseStage
                product={productsList[10]}
                index={10}
                totalProducts={productsList.length}
                stageRole="white-normal"
                hasSculptedTop={false}
                hasSculptedBottom={false}
                themeOverride="light"
              />
            </div>
          )}

          {/* ── SAFETY FALLBACK: Any dynamic products beyond index 10 ── */}
          {productsList.length > 11 &&
            productsList.slice(11).map((extraProduct, extraIdx) => {
              const actualIdx = 11 + extraIdx;
              const isDarkExtra = (actualIdx + 1) % 3 === 0;
              return (
                <div
                  key={extraProduct.id}
                  id={`stage-wrapper-${extraProduct.id}`}
                  style={{
                    position: "relative",
                    zIndex: Math.max(6, 10 - extraIdx),
                    marginTop: isDarkExtra ? "-34px" : "0",
                  }}
                >
                  <ProductShowcaseStage
                    product={extraProduct}
                    index={actualIdx}
                    totalProducts={productsList.length}
                    stageRole={isDarkExtra ? "dark-normal" : "white-normal"}
                    hasSculptedTop={isDarkExtra}
                    hasSculptedBottom={isDarkExtra}
                    themeOverride={isDarkExtra ? "dark" : "light"}
                  />
                </div>
              );
            })}
        </div>

        {/* ── 3. AI AUTOMATION WORKSPACE (Hero & Interactive Simulators) ── */}
        <section id="ai-automation-workspace" className="relative bg-white z-10">
          <ProcessAutomationAgents />
        </section>

        {/* ── 4. OVERLAPPING FOOTER REVEAL (Exact Master Homepage & Services Pattern) ── */}
        <div id="products-footer-container" className="stage-footer-container relative" style={{ zIndex: 4, background: "linear-gradient(105deg, #CFD9EE 0%, #DED9EB 52%, #F0D9D0 100%)" }}>
          <div className="stage-footer-pinned-track">
            <LetsGetInTouch className="stage-pinned-white" />
          </div>
          {/* ── SHARED MASTER GLOBAL FOOTER (Rising Stage with Sculpted Cloud Boundary) ── */}
          <Footer className="stage-footer-rising" />
        </div>

      </main>
  );
}
