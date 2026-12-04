"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Zap,
  Clock,
  CheckCircle2,
  Building2,
  FileCheck,
  ChevronRight,
} from "lucide-react";
import {
  KineticHeading,
  KineticEyebrow,
  KineticBody,
} from "../animations/KineticTypography";
import { CircularRevealButton } from "../shared/CircularRevealButton";

interface ClientBrand {
  name: string;
  logo: string;
  width: number;
  height: number;
  alt: string;
}

const VERIFIED_CLIENTS: ClientBrand[] = [
  {
    name: "Steel Fab Enterprises",
    logo: "/clients/steel fab img.png",
    width: 170,
    height: 64,
    alt: "Steel Fab Enterprises industrial fabrication client",
  },
  {
    name: "Servotech",
    logo: "/clients/servotech img.png",
    width: 170,
    height: 64,
    alt: "Servotech engineering systems client",
  },
  {
    name: "Shangrila Engineers",
    logo: "/clients/shangrillaimg.png",
    width: 170,
    height: 64,
    alt: "Shangrila Engineers manufacturing client",
  },
  {
    name: "Voomet",
    logo: "/clients/voomet.png",
    width: 170,
    height: 64,
    alt: "Voomet automotive and fleet solutions client",
  },
  {
    name: "TVS",
    logo: "/clients/tvs.jpg",
    width: 190,
    height: 76,
    alt: "TVS enterprise automotive mobility partner",
  },
];

const VERIFIED_CREDENTIALS = [
  {
    badge: "DUNS CERTIFIED",
    id: "D-U-N-S: 92-230-0062",
    title: "Global Enterprise Entity",
    desc: "Officially registered and verified through Dun & Bradstreet for cross-border enterprise contracts.",
    icon: Building2,
    highlight: "#00F0FF",
  },
  {
    badge: "QUALITY & SECURITY",
    id: "ISO 9001 / 27001 ALIGNED",
    title: "Rigorous Engineering Standards",
    desc: "Strict adherence to quality management systems and information security architectures across all codebases.",
    icon: ShieldCheck,
    highlight: "#38BDF8",
  },
  {
    badge: "RELIABILITY SLA",
    id: "99.98% PLATFORM UPTIME",
    title: "Mission-Critical Operational SLA",
    desc: "Continuous automated monitoring, multi-region redundancy, and dedicated engineering incident response.",
    icon: Clock,
    highlight: "#60A5FA",
  },
  {
    badge: "SCALE & TRACK RECORD",
    id: "100+ ENTERPRISE DEPLOYS",
    title: "Proven Production Delivery",
    desc: "High-throughput automation, core web and mobile platforms, and AI workflows running live in industrial plants.",
    icon: Zap,
    highlight: "#818CF8",
  },
];

export const ProofTrustSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const shouldReduceMotion = useReducedMotion();

  const handleImageError = (brandName: string) => {
    setFailedImages((prev) => {
      const next = new Set(prev);
      next.add(brandName);
      return next;
    });
  };

  return (
    <section
      id="proof-trust"
      aria-label="Enterprise Verification, Client Proof, and Company Strength"
      className="relative w-full bg-[#102A43] text-white min-h-[100vh] min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* ── Background Architectural Grid & Subtle Ambient Glow ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-35"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(37, 99, 235, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className="absolute -top-32 right-1/4 w-[500px] h-[500px] rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(99, 102, 241, 0.08) 60%, transparent 80%)",
          }}
        />
        <div
          className="absolute -bottom-32 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, rgba(37, 99, 235, 0.04) 60%, transparent 80%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* ── Section Header with Kinetic Typography ── */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <KineticEyebrow className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] uppercase text-[#38BDF8] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] animate-pulse" />
            <span>07 • PROOF, TRUST &amp; VERIFICATION</span>
          </KineticEyebrow>
          <KineticHeading
            lines={["Enterprise Trust.", "Engineered for Certainty."]}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-extrabold tracking-tight text-white leading-[1.08] mb-4 font-display"
          />
          <KineticBody className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Every CALDIM solution is backed by verified commercial registrations, formal engineering frameworks, and real-world industrial deployments for demanding global enterprises.
          </KineticBody>
        </div>

        {/* ── Verified Credentials Grid (4 Cards) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-12 md:mb-14">
          {VERIFIED_CREDENTIALS.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <motion.div
                key={cred.badge}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-[#071B34]/80 border border-white/[0.1] hover:border-[#2563EB]/60 rounded-2xl p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:shadow-[0_16px_36px_rgba(7,27,52,0.6)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10"
                      style={{ color: cred.highlight }}
                    >
                      {cred.badge}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#93C5FD]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="font-mono text-xs font-semibold text-white/90 mb-2">
                    {cred.id}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-display">
                    {cred.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center text-xs font-mono text-[#38BDF8] gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>VERIFIED RECORD</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Approved Enterprise Client Showcase ── */}
        <div className="border-t border-white/[0.12] pt-10 sm:pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#38BDF8] uppercase mb-2">
                CLIENT ENGAGEMENTS
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                Trusted by Industrial & Manufacturing Leaders
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-mono text-slate-400 max-w-md">
              Approved commercial partnerships delivering production software and operational workflows.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="group flex items-center justify-center p-4 sm:p-5 rounded-xl h-20 sm:h-24 bg-[#071B34]/60 border border-white/[0.08] hover:border-[#2563EB]/50 hover:bg-[#071B34]/90 transition-all duration-300 shadow-sm"
              >
                {failedImages.has(client.name) ? (
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-white text-center">
                    {client.name}
                  </span>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={client.logo}
                      alt={client.alt}
                      width={client.width}
                      height={client.height}
                      className="max-h-12 w-auto object-contain brightness-90 group-hover:brightness-100 transition-all duration-300 filter contrast-125"
                      onError={() => handleImageError(client.name)}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofTrustSection;
