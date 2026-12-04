"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail, MapPin, Send, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { TrustedCompaniesMarquee, TRUSTED_CLIENTS } from "./TrustedCompaniesMarquee";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow, MaskedHeading, StaggerText } from "@/components/animations/Animations";

export interface LetsGetInTouchProps {
  className?: string;
}

export const LetsGetInTouch: React.FC<LetsGetInTouchProps> = ({ className = "" }) => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          service: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        setSubmitStatus("success");
        setStatusMessage("Thank you! Your message has been sent successfully. Our team will get back to you shortly.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
        setStatusMessage(result.error || "Unable to send message right now. Please reach us directly at support@caldimengg.in.");
      }
    } catch {
      setSubmitStatus("error");
      setStatusMessage("Network error occurred. Please contact us directly at support@caldimengg.in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="get-in-touch-heading"
      className={`relative z-30 w-full min-h-screen lg:min-h-[100svh] flex flex-col justify-start pt-14 sm:pt-16 lg:pt-20 xl:pt-24 pb-24 sm:pb-28 lg:pb-36 bg-[#FFFFFF] text-[#27313A] select-none ${className}`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
        
        {/* ── Two-Column Contact Card ── */}
        <div className="rounded-3xl border border-[#D9E2EE] bg-white shadow-[0_20px_50px_rgba(23,25,28,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* ═══════════════════════════════════════════════════════
              LEFT COLUMN: Verified Company Contact Information
          ═══════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 bg-[#F8FAFC] p-6 sm:p-7 lg:p-8 xl:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D9E2EE]">
            <div>
              {/* Eyebrow badge */}
              <SectionEyebrow className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF4FF] border border-[#D9E2EE] text-xs font-mono text-[#56616D] font-semibold uppercase tracking-[0.16em] mb-3 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                DIRECT COMMUNICATION
              </SectionEyebrow>

              {/* Heading */}
              <MaskedHeading
                as="h2"
                id="get-in-touch-heading"
                className="font-display text-[24px] sm:text-[28px] lg:text-[30px] font-extrabold text-[#27313A] tracking-tight leading-[1.12] mb-2"
              >
                LET&apos;S GET IN TOUCH
              </MaskedHeading>

              {/* Supporting narrative */}
              <StaggerText className="font-sans text-xs sm:text-[13.5px] text-[#56616D] leading-relaxed mb-5 max-w-md font-normal">
                Have a project in mind? Let&apos;s discuss how we can help bring your ideas to life with deterministic engineering and modern software.
              </StaggerText>

              {/* Contact List */}
              <div className="space-y-3.5">
                
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#D9E2EE] flex items-center justify-center text-orange-600 shadow-xs shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="font-sans text-[11px] font-semibold text-[#56616D] uppercase tracking-wider block">
                      Phone Number
                    </span>
                    <a
                      href="tel:+918925862845"
                      className="font-sans text-xs sm:text-sm font-semibold text-[#27313A] hover:text-[#17191C] transition-colors"
                    >
                      +91 8925862845
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#D9E2EE] flex items-center justify-center text-orange-600 shadow-xs shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="font-sans text-[11px] font-semibold text-[#56616D] uppercase tracking-wider block">
                      Email Address
                    </span>
                    <a
                      href="mailto:support@caldimengg.in"
                      className="font-sans text-xs sm:text-sm font-semibold text-[#27313A] hover:text-[#17191C] transition-colors"
                    >
                      support@caldimengg.in
                    </a>
                  </div>
                </div>

                {/* Office Address */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#D9E2EE] flex items-center justify-center text-orange-600 shadow-2xs shrink-0 mt-0.5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold text-[#56616D] uppercase tracking-wider block">
                      Office Address
                    </span>
                    <p className="font-sans text-xs text-[#56616D] leading-snug">
                      Minimac Business Centre #118, First Floor, Arcot Road, Ramapuram, Chennai – 600087, Tamil Nadu, India
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom corporate badge */}
            <div className="mt-5 pt-3 border-t border-[#D9E2EE] flex items-center justify-between text-[11px] font-mono text-[#56616D]">
              <span>CALDIM Engineering Pvt. Ltd.</span>
              <span>EST. 2016</span>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════
              RIGHT COLUMN: Warm Amber/Orange Accent Form Panel
          ═══════════════════════════════════════════════════════ */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#EA580C] via-[#F97316] to-[#F59E0B] p-6 sm:p-7 lg:p-8 xl:p-9 text-white flex flex-col justify-center">
            
            <div className="mb-4">
              <span className="font-mono text-[11px] font-semibold text-white/80 uppercase tracking-wider block mb-0.5">
                SEND A MESSAGE
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                Start Your Consultation
              </h3>
            </div>

            {/* Notification Alert Banners */}
            {submitStatus === "success" && (
              <div role="status" className="mb-4 p-3.5 rounded-xl bg-white/20 border border-white/40 backdrop-blur-md flex items-start gap-2.5 text-white">
                <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-white" />
                <p className="font-sans text-xs sm:text-sm font-medium leading-relaxed">{statusMessage}</p>
              </div>
            )}

            {submitStatus === "error" && (
              <div role="alert" className="mb-4 p-3.5 rounded-xl bg-black/30 border border-white/30 backdrop-blur-md flex items-start gap-2.5 text-white">
                <AlertCircle size={18} className="shrink-0 mt-0.5 text-white" />
                <p className="font-sans text-xs sm:text-sm font-medium leading-relaxed">{statusMessage}</p>
              </div>
            )}

            {/* Form */}
            <form id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-3">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Full Name */}
                <div>
                  <label htmlFor="touch-name" className="block text-[11px] font-semibold text-white/95 uppercase tracking-wider mb-1">
                    Full Name <span className="text-white">*</span>
                  </label>
                  <input
                    type="text"
                    id="touch-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white text-[#17191C] placeholder:text-slate-400 font-sans text-xs sm:text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-white/80 transition-all ${
                      errors.name ? "ring-2 ring-red-300" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-white font-medium mt-0.5 drop-shadow-xs">{errors.name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="touch-email" className="block text-[11px] font-semibold text-white/95 uppercase tracking-wider mb-1">
                    Email Address <span className="text-white">*</span>
                  </label>
                  <input
                    type="email"
                    id="touch-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white text-[#17191C] placeholder:text-slate-400 font-sans text-xs sm:text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-white/80 transition-all ${
                      errors.email ? "ring-2 ring-red-300" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-white font-medium mt-0.5 drop-shadow-xs">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="touch-subject" className="block text-[11px] font-semibold text-white/95 uppercase tracking-wider mb-1">
                  Subject / Service Needed <span className="text-white">*</span>
                </label>
                <input
                  type="text"
                  id="touch-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Custom Web Platform or AI Integration"
                  aria-required="true"
                  aria-invalid={!!errors.subject}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-white text-[#17191C] placeholder:text-slate-400 font-sans text-xs sm:text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-white/80 transition-all ${
                    errors.subject ? "ring-2 ring-red-300" : ""
                  }`}
                />
                {errors.subject && (
                  <p className="text-[11px] text-white font-medium mt-0.5 drop-shadow-xs">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="touch-message" className="block text-[11px] font-semibold text-white/95 uppercase tracking-wider mb-1">
                  Project Message <span className="text-white">*</span>
                </label>
                <textarea
                  id="touch-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements, project scope, and timeline..."
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-white text-[#17191C] placeholder:text-slate-400 font-sans text-xs sm:text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-white/80 transition-all resize-none ${
                    errors.message ? "ring-2 ring-red-300" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-white font-medium mt-0.5 drop-shadow-xs">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-1">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                  variant="primary"
                  size="md"
                  icon="arrow"
                  className="w-full sm:w-auto text-xs sm:text-sm font-bold"
                  aria-label="Send contact message"
                >
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                </Button>
              </div>

            </form>

          </div>

        </div>

        {/* ── Trusted Enterprise Clients Strip Under Contact Card: Auto-Scrolling Marquee with Full Color Logos ── */}
        <TrustedCompaniesMarquee className="mt-8 sm:mt-10 lg:mt-12 pt-6 sm:pt-7 lg:pt-8 border-t border-[#D9E2EE]" />

      </div>
    </section>
  );
};

export default LetsGetInTouch;
