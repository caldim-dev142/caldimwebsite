import type { Metadata } from "next";
import { createElement } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import {
  FadeUp,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";
import { CaldimVideoPlayer } from "@/components/products/CaldimVideoPlayer";
import { Mail, LayoutGrid } from "lucide-react";
import fs from "fs";
import path from "path";
import { getIconComponent } from "@/utils/iconHelper";

interface FeatureItem {
  title: string;
  desc: string;
}

interface ProductInfo {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  contents?: string;
  iconName: string;
  color: string;
  unsplashUrl?: string;
  videoUrl?: string;
  capabilities?: string[];
  features?: FeatureItem[];
  whyChoose?: FeatureItem[];
}

function ProductOverviewIcon({ iconName, color }: { iconName: string; color: string }) {
  return createElement(getIconComponent(iconName), { size: 24, style: { color } });
}

function getProductData(productId: string): ProductInfo | null {
  try {
    const filePath = path.join(process.cwd(), "data", "products.json");
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf8");
    const list = JSON.parse(raw) as ProductInfo[];
    return list.find((p) => p.id === productId) || null;
  } catch (error) {
    console.error("Error reading dynamic product info:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product_id: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const product = getProductData(resolvedParams.product_id);
  if (!product) return {};

  return {
    title: `${product.name} | CALDIM Software Division`,
    description: product.description,
    alternates: { canonical: `/products/${product.id}` },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ product_id: string }>;
}) {
  const resolvedParams = await params;
  const product = getProductData(resolvedParams.product_id);

  if (!product) {
    notFound();
  }

  const capabilities = product.capabilities ?? [];
  const features = product.features ?? [];
  const whyChoose = product.whyChoose ?? [];

  return (
    <main id="main-content">
      {/* Page Hero */}
      <section className="py-24 md:py-28 relative overflow-hidden bg-[#EDF4FF] border-b border-[#D9E2EE]">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37, 99, 235, 0.14), transparent)",
          }}
        />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none" />
        <div className="container-wide text-left max-w-4xl">
          <SectionEyebrow
            trigger="mount"
            className="badge mb-6 inline-flex font-mono text-xs font-bold tracking-[0.16em] uppercase bg-white/80 border border-[#D9E2EE] text-[#2563EB]"
          >
            {product.category}
          </SectionEyebrow>
          <MaskedHeading
            as="h1"
            trigger="mount"
            className="font-display font-extrabold text-[#27313A] text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] tracking-[-0.03em] leading-[1.07] mb-6"
          >
            {product.name}
          </MaskedHeading>
          <StaggerText
            trigger="mount"
            delay={0.12}
            className="text-[#56616D] font-sans text-lg md:text-xl font-normal leading-relaxed"
          >
            {product.tagline}
          </StaggerText>
          <FadeUp delay={0.16}>
            {product.videoUrl ? (
              <div className="mt-10">
                <CaldimVideoPlayer
                  productId={product.id}
                  productName={product.name}
                  category={product.category}
                  videoUrl={product.videoUrl}
                  posterSrc={product.unsplashUrl || "/images/our%20work/UI/product_screen.png"}
                  posterAlt={`${product.name} demonstration video`}
                  priorityPoster={true}
                  autoPlayWhenVisible={true}
                  aspectClassName="aspect-video"
                />
              </div>
            ) : (
              product.unsplashUrl && (
                <div className="mt-10 rounded-2xl overflow-hidden border border-[#D9E2EE] shadow-md relative aspect-video bg-white">
                  <Image
                    src={product.unsplashUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="object-cover object-center"
                    priority
                  />
                </div>
              )
            )}
          </FadeUp>
        </div>
      </section>

      {/* System Overview Section */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Description & Actions */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#EDF4FF] border border-[#D9E2EE]">
                  <ProductOverviewIcon iconName={product.iconName} color="#2563EB" />
                </div>
                <MaskedHeading
                  as="h2"
                  className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08]"
                >
                  System Overview
                </MaskedHeading>
              </div>

              <StaggerText className="text-[#56616D] font-sans text-base leading-relaxed mb-8 font-normal">
                {product.description}
              </StaggerText>

              <FadeUp delay={0.2}>
                <div className="flex flex-wrap gap-4">
                  <Button href="/contact" variant="primary" size="sm" icon="arrow">
                    Request Preview Access
                  </Button>
                  <Button href="/products" variant="secondary" size="sm">
                    <LayoutGrid size={14} className="mr-1.5" />
                    All Products
                  </Button>
                </div>
              </FadeUp>
            </div>

            {/* Right Column: Key Capabilities List */}
            {capabilities.length > 0 && (
              <div className="lg:col-span-5">
                <FadeUp delay={0.1}>
                  <div className="card bg-white/80 backdrop-blur-xl border border-[#D9E2EE] p-8 shadow-xs rounded-[2rem]">
                    <h3 className="font-mono text-xs font-bold text-[#56616D] mb-6 uppercase tracking-[0.14em]">
                      Planned Capabilities
                    </h3>
                    <ul className="flex flex-col gap-4">
                      {capabilities.map((capability, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3.5 text-sm text-[#56616D] font-normal"
                        >
                          <div className="w-6 h-6 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-[#2563EB] flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5 shadow-sm">
                            {idx + 1}
                          </div>
                          <span className="leading-relaxed">{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Key System Features Section */}
      {features.length > 0 && (
        <section className="py-24 bg-[#EDF4FF] relative border-t border-[#D9E2EE]">
          <div className="container-wide">
            <div className="mb-12">
              <MaskedHeading
                as="h2"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-3"
              >
                Key System Features
              </MaskedHeading>
              <StaggerText className="font-sans text-base text-[#56616D] font-normal max-w-2xl leading-relaxed">
                Deep-dive into the automated mechanics and capabilities built directly into the core engine.
              </StaggerText>
            </div>
            <div className="grid-auto-fit-md">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-[2rem] bg-white border border-[#D9E2EE] shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] transition-all duration-400 group"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#EDF4FF] border border-[#D9E2EE] text-[#2563EB] flex items-center justify-center mb-5 sm:mb-6 font-bold text-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    {idx + 1}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#27313A] mb-2.5 tracking-tight group-hover:text-[#27313A] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed font-normal">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Section */}
      {whyChoose.length > 0 && (
        <section className="py-16 sm:py-24 bg-white relative">
          <div className="container-wide">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4">
                <SectionEyebrow className="badge mb-4 sm:mb-6 border-[#D9E2EE] bg-[#EDF4FF] text-[#2563EB] font-mono font-bold uppercase tracking-[0.16em] text-[10px]">
                  Business Impact
                </SectionEyebrow>
                <MaskedHeading
                  as="h2"
                  className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-4 sm:mb-6"
                >
                  Why {product.name}?
                </MaskedHeading>
                <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] font-normal leading-relaxed">
                  {product.tagline}
                </StaggerText>
              </div>
              <div className="lg:col-span-8 grid-auto-fit-sm">
                {whyChoose.map((why, idx) => (
                  <div
                    key={idx}
                    className="p-6 sm:p-8 rounded-[2rem] bg-[#EDF4FF] border border-[#D9E2EE] hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-400 flex flex-col justify-between group"
                  >
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#27313A] mb-2.5 tracking-tight">
                        {why.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#56616D] leading-relaxed font-normal">
                        {why.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Reusable CTA Section (Pinned Stage) -> Rising Footer (Overlapping Cloud Boundary) ── */}
      <div
        id="product-detail-footer-container"
        className="stage-footer-container relative"
        style={{ zIndex: 50, backgroundColor: "#FFFFFF" }}
      >
        <div className="stage-footer-pinned-track">
          <section className="stage-pinned-white min-h-screen lg:min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 bg-[#EDF4FF] border-t border-[#D9E2EE] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(255,255,255,1)_0%,_transparent_100%)] pointer-events-none" />
            <div className="container-narrow text-center relative z-10">
              <FadeUp>
                <div className="w-16 h-16 rounded-full bg-white shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#D9E2EE] flex items-center justify-center mx-auto mb-6 text-[#27313A] animate-bounce">
                  <Mail size={20} />
                </div>
              </FadeUp>
              <MaskedHeading
                as="h2"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.1] mb-4"
              >
                Want to customize {product.name} for your organization?
              </MaskedHeading>
              <StaggerText className="font-sans text-base text-[#56616D] font-normal leading-relaxed max-w-md mx-auto mb-8">
                Our custom software division can prioritize the integration and rollout of this module based on your business requirements.
              </StaggerText>
              <FadeUp delay={0.2}>
                <Button href="/contact" variant="primary" size="md" icon="arrow">
                  Get in Touch with our Engineers
                </Button>
              </FadeUp>
            </div>
          </section>
        </div>
        {/* ── Rising Master Footer with Sculpted Cloud Boundary ── */}
        <Footer className="stage-footer-rising" />
      </div>
    </main>
  );
}
