"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ExternalLink,
  ChevronRight,
  Download,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Sparkles,
  Loader2,
  MapPin,
  Navigation,
} from "lucide-react";

export type ButtonVariant =
  | "primary"      // Primary on light backgrounds: Midnight Slate (#27313A) -> White text
  | "secondary"    // Secondary on light backgrounds: White (#FFFFFF) -> Midnight Slate (#27313A) -> Soft Sky Blue hover (#EDF4FF)
  | "light"        // Primary on dark backgrounds: Soft Sky Blue (#EDF4FF) -> Midnight Slate (#27313A) -> Light Blue hover (#DCEAFF)
  | "dark"         // Midnight Slate (#27313A) alias for light/gradient sections
  | "outline"      // Restrained neutral outline for light backgrounds
  | "outline-dark" // Restrained neutral outline for dark backgrounds
  // Backward compatibility aliases mapped cleanly to approved global variants
  | "white"
  | "navy"
  | "tech-cyan"
  | "violet-cyan";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export type ButtonIconName =
  | "arrow"
  | "arrow-right"
  | "arrow-down"
  | "external-link"
  | "chevron"
  | "download"
  | "phone"
  | "mail"
  | "send"
  | "check"
  | "sparkles"
  | "loader"
  | "map-pin"
  | "navigation"
  | "none";

