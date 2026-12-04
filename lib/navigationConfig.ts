/**
 * CALDIM Navigation Architecture & Screen Color Identity System
 * Explicit typed mapping connecting navigation items to approved enterprise design tokens.
 * Theme: Light Blue & Black (Soft Sky Blue #EDF4FF, Light Blue #DCEAFF, Deep Black #17191C, Midnight Slate #27313A).
 */

export type NavCategory = "blue" | "tech-cyan" | "navy" | "blue-indigo" | "violet-cyan" | "neutral-navy";

export interface NavColorTokens {
  primary: string;
  secondary: string;
  accentGradient: string;
  glow: string;
  hoverText: string;
  activeBorder: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  hasArrow: boolean;
  category: NavCategory;
  description: string;
  tokens: NavColorTokens;
}

export const SERVICES_CONFIG: NavItemConfig = {
  id: "services",
  label: "Services",
  href: "/services",
  hasArrow: false,
  category: "blue",
  description: "Enterprise software engineering & digital solutions",
  tokens: {
    primary: "#17191C",
    secondary: "#56616D",
    accentGradient: "linear-gradient(135deg, #17191C 0%, #27313A 100%)",
    glow: "rgba(220, 234, 255, 0.40)",
    hoverText: "#17191C",
    activeBorder: "from-[#17191C] to-[#27313A]",
    badgeBg: "#DCEAFF",
    badgeBorder: "#D9E2EE",
    badgeText: "#17191C",
  },
};

export const NAVIGATION_CONFIG: NavItemConfig[] = [
  {
    id: "products",
    label: "Products",
    href: "/products",
    hasArrow: false,
    category: "blue",
    description: "Modular enterprise operational engines",
    tokens: {
      primary: "#17191C",
      secondary: "#27313A",
      accentGradient: "linear-gradient(135deg, #17191C 0%, #27313A 100%)",
      glow: "rgba(220, 234, 255, 0.40)",
      hoverText: "#17191C",
      activeBorder: "from-[#17191C] to-[#27313A]",
      badgeBg: "#DCEAFF",
      badgeBorder: "#D9E2EE",
      badgeText: "#17191C",
    },
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    hasArrow: false,
    category: "blue",
    description: "Enterprise software engineering & digital solutions",
    tokens: {
      primary: "#17191C",
      secondary: "#56616D",
      accentGradient: "linear-gradient(135deg, #17191C 0%, #27313A 100%)",
      glow: "rgba(220, 234, 255, 0.40)",
      hoverText: "#17191C",
      activeBorder: "from-[#17191C] to-[#56616D]",
      badgeBg: "#DCEAFF",
      badgeBorder: "#D9E2EE",
      badgeText: "#17191C",
    },
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries",
    hasArrow: false,
    category: "tech-cyan",
    description: "Domain-specific vertical transformations",
    tokens: {
      primary: "#17191C",
      secondary: "#27313A",
      accentGradient: "linear-gradient(135deg, #17191C 0%, #27313A 100%)",
      glow: "rgba(220, 234, 255, 0.40)",
      hoverText: "#17191C",
      activeBorder: "from-[#17191C] to-[#27313A]",
      badgeBg: "#DCEAFF",
      badgeBorder: "#D9E2EE",
      badgeText: "#17191C",
    },
  },
  {
    id: "company",
    label: "About",
    href: "/about",
    hasArrow: false,
    category: "navy",
    description: "Engineering heritage, values & leadership",
    tokens: {
      primary: "#17191C",
      secondary: "#56616D",
      accentGradient: "linear-gradient(135deg, #17191C 0%, #27313A 100%)",
      glow: "rgba(220, 234, 255, 0.40)",
      hoverText: "#17191C",
      activeBorder: "from-[#17191C] to-[#27313A]",
      badgeBg: "#DCEAFF",
      badgeBorder: "#D9E2EE",
      badgeText: "#17191C",
    },
  },
];

export const NAVBAR_PALETTE = {
  background: "#FFFFFF",
  secondaryNavy: "#EDF4FF",
  blueAccent: "#17191C",
  techCyanAccent: "#DCEAFF",
  mainText: "#17191C",
  secondaryText: "#56616D",
  subtleBorder: "#D9E2EE",
  ctaGradient: "linear-gradient(135deg, #17191C 0%, #27313A 100%)",
};
