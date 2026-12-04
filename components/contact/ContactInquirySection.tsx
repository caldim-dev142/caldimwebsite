"use client";

import React, { useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Lock,
  Layers,
  Cpu,
  RefreshCw,
  Smartphone,
  Workflow,
  Compass,
} from "lucide-react";
import {
  CALDIM_EASE,
  SectionEyebrow,
  MaskedHeading,
  StaggerText,
} from "@/components/animations/Animations";
import { Button } from "@/components/ui/Button";

export const INQUIRY_CATEGORIES = [
  {
    id: "Enterprise Web Applications",
    label: "Enterprise Web Applications",
    desc: "React, Next.js, high-concurrency systems",
    icon: Layers,
  },
  {
    id: "AI & Machine Learning Engine",
    label: "AI & Machine Learning Engine",
    desc: "Computer vision, predictive algorithms, LLMs",
    icon: Cpu,
  },
  {
    id: "ERP & Custom API Integrations",
    label: "ERP & Custom API Integrations",
    desc: "SAP, Oracle, REST/gRPC microservices",
    icon: RefreshCw,
  },
  {
    id: "Mobile Applications",
    label: "Mobile Applications Suite",
    desc: "React Native, native iOS & Android",
    icon: Smartphone,
  },
  {
    id: "Workflow & Telemetry Automation",
    label: "Workflow & Telemetry Automation",
    desc: "Industrial machine telemetry, IoT gateways",
    icon: Workflow,
  },
  {
    id: "General Scoping Consultation",
    label: "General Scoping Consultation",
    desc: "Architecture audit, tech stack planning",
    icon: Compass,
  },
];

const CONSULTATION_STAGES = [
  {
    step: "01",
    title: "Requirement & Feasibility Assessment",
    description:
      "Our engineering leads inspect your requirements, evaluate integration constraints, and identify optimal technical approaches within 4 business hours.",
  },
  {
    step: "02",
    title: "Exploratory Technical Session",
    description:
      "A focused 30-minute scoping discussion with our software division architect to validate system interfaces, data pipelines, and security standards.",
  },
  {
    step: "03",
    title: "Itemized Architecture Blueprint",
    description:
      "You receive a concrete scope specification, recommended technology stack, fixed milestone roadmap, and transparent deliverables outline.",
  },
];

