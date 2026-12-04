"use client";

import React, { useState } from "react";
import { FadeUp } from "../animations/Animations";

interface TechItem {
  name: string;
  color: string;
}

interface TechCategory {
  id: string;
  code: string;
  label: string;
  items: TechItem[];
}

const techCategories: TechCategory[] = [
  {
    id: "Frontend",
    code: "01",
    label: "Frontend",
    items: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#000000" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "JavaScript", color: "#F7DF1E" },
    ],
  },
  {
    id: "Backend",
    code: "02",
    label: "Backend",
    items: [
      { name: "Node.js", color: "#339933" },
      { name: "REST APIs", color: "#2563EB" },
      { name: "GraphQL", color: "#E10098" },
    ],
  },
  {
    id: "Cloud",
    code: "03",
    label: "Cloud",
    items: [
      { name: "VPS Hosting", color: "#0062CC" },
      { name: "Docker", color: "#2496ED" },
      { name: "Nginx", color: "#009639" },
    ],
  },
  {
    id: "Database",
    code: "04",
    label: "Database",
    items: [
      { name: "MongoDB", color: "#47A248" },
      { name: "PostgreSQL", color: "#336791" },
      { name: "Redis", color: "#DC382D" },
    ],
  },
  {
    id: "DevOps",
    code: "05",
    label: "DevOps",
    items: [
      { name: "GitHub Actions", color: "#2088FF" },
      { name: "Docker", color: "#2496ED" },
      { name: "Linux", color: "#FCC624" },
    ],
  },
  {
    id: "AI",
    code: "06",
    label: "AI",
    items: [
      { name: "OpenAI", color: "#412991" },
      { name: "LangChain", color: "#1C7A77" },
      { name: "Python ML", color: "#306998" },
    ],
  },
];

export const TechnologiesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const visibleCategories =
    selectedCategory === "ALL"
      ? techCategories
      : techCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="technologies"
      aria-labelledby="tech-heading"
      className="bg-[var(--caldim-canvas,#F7F9FC)] border-b border-[var(--caldim-border,#E2E8F0)] py-10 sm:py-16 lg:py-24 relative"
    >
      <div className="container-caldim">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro + Domain Filter */}
          <FadeUp className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="badge-caldim mb-2.5 sm:mb-3">Technology Stack</span>
            <h2 id="tech-heading" className="type-heading mb-3 sm:mb-4">
              Built with Modern Technology
            </h2>
            <p className="type-body mb-4 sm:mb-6">
              We use production-proven technologies — not experimental frameworks — to ensure
              absolute reliability and long-term maintainability for your enterprise.
            </p>

            <div className="divider-caldim my-3.5 sm:my-5" />

            <p className="type-technical text-[var(--caldim-ink-primary,#102A43)] mb-2.5 sm:mb-3">
              01–06 // Production Stack Domains
            </p>

            {/* Category Focus Filter */}
            <div
              role="group"
              aria-label="Filter technology domains"
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                aria-pressed={selectedCategory === "ALL"}
                onClick={() => setSelectedCategory("ALL")}
                className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md border font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  selectedCategory === "ALL"
                    ? "bg-[var(--caldim-navy-deep,#071B34)] border-[var(--caldim-navy-deep,#071B34)] text-white"
                    : "bg-white border-[var(--caldim-border,#E2E8F0)] text-[var(--caldim-text-muted-alt,#475569)] hover:border-[var(--caldim-blue,#2563EB)]/50 hover:text-[var(--caldim-navy-deep,#071B34)]"
                }`}
              >
                All (6)
              </button>
              {techCategories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md border font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--caldim-blue,#2563EB)] border-[var(--caldim-blue,#2563EB)] text-white"
                        : "bg-white border-[var(--caldim-border,#E2E8F0)] text-[var(--caldim-text-muted-alt,#475569)] hover:border-[var(--caldim-blue,#2563EB)]/50 hover:text-[var(--caldim-navy-deep,#071B34)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </FadeUp>

          {/* Right: 2-Column Hairline Architectural Technology Matrix (360px+) */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-[var(--caldim-border,#E2E8F0)] rounded-xl overflow-hidden shadow-[var(--caldim-shadow-surface)]">
              <div
                className={`grid ${
                  visibleCategories.length > 1 ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {visibleCategories.map((category, idx) => {
                  const total = visibleCategories.length;
                  const isLeftCol = total > 1 && idx % 2 === 0;
                  const hasBottomBorder =
                    total > 1
                      ? idx < total - (total % 2 === 0 ? 2 : 1)
                      : false;

                  return (
                    <div
                      key={category.id}
                      className={`p-3.5 sm:p-6 transition-colors duration-150 hover:bg-[var(--caldim-canvas,#F7F9FC)]/70 ${
                        isLeftCol
                          ? "border-r border-[var(--caldim-border,#E2E8F0)]"
                          : ""
                      } ${
                        hasBottomBorder
                          ? "border-b border-[var(--caldim-border,#E2E8F0)]"
                          : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 mb-2.5 sm:mb-4">
                        <div className="flex items-baseline gap-1.5 sm:gap-2.5">
                          <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.12em] text-[var(--caldim-blue-hover,#1D4ED8)]">
                            {category.code} //
                          </span>
                          <h3 className="font-display text-sm sm:text-lg font-bold text-[var(--caldim-navy-deep,#071B34)] tracking-tight">
                            {category.label}
                          </h3>
                        </div>
                        <span className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[var(--caldim-text-muted,#64748B)] shrink-0">
                          {category.items.length} Stack
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-2">
                        {category.items.map((tech) => (
                          <div
                            key={`${category.id}-${tech.name}`}
                            data-tech-name={tech.name}
                            className="inline-flex items-center gap-2 sm:gap-2.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-md sm:rounded-lg bg-[var(--caldim-canvas,#F7F9FC)] border border-[var(--caldim-border,#E2E8F0)] text-[var(--caldim-navy-deep,#071B34)] hover:border-[var(--caldim-blue,#2563EB)]/45 hover:bg-white transition-colors w-full sm:w-auto"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-black/15 shrink-0"
                              style={{ backgroundColor: tech.color }}
                            />
                            <span className="font-sans text-xs sm:text-sm font-semibold tracking-tight leading-snug">
                              {tech.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
