"use client";

import React, { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ButterflyBoundary } from "./ButterflyBoundary";

export type PanelShape =
  | "straight"
  | "rounded"
  | "sculpted"
  | "none";

export interface LayeredPanelProps {
  id?: string;
  zIndex?: number;
  theme?: "dark" | "light";
  shape?: PanelShape;
  hasSculptedTop?: boolean;
  hasSculptedBottom?: boolean;
  hasClippedBottom?: boolean; // Backward compatibility
  hasRoundedBottom?: boolean;
  hasShadow?: boolean;
  isShutterOutgoing?: boolean;
  isStickyUnderneath?: boolean;
  stageRole?: "pinned-white" | "rising-dark" | "pinned" | "normal";
  notchBadgeLabel?: string; // Backward compatibility
  waistBadgeTopLabel?: string;
  waistBadgeBottomLabel?: string;
  className?: string;
  children: React.ReactNode;
}

export const LayeredPanel: React.FC<LayeredPanelProps> = ({
  id,
  zIndex = 10,
  theme = "dark",
  shape = "straight",
  hasSculptedTop,
  hasSculptedBottom,
  hasClippedBottom = false,
  hasRoundedBottom = false,
  hasShadow = false,
  isShutterOutgoing = false,
  isStickyUnderneath = false,
  stageRole = "normal",
  className = "",
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Resolve sequential stage transition role
  let stageRoleClass = "";
  if (stageRole === "pinned-white" || stageRole === "pinned" || isStickyUnderneath) {
    stageRoleClass = "stage-pinned-white";
  } else if (stageRole === "rising-dark") {
    stageRoleClass = "stage-rising-dark";
  }

  // Determine if sculpted butterfly boundary applies
  // Explicit props take precedence; otherwise every applicable dark panel receives the approved Twin-Arch Sculpted Edge:
  // - Hero: starts at screen top flush with navbar, sculpted bottom transitioning into About
  // - Services, Process, ReadyToBuild: both top and bottom sculpted boundaries
  const isSculptedTop =
    hasSculptedTop !== undefined
      ? hasSculptedTop
      : shape === "sculpted" ||
        (theme === "dark" && id !== "hero" && (stageRole === "rising-dark" || id === "cta" || id === "ready-to-build"));

  const isSculptedBottom =
    hasSculptedBottom !== undefined
      ? hasSculptedBottom
      : shape === "sculpted" ||
        (theme === "dark" && (id === "hero" || stageRole === "rising-dark" || id === "cta" || id === "ready-to-build"));

  // Resolve shape classes for non-sculpted panels
  let shapeClass = "";
  if (shape === "rounded" || hasRoundedBottom) {
    shapeClass = "rounded-b-[24px] sm:rounded-b-[32px] lg:rounded-b-[40px]";
  } else {
    shapeClass = "rounded-none";
  }

  return (
    <div
      ref={containerRef}
      id={id ? `${id}-panel-wrapper` : undefined}
      className={`w-full ${stageRoleClass ? stageRoleClass : "relative"}`}
      style={{ zIndex, boxShadow: "none", filter: "none" }}
    >
      {isSculptedTop || isSculptedBottom ? (
        <ButterflyBoundary
          id={id}
          hasSculptedTop={isSculptedTop}
          hasSculptedBottom={isSculptedBottom}
          theme={theme}
          className={`${
            theme === "dark" ? "bg-[#27313A]" : "bg-[#F8F7F3]"
          } ${className}`}
        >
          {children}
        </ButterflyBoundary>
      ) : (
        /* Main Panel Content Surface with Clean Straight Boundary — Strictly Shadow-Free */
        <div
          className={`relative w-full ${shapeClass} ${
            theme === "dark" ? "bg-[#27313A]" : "bg-[#F8F7F3]"
          } ${className}`}
          style={{ boxShadow: "none", filter: "none" }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default LayeredPanel;