export const ContactInquirySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "Enterprise Web Applications",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleCategorySelect = (category: string) => {
    setFormData((prev) => ({ ...prev, service: category }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    const payload = { ...formData };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          service: "Enterprise Web Applications",
          message: "",
        });
        await fetch("/api/track?action=consultation_booked", { method: "POST" }).catch(() => {});
      } else {
        const errData = await response.json().catch(() => ({}));
        setError(errData.message || "Failed to submit request. Please verify your details and try again.");
      }
    } catch {
      setError("An unexpected network error occurred. Please verify your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="inquiry-form"
      aria-labelledby="inquiry-section-heading"
      className="relative z-10 w-full bg-[#F3F7FC] py-16 sm:py-24 lg:py-28 border-b border-[#D9E2EE]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── Asymmetric Editorial Consultation Workspace (12 cols) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-start">
          
          {/* ═════════════════════════════════════════════════════════════
              LEFT COLUMN: Refined Vertical Numbered Sequence & Confidentiality (5 cols)
              No individual stage cards or card-within-card framing.
              ═════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: CALDIM_EASE }}
            className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col order-2 lg:order-1 pt-2"
          >
            {/* Eyebrow & Heading */}
            <SectionEyebrow className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D] block mb-2.5">
              HOW WE APPROACH YOUR REQUEST
            </SectionEyebrow>
            <MaskedHeading
              as="h2"
              className="font-display text-3xl sm:text-[34px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-10"
            >
              From Requirement to Engineering Clarity.
            </MaskedHeading>

            {/* Vertical Numbered Timeline Sequence */}
            <div className="relative pl-12 space-y-9 before:content-[''] before:absolute before:left-[17px] before:top-3 before:bottom-3 before:w-px before:bg-[#D9E2EE]">
              {CONSULTATION_STAGES.map((stage) => (
                <div key={stage.step} className="relative">
                  {/* Small Numbered Marker */}
                  <div
                    className="absolute -left-12 top-0.5 w-9 h-9 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] font-mono text-xs font-bold text-[#2563EB] flex items-center justify-center shadow-2xs"
                    aria-hidden="true"
                  >
                    {stage.step}
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#27313A] tracking-tight mb-1.5">
                    {stage.title}
                  </h3>
                  <p className="font-sans text-sm text-[#56616D] leading-relaxed font-normal">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Confidentiality Information Below Process */}
            <div className="mt-12 pt-8 border-t border-[#D9E2EE]">
              <div className="flex items-center gap-2 mb-2.5">
                <ShieldCheck size={17} className="text-[#2563EB] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[#27313A]">
                  Enterprise Confidentiality Guarantee
                </h3>
              </div>

              <p className="font-sans text-xs sm:text-[13px] text-[#56616D] leading-relaxed mb-4">
                All project descriptions, workflow documents, blueprints, and corporate disclosures are protected
                under strict bilateral non-disclosure terms. Your engineering IP remains 100% yours.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#56616D]">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#27313A]">
                  <Lock size={12} className="text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>TLS 1.3 Ingestion Encryption</span>
                </div>
                <span className="font-mono text-[11px] text-[#56616D]">
                  D-U-N-S® 91-863-7313
                </span>
              </div>
            </div>
          </motion.div>

          {/* ═════════════════════════════════════════════════════════════
              RIGHT COLUMN: Open Editorial Inquiry Form Workspace (7 cols)
              Primary visual focus — spacious, clean layout without nested cards.
              ═════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05, ease: CALDIM_EASE }}
            className="lg:col-span-7 order-1 lg:order-2 lg:border-l lg:border-[#D9E2EE] lg:pl-12 xl:pl-16"
          >
            {/* Form Header */}
            <div className="mb-8 pb-6 border-b border-[#D9E2EE]">
              <SectionEyebrow className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#56616D] block mb-2.5">
                PROJECT INQUIRY
              </SectionEyebrow>
              <MaskedHeading
                as="h2"
                id="inquiry-section-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#27313A] tracking-tight leading-[1.08] mb-3"
              >
                Tell Us What You&apos;re Planning.
              </MaskedHeading>
              <StaggerText className="font-sans text-sm sm:text-base text-[#56616D] leading-relaxed max-w-xl font-normal">
                Share your architectural goals, integration requirements, or operational challenges below for direct evaluation by our engineering staff.
              </StaggerText>
            </div>

            {/* Status Notifications */}
            {success && (
              <div
                role="status"
                className="p-5 mb-8 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm font-medium flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-base text-emerald-950 mb-1">
                    Request Successfully Submitted!
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-emerald-800 leading-relaxed font-normal">
                    Thank you. Your requirements have been received. A senior systems architect will email you
                    within 4 business hours to confirm your scoping consultation schedule.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="p-4 mb-8 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm font-medium flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="font-sans leading-relaxed">{error}</p>
              </div>
            )}

            {/* Open Enterprise Intake Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              
              {/* ── Area of Interest (Interactive Discipline Selector) ── */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="service"
                    className="font-mono text-[11px] font-bold text-[#17191C] uppercase tracking-wider"
                  >
                    Area of Interest <span className="text-[#2563EB]">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-[#76675F]">
                    Select primary discipline
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INQUIRY_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = formData.service === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategorySelect(cat.id)}
                        aria-pressed={isSelected}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-[#EDF4FF] border-[#2563EB] ring-1 ring-[#2563EB]/30 shadow-2xs"
                            : "bg-white border-[#D9E2EE] hover:border-[#2563EB]/40 hover:bg-white"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isSelected
                              ? "bg-[#2563EB] text-white"
                              : "bg-[#F3F7FC] border border-[#D9E2EE] text-[#56616D]"
                          }`}
                        >
                          <Icon size={15} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span
                            className={`font-sans text-xs sm:text-[13px] font-bold block truncate leading-tight ${
                              isSelected ? "text-[#17191C]" : "text-[#27313A]"
                            }`}
                          >
                            {cat.label}
                          </span>
                          <span className="font-sans text-[11px] text-[#56616D] block truncate mt-0.5">
                            {cat.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Hidden select for full form/accessibility sync */}
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {INQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* ── Name & Work Email ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="font-mono text-[11px] font-bold text-[#17191C] uppercase tracking-wider"
                  >
                    Full Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. David Srinivasan"
                    className="min-h-[48px] px-4 rounded-xl border border-[#D9E2EE] bg-white text-sm text-[#17191C] font-medium placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-mono text-[11px] font-bold text-[#17191C] uppercase tracking-wider"
                  >
                    Work Email <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. david@enterprise.com"
                    className="min-h-[48px] px-4 rounded-xl border border-[#D9E2EE] bg-white text-sm text-[#17191C] font-medium placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12 transition-all"
                  />
                </div>
              </div>

              {/* ── Organization / Company & Phone Number ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="company"
                    className="font-mono text-[11px] font-bold text-[#17191C] uppercase tracking-wider"
                  >
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Apex Industrial Systems Ltd."
                    className="min-h-[48px] px-4 rounded-xl border border-[#D9E2EE] bg-white text-sm text-[#17191C] font-medium placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="phone"
                    className="font-mono text-[11px] font-bold text-[#17191C] uppercase tracking-wider"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="min-h-[48px] px-4 rounded-xl border border-[#D9E2EE] bg-white text-sm text-[#17191C] font-medium placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12 transition-all"
                  />
                </div>
              </div>

              {/* ── Message / Technical Outline ── */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="message"
                    className="font-mono text-[11px] font-bold text-[#17191C] uppercase tracking-wider"
                  >
                    Message / Technical Outline <span className="text-[#2563EB]">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-[#56616D]">
                    Include requirements &amp; scope
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly outline your software requirements, industrial workflow constraints, planned deployment milestones, or current operational bottlenecks."
                  className="px-4 py-3.5 rounded-xl border border-[#D9E2EE] bg-white text-sm text-[#27313A] font-medium placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12 transition-all resize-none leading-relaxed"
                />
              </div>

              {/* ── Submit Button & Ingestion Assurance ── */}
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Button
                  type="submit"
                  disabled={loading}
                  loading={loading}
                  id="contact-submit-btn"
                  variant="primary"
                  size="lg"
                  icon="send"
                  className="w-full sm:w-auto px-9"
                  aria-label="Send consultation request"
                >
                  {loading ? "Submitting Consultation Request..." : "Send Consultation Request"}
                </Button>

                <div className="flex items-center gap-2 text-xs text-[#56616D]">
                  <Lock size={13} className="text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>Direct engineering ingestion · Strict NDA governance</span>
                </div>
              </div>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
