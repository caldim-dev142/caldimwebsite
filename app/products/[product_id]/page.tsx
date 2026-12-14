import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeUp } from "@/components/animations/Animations";
import { Mail, LayoutGrid, ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { readProductsCatalog } from "@/lib/products";
import { DynamicIcon } from "@/utils/iconHelper";

interface FeatureItem {
  title: string;
  desc: string;
}

interface AudienceItem {
  role: string;
  desc: string;
}

interface PricingTier {
  tier: string;
  price: string;
  cadence: string;
  capacity: string;
  audience: string;
  popular?: boolean;
  features: string[];
  cta: string;
}

interface FaqItem {
  q: string;
  a: string;
}

interface ProductInfo {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  iconName: string;
  color: string;
  capabilities: string[];
  features?: FeatureItem[];
  whyChoose?: FeatureItem[];
  workflow?: {
    headline: string;
    description: string;
    phases: {
      name: string;
      stages: {
        number: number;
        name: string;
        action: string;
        details: string;
      }[];
    }[];
  };
  audience?: AudienceItem[];
  pricing?: PricingTier[];
  faq?: FaqItem[];
}

function getProductData(productId: string): ProductInfo | null {
  try {
    const list = readProductsCatalog<ProductInfo>();
    return list.find((p) => p.id === productId) || null;
  } catch (error) {
    console.error("Error reading dynamic product info:", error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ product_id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = getProductData(resolvedParams.product_id);
  if (!product) return {};

  return {
    title: `${product.name} | CALDIM Software Division`,
    description: product.description,
    alternates: { canonical: `/products/${product.id}` }
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ product_id: string }> }) {
  const resolvedParams = await params;
  const product = getProductData(resolvedParams.product_id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Page Hero */}
        <section className="py-32 pt-40 relative overflow-hidden bg-[#F8FAFC]">
          <div className="absolute inset-0 pointer-events-none opacity-60" style={{ background: `radial-gradient(ellipse 80% 50% at 50% -20%, ${product.color}30, transparent)` }} />
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none" />
          <div className="container-wide text-center">
            <FadeUp>
              <div 
                className="badge mb-6 mx-auto inline-flex" 
                style={{ 
                  background: `${product.color}25`, 
                  border: `1px solid ${product.color}35`, 
                  color: product.color, fontWeight: 700 
                }}
              >
                {product.category}
              </div>
              <h1 className="text-hero text-slate-900 tracking-tight mb-6 drop-shadow-sm">
                {product.name}
              </h1>
              <p className="text-slate-600 text-lg md:text-xl font-500 max-w-3xl mx-auto leading-relaxed">
                {product.tagline}
              </p>
            </FadeUp>
          </div>
        </section>

        {/* Content Section */}
        <section className="section-padding bg-[var(--background)]">
          <div className="container-wide">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Description & Reusable stub UI */}
              <div className="lg:col-span-7">
                <FadeUp>
                  <div className="flex items-center gap-3.5 mb-6">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${product.color}15` }}
                    >
                      <DynamicIcon iconName={product.iconName} size={24} style={{ color: product.color }} />
                    </div>
                    <h2 className="text-3xl font-900 text-slate-900 tracking-tight">
                      System Overview
                    </h2>
                  </div>

                  <p className="text-slate-600 text-base font-500 leading-relaxed mb-8">
                    {product.description}
                  </p>

                  <div className="flex gap-4">
                    <Link href="/contact" className="btn text-white btn-sm shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 transform hover:-translate-y-0.5" style={{ background: product.color }}>
                      Request Preview Access
                      <ArrowRight size={14} />
                    </Link>
                    <Link href="/products" className="btn btn-secondary btn-sm flex items-center gap-1.5 bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm">
                      <LayoutGrid size={14} />
                      All Products
                    </Link>
                  </div>
                </FadeUp>
              </div>

              {/* Right Column: Key Planned Features list */}
              <div className="lg:col-span-5">
                <FadeUp delay={0.1}>
                  <div className="card bg-white/80 backdrop-blur-xl border border-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem]">
                    <h3 className="text-sm font-800 text-slate-900 mb-6 uppercase tracking-wider">
                      Planned Capabilities
                    </h3>
                    <ul className="flex flex-col gap-4">
                      {product.capabilities.map((capability, idx) => (
                        <li key={idx} className="flex items-start gap-3.5 text-sm text-slate-600 font-500">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5 shadow-sm" style={{ backgroundColor: `${product.color}15`, color: product.color }}>
                            {idx + 1}
                          </div>
                          <span className="leading-relaxed">{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              </div>

            </div>
          </div>
        </section>

        {/* Features Section */}
        {product.features && product.features.length > 0 && (
          <section className="py-24 bg-slate-50 relative border-t border-slate-200/60">
            <div className="container-wide">
              <FadeUp className="mb-12">
                <h2 className="text-4xl font-900 text-slate-900 tracking-tight mb-3">Key System Features</h2>
                <p className="text-base text-slate-600 font-500 max-w-2xl leading-relaxed">
                  Deep-dive into the automated mechanics and capabilities built directly into the core engine.
                </p>
              </FadeUp>
              <div className="grid-auto-fit-md">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="p-6 sm:p-8 rounded-[2rem] bg-white border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] transition-all duration-400 group">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 font-900 text-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" style={{ background: `${product.color}15`, color: product.color }}>
                      {idx + 1}
                    </div>
                    <h3 className="text-lg sm:text-xl font-800 text-slate-900 mb-2.5 tracking-tight group-hover:text-slate-800 transition-colors">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-500">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Workflow Section */}
        {product.workflow && product.workflow.phases.length > 0 && (
          <section className="py-20 bg-white relative border-t border-slate-200/60" id="how-it-works">
            <div className="container-wide">
              <FadeUp className="mb-12">
                <div className="badge mb-4 border-slate-200 bg-slate-50 text-slate-700 font-800 uppercase tracking-widest text-[10px]">
                  How It Works
                </div>
                <h2 className="text-3xl sm:text-4xl font-900 text-slate-900 tracking-tight mb-3">
                  {product.workflow.headline}
                </h2>
                <p className="text-base text-slate-600 font-500 max-w-2xl leading-relaxed">
                  {product.workflow.description}
                </p>
              </FadeUp>
              <div className="grid md:grid-cols-3 gap-6">
                {product.workflow.phases.map((phase, pIdx) => (
                  <div
                    key={pIdx}
                    className="p-6 sm:p-7 rounded-[2rem] bg-[#F8FAFC] border border-slate-200/70 flex flex-col gap-5"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-800 uppercase tracking-wider px-3 py-1 rounded-full"
                        style={{ background: `${product.color}15`, color: product.color }}
                      >
                        {phase.name}
                      </span>
                    </div>
                    <div className="flex flex-col gap-4">
                      {phase.stages.map((stage) => (
                        <div
                          key={stage.number}
                          className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <span
                              className="w-5 h-5 rounded-full text-[11px] font-800 flex items-center justify-center text-white shrink-0"
                              style={{ background: product.color }}
                            >
                              {stage.number}
                            </span>
                            <h3 className="text-sm font-800 text-slate-900">{stage.name}</h3>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-500">
                            {stage.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Audience Segmentation Section */}
        {product.audience && product.audience.length > 0 && (
          <section className="py-20 bg-slate-50 relative border-t border-slate-200/60">
            <div className="container-wide">
              <FadeUp className="mb-12 text-center">
                <div className="badge mb-4 mx-auto border-slate-200 bg-white text-slate-700 font-800 uppercase tracking-widest text-[10px]">
                  Built For Every Role
                </div>
                <h2 className="text-3xl sm:text-4xl font-900 text-slate-900 tracking-tight mb-3">
                  Who is {product.name} For?
                </h2>
              </FadeUp>
              <div className="grid md:grid-cols-3 gap-6">
                {product.audience.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-7 rounded-[2rem] bg-white border border-slate-200/70 shadow-[0_4px_20px_rgb(0,0,0,0.03)]"
                  >
                    <h3
                      className="text-lg font-900 mb-3 tracking-tight"
                      style={{ color: product.color }}
                    >
                      {item.role}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-500">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Pricing Section */}
        {product.pricing && product.pricing.length > 0 && (
          <section className="py-24 bg-white relative border-t border-slate-200/60" id="pricing">
            <div className="container-wide">
              <FadeUp className="mb-12 text-center">
                <div className="badge mb-4 mx-auto border-slate-200 bg-slate-50 text-slate-700 font-800 uppercase tracking-widest text-[10px]">
                  Transparent Pricing
                </div>
                <h2 className="text-3xl sm:text-4xl font-900 text-slate-900 tracking-tight mb-3">
                  Simple Per-User Pricing
                </h2>
                <p className="text-base text-slate-600 font-500 max-w-2xl mx-auto">
                  Start with a 28-day free trial and scale seamlessly as your organization grows.
                </p>
              </FadeUp>
              <div className="grid md:grid-cols-3 gap-6 items-stretch">
                {product.pricing.map((plan, idx) => (
                  <div
                    key={idx}
                    className={`p-7 rounded-[2rem] flex flex-col justify-between border transition-all ${
                      plan.popular
                        ? "bg-slate-950 text-white border-slate-800 shadow-2xl"
                        : "bg-[#F8FAFC] text-slate-900 border-slate-200/80"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-900 uppercase tracking-wider">
                          {plan.tier}
                        </span>
                        {plan.popular && (
                          <span
                            className="text-[10px] font-800 uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                            style={{ background: product.color }}
                          >
                            Most Popular
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-1.5 mb-1">
                        <span className="text-4xl font-900 tracking-tight">{plan.price}</span>
                        <span
                          className={`text-xs font-600 ${
                            plan.popular ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {plan.cadence}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-700 mb-5 ${
                          plan.popular ? "text-cyan-300" : "text-slate-500"
                        }`}
                      >
                        {plan.capacity} • {plan.audience}
                      </p>
                      <ul className="flex flex-col gap-2.5 mb-7">
                        {plan.features.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className={`flex items-start gap-2 text-xs font-500 leading-relaxed ${
                              plan.popular ? "text-slate-200" : "text-slate-600"
                            }`}
                          >
                            <CheckCircle2
                              size={15}
                              className="shrink-0 mt-0.5"
                              style={{ color: product.color }}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/contact?service=${encodeURIComponent(`${product.name} - ${plan.tier}`)}`}
                      className={`btn btn-sm w-full flex items-center justify-center gap-1.5 font-800 ${
                        plan.popular
                          ? "text-white shadow-lg"
                          : "bg-white border border-slate-200 text-slate-900 hover:bg-slate-100"
                      }`}
                      style={plan.popular ? { background: product.color } : undefined}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Why Choose Section */}
        {product.whyChoose && product.whyChoose.length > 0 && (
          <section className="py-16 sm:py-24 bg-white relative">
            <div className="container-wide">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-4">
                  <FadeUp>
                    <div className="badge mb-4 sm:mb-6 border-slate-200 bg-slate-50 text-slate-700 font-800 uppercase tracking-widest text-[10px]">
                      Business Impact
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-900 text-slate-900 tracking-tight mb-4 sm:mb-6">Why {product.name}?</h2>
                    <p className="text-sm sm:text-base text-slate-600 font-500 leading-relaxed">
                      {product.tagline}
                    </p>
                  </FadeUp>
                </div>
                <div className="lg:col-span-8 grid-auto-fit-sm">
                  {product.whyChoose.map((why, idx) => (
                    <div key={idx} className="p-6 sm:p-8 rounded-[2rem] bg-[#F8FAFC] border border-slate-100 hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-400 flex flex-col justify-between group">
                      <div>
                        <h3 className="text-base sm:text-lg font-800 text-slate-900 mb-2.5 tracking-tight">{why.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-500">{why.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Frequently Asked Questions */}
        {product.faq && product.faq.length > 0 && (
          <section className="py-20 bg-slate-50 relative border-t border-slate-200/60" id="faq">
            <div className="container-wide max-w-4xl">
              <FadeUp className="mb-10 text-center">
                <div className="badge mb-4 mx-auto border-slate-200 bg-white text-slate-700 font-800 uppercase tracking-widest text-[10px] inline-flex items-center gap-1.5">
                  <HelpCircle size={12} style={{ color: product.color }} />
                  <span>FAQ</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-900 text-slate-900 tracking-tight">
                  Frequently Asked Questions
                </h2>
              </FadeUp>
              <div className="flex flex-col gap-4">
                {product.faq.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                  >
                    <h3 className="text-base font-800 text-slate-900 mb-2">{item.q}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-500">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Reusable Coming Soon Info Section */}
        <section className="py-24 bg-[#F8FAFC] border-t border-slate-200/60 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(255,255,255,1)_0%,_transparent_100%)] pointer-events-none" />
          <div className="container-narrow text-center relative z-10">
            <FadeUp>
              <div className="w-16 h-16 rounded-full bg-white shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-slate-100 flex items-center justify-center mx-auto mb-6 text-slate-900 animate-bounce">
                <Mail size={20} />
              </div>
              <h2 className="text-3xl font-900 text-slate-900 tracking-tight mb-4">
                Want to customize {product.name} for your organization?
              </h2>
              <p className="text-base text-slate-600 font-500 leading-relaxed max-w-md mx-auto mb-8">
                Our custom software division can prioritize the integration and rollout of this module based on your business requirements.
              </p>
              <Link href="/contact" className="btn btn-primary btn-sm">
                Get in Touch with our Engineers
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