export interface ButtonProps {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
  icon?: ButtonIconName | React.ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  id?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  "aria-label"?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

export const Button: React.FC<ButtonProps> = ({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  icon = "none",
  iconPosition,
  className = "",
  id,
  type = "button",
  disabled = false,
  loading = false,
  "aria-label": ariaLabel,
  target,
  rel,
  download,
}) => {
  // Background-aware corporate neutral styling tokens (no bright-blue ripple)
  const styles = useMemo(() => {
    switch (variant) {
      case "primary":
      case "dark":
      case "navy":
      case "tech-cyan":
      case "violet-cyan":
        return {
          surface:
            "bg-[#27313A] text-white border border-[#27313A] hover:bg-[#34414D] hover:border-[#34414D] active:bg-[#17191C] active:border-[#17191C]",
          shadow:
            "shadow-[0_2px_10px_rgba(23,25,28,0.12)] hover:shadow-[0_6px_18px_rgba(23,25,28,0.18)]",
          ring: "focus-visible:ring-[#27313A] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
          iconColor: "text-white/95 group-hover:text-white",
        };

      case "secondary":
      case "white":
        return {
          surface:
            "bg-[#FFFFFF] text-[#27313A] border border-[#D9E2EE] hover:bg-[#EDF4FF] hover:border-[#C2D4EB] hover:text-[#17191C] active:bg-[#DCEAFF] active:border-[#B0C6E4]",
          shadow:
            "shadow-[0_1px_4px_rgba(23,25,28,0.05)] hover:shadow-[0_4px_12px_rgba(23,25,28,0.08)]",
          ring: "focus-visible:ring-[#27313A] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
          iconColor: "text-[#27313A] group-hover:text-[#17191C]",
        };

      case "light":
        return {
          surface:
            "bg-[#EDF4FF] text-[#27313A] border border-[#EDF4FF] hover:bg-[#DCEAFF] hover:border-[#DCEAFF] hover:text-[#17191C] active:bg-[#C6DBFA] active:border-[#C6DBFA]",
          shadow:
            "shadow-[0_4px_16px_rgba(0,0,0,0.28)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.34)]",
          ring: "focus-visible:ring-[#EDF4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17191C]",
          iconColor: "text-[#27313A] group-hover:text-[#17191C]",
        };

      case "outline-dark":
        return {
          surface:
            "bg-white/[0.06] text-[#EDF4FF] border border-white/25 hover:bg-white/[0.13] hover:border-white/40 hover:text-white active:bg-white/[0.18]",
          shadow: "shadow-none",
          ring: "focus-visible:ring-[#EDF4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17191C]",
          iconColor: "text-[#EDF4FF] group-hover:text-white",
        };

      case "outline":
      default:
        return {
          surface:
            "bg-transparent text-[#27313A] border border-[#D9E2EE] hover:bg-[#EDF4FF] hover:border-[#C2D4EB] hover:text-[#17191C] active:bg-[#DCEAFF]",
          shadow: "shadow-none hover:shadow-[0_2px_8px_rgba(23,25,28,0.05)]",
          ring: "focus-visible:ring-[#27313A] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
          iconColor: "text-[#27313A] group-hover:text-[#17191C]",
        };
    }
  }, [variant]);

  // Unified global sizing tokens
  const sizeClasses = useMemo(() => {
    switch (size) {
      case "sm":
        return "px-4 py-2 text-xs h-[40px] gap-2 rounded-xl";
      case "lg":
        return "px-7 py-3 text-sm sm:text-[15px] h-[50px] gap-2.5 rounded-xl";
      case "icon":
        return "w-10 h-10 p-0 rounded-full flex items-center justify-center shrink-0";
      case "md":
      default:
        return "px-6 py-2.5 text-sm h-[44px] gap-2 rounded-xl";
    }
  }, [size]);

  const resolvedIconPosition = useMemo(() => {
    if (iconPosition) return iconPosition;
    if (
      icon === "phone" ||
      icon === "mail" ||
      icon === "send" ||
      icon === "check" ||
      icon === "sparkles" ||
      icon === "map-pin" ||
      icon === "navigation"
    ) {
      return "left";
    }
    return "right";
  }, [icon, iconPosition]);

  const iconElement = useMemo(() => {
    const iconSize = size === "sm" ? 14 : 15;

    if (loading) {
      return (
        <Loader2
          size={iconSize}
          className="shrink-0 animate-spin text-current"
          aria-hidden="true"
        />
      );
    }

    if (icon === "none" || !icon) return null;

    if (typeof icon === "string") {
      const baseClass = `shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none ${styles.iconColor}`;

      switch (icon) {
        case "arrow":
        case "arrow-right":
          return <ArrowRight size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:translate-x-1`} />;
        case "arrow-down":
          return <ArrowDown size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:translate-y-0.5`} />;
        case "external-link":
          return <ExternalLink size={size === "sm" ? 13 : 14} aria-hidden="true" className={`${baseClass} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />;
        case "chevron":
          return <ChevronRight size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:translate-x-1`} />;
        case "download":
          return <Download size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:translate-y-0.5`} />;
        case "phone":
          return <Phone size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:scale-105`} />;
        case "mail":
          return <Mail size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:-translate-y-0.5`} />;
        case "send":
          return <Send size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />;
        case "check":
          return <CheckCircle2 size={iconSize} aria-hidden="true" className={baseClass} />;
        case "sparkles":
          return <Sparkles size={iconSize} aria-hidden="true" className={baseClass} />;
        case "map-pin":
          return <MapPin size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:-translate-y-0.5`} />;
        case "navigation":
          return <Navigation size={iconSize} aria-hidden="true" className={`${baseClass} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />;
        default:
          return null;
      }
    }

    if (React.isValidElement(icon)) {
      return (
        <span className={`shrink-0 inline-flex items-center transition-transform duration-200 ${styles.iconColor}`}>
          {icon}
        </span>
      );
    }

    return null;
  }, [icon, loading, size, styles.iconColor]);

  const sharedClasses = [
    "group inline-flex items-center justify-center font-sans font-semibold tracking-normal leading-none",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "motion-reduce:transition-none motion-reduce:transform-none",
    "active:scale-[0.985]",
    "focus:outline-none focus-visible:ring-2",
    styles.ring,
    "whitespace-nowrap select-none cursor-pointer",
    styles.surface,
    styles.shadow,
    sizeClasses,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const innerContent = (
    <>
      {resolvedIconPosition === "left" && iconElement}
      {children && <span className="inline-flex items-center">{children}</span>}
      {resolvedIconPosition === "right" && iconElement}
    </>
  );

  const isDisabled = disabled || loading;

  if (href && !isDisabled) {
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      target === "_blank";

    if (isExternal) {
      return (
        <a
          href={href}
          id={id}
          target={target}
          rel={rel || (target === "_blank" ? "noopener noreferrer" : undefined)}
          download={download}
          aria-label={ariaLabel}
          onClick={onClick}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <Link
        href={href}
        id={id}
        aria-label={ariaLabel}
        onClick={onClick}
        className={sharedClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      id={id}
      type={type}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-disabled={isDisabled}
      onClick={onClick}
      className={`${sharedClasses} ${
        isDisabled ? "opacity-55 pointer-events-none cursor-not-allowed shadow-none" : ""
      }`}
    >
      {innerContent}
    </button>
  );
};

export interface GetInTouchButtonProps {
  href?: string;
  onClick?: () => void;
  label?: string;
  "aria-label"?: string;
  id?: string;
  compact?: boolean;
  className?: string;
}

/**
 * GetInTouchButton
 *
 * Dedicated two-part CALDIM Midnight Slate (#27313A) pill + independently
 * sliding circular arrow CTA:
 * - Main rounded pill ("Get in Touch") stays permanently stationary.
 * - Concave bridge smoothly detaches on hover/focus/tap as ONLY the circular
 *   arrow element slides rightward (~300ms ease) with synchronized arrow shift.
 */
export const GetInTouchButton: React.FC<GetInTouchButtonProps> = ({
  href = "/contact",
  onClick,
  label = "Get in Touch",
  "aria-label": ariaLabel = "Get in Touch – Contact CALDIM Engineering",
  id,
  compact = false,
  className = "",
}) => {
  return (
    <Link
      href={href}
      id={id}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`caldim-get-in-touch-btn group relative inline-flex items-center select-none rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27313A] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
        compact ? "pr-2" : "pr-2"
      } ${className}`}
    >
      <span className="caldim-get-in-touch-wrap inline-flex items-center">
        {/* 1. Stationary Main Pill */}
        <span
          className={`caldim-get-in-touch-pill relative z-10 inline-flex items-center justify-center rounded-full bg-[#27313A] text-white font-sans font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 group-hover:bg-[#34414D] group-active:bg-[#17191C] ${
            compact
              ? "h-[40px] px-5 text-[13.5px]"
              : "h-[38px] lg:h-[42px] px-4 lg:px-6 text-[13px] lg:text-[14px]"
          }`}
        >
          {label}
        </span>

        {/* 2. Organic Seam Bridge (Smoothly retracts as circle separates on hover) */}
        <svg
          viewBox="0 0 24 42"
          aria-hidden="true"
          className={`caldim-get-in-touch-bridge pointer-events-none shrink-0 ${
            compact
              ? "w-[22px] h-[40px] -ml-[10px] -mr-[10px]"
              : "w-[22px] lg:w-[24px] h-[38px] lg:h-[42px] -ml-[10px] -mr-[10px]"
          }`}
          preserveAspectRatio="none"
        >
          <path
            d="M 0,5 Q 12,13 24,5 L 24,37 Q 12,29 0,37 Z"
            fill="#27313A"
            className="transition-colors duration-200 group-hover:fill-[#34414D] group-active:fill-[#17191C]"
          />
        </svg>

        {/* 3. Independently Sliding Circular Arrow Badge */}
        <span
          aria-hidden="true"
          className={`caldim-get-in-touch-circle relative z-10 inline-flex items-center justify-center rounded-full bg-[#27313A] text-white shrink-0 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#34414D] group-active:bg-[#17191C] ${
            compact ? "w-[40px] h-[40px]" : "w-[38px] lg:w-[42px] h-[38px] lg:h-[42px]"
          }`}
        >
          <ArrowRight
            size={compact ? 15 : 16}
            strokeWidth={2.1}
            className="caldim-get-in-touch-arrow text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
        </span>
      </span>
    </Link>
  );
};

export default Button;
