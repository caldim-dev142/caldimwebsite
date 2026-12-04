"use client";

import React, { useId, useState, useEffect, useRef } from "react";

export interface ButterflyBoundaryProps {
  id?: string;
  hasSculptedTop?: boolean;
  hasSculptedBottom?: boolean;
  theme?: "dark" | "light";
  strokeColor?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Computes exact SVG paths for Twin-Arch Sculpted Edge (top and bottom).
 * Symmetrical geometry inspired by Phenomenon Studio (Image 1 top, Image 2 bottom):
 *  - Symmetrical rounded shoulders (R = 44px on desktop, scaling responsively)
 *  - Broad horizontal surfaces
 *  - Central neck tab (30px-32px wide, centered at exactly w / 2)
 *  - Symmetrical inward-curving fillets flanking the central tab
 *  - Exact vertical mirror reflection between top and bottom
 */
export function computeButterflyPaths(
  w: number,
  h: number,
  hasSculptedTop: boolean,
  hasSculptedBottom: boolean
) {
  const xc = w / 2;
  const shoulderR = Math.min(44, Math.max(28, w * 0.04)); // 44px desktop, min 28px
  const tabHalfW = Math.min(16, Math.max(12, w * 0.015)); // 16px (32px tab)
  const notchW = Math.min(28, Math.max(20, w * 0.025));   // 28px cutout transition
  const notchDepth = 34;                                   // 34px depth matching reference

  // Center notch coordinates
  const top_notch_left = xc - tabHalfW - notchW;
  const top_tab_left = xc - tabHalfW;
  const top_tab_right = xc + tabHalfW;
  const top_notch_right = xc + tabHalfW + notchW;

  // Bezier control offsets (fitted to reference curve)
  const c1_x = 20.2 * (notchW / 28);
  const c1_y = 15.0;
  const c2_x = 7.6 * (notchW / 28);
  const c2_y = 13.4;

  // Closed clipping path
  const pathParts: string[] = [];

  if (hasSculptedTop) {
    pathParts.push(`M 0 ${shoulderR}`);
    pathParts.push(`A ${shoulderR} ${shoulderR} 0 0 1 ${shoulderR} 0`);
    pathParts.push(`L ${top_notch_left} 0`);
    pathParts.push(`C ${top_notch_left + c1_x} ${c1_y}, ${top_tab_left - c2_x} ${notchDepth - c2_y}, ${top_tab_left} ${notchDepth}`);
    pathParts.push(`L ${top_tab_left} 0`);
    pathParts.push(`L ${top_tab_right} 0`);
    pathParts.push(`L ${top_tab_right} ${notchDepth}`);
    pathParts.push(`C ${top_tab_right + c2_x} ${notchDepth - c2_y}, ${top_notch_right - c1_x} ${c1_y}, ${top_notch_right} 0`);
    pathParts.push(`L ${w - shoulderR} 0`);
    pathParts.push(`A ${shoulderR} ${shoulderR} 0 0 1 ${w} ${shoulderR}`);
  } else {
    pathParts.push(`M 0 0`);
    pathParts.push(`L ${w} 0`);
  }

  if (hasSculptedBottom) {
    pathParts.push(`L ${w} ${h - shoulderR}`);
    pathParts.push(`A ${shoulderR} ${shoulderR} 0 0 1 ${w - shoulderR} ${h}`);
    pathParts.push(`L ${top_notch_right} ${h}`);
    pathParts.push(`C ${top_notch_right - c1_x} ${h - c1_y}, ${top_tab_right + c2_x} ${h - (notchDepth - c2_y)}, ${top_tab_right} ${h - notchDepth}`);
    pathParts.push(`L ${top_tab_right} ${h}`);
    pathParts.push(`L ${top_tab_left} ${h}`);
    pathParts.push(`L ${top_tab_left} ${h - notchDepth}`);
    pathParts.push(`C ${top_tab_left - c2_x} ${h - (notchDepth - c2_y)}, ${top_notch_left + c1_x} ${h - c1_y}, ${top_notch_left} ${h}`);
    pathParts.push(`L ${shoulderR} ${h}`);
    pathParts.push(`A ${shoulderR} ${shoulderR} 0 0 1 0 ${h - shoulderR}`);
  } else {
    pathParts.push(`L ${w} ${h}`);
    pathParts.push(`L 0 ${h}`);
  }

  pathParts.push(`Z`);
  const clipPathD = pathParts.join(" ");

  // Hairline stroke for top edge
  const topStrokeD = hasSculptedTop
    ? [
        `M 0 ${shoulderR}`,
        `A ${shoulderR} ${shoulderR} 0 0 1 ${shoulderR} 0`,
        `L ${top_notch_left} 0`,
        `C ${top_notch_left + c1_x} ${c1_y}, ${top_tab_left - c2_x} ${notchDepth - c2_y}, ${top_tab_left} ${notchDepth}`,
        `L ${top_tab_left} 0`,
        `L ${top_tab_right} 0`,
        `L ${top_tab_right} ${notchDepth}`,
        `C ${top_tab_right + c2_x} ${notchDepth - c2_y}, ${top_notch_right - c1_x} ${c1_y}, ${top_notch_right} 0`,
        `L ${w - shoulderR} 0`,
        `A ${shoulderR} ${shoulderR} 0 0 1 ${w} ${shoulderR}`,
      ].join(" ")
    : "";

  // Hairline stroke for bottom edge
  const bottomStrokeD = hasSculptedBottom
    ? [
        `M 0 ${h - shoulderR}`,
        `A ${shoulderR} ${shoulderR} 0 0 0 ${shoulderR} ${h}`,
        `L ${top_notch_left} ${h}`,
        `C ${top_notch_left + c1_x} ${h - c1_y}, ${top_tab_left - c2_x} ${h - (notchDepth - c2_y)}, ${top_tab_left} ${h - notchDepth}`,
        `L ${top_tab_left} ${h}`,
        `L ${top_tab_right} ${h}`,
        `L ${top_tab_right} ${h - notchDepth}`,
        `C ${top_tab_right + c2_x} ${h - (notchDepth - c2_y)}, ${top_notch_right - c1_x} ${h - c1_y}, ${top_notch_right} ${h}`,
        `L ${w - shoulderR} ${h}`,
        `A ${shoulderR} ${shoulderR} 0 0 0 ${w} ${h - shoulderR}`,
      ].join(" ")
    : "";

  return { clipPathD, topStrokeD, bottomStrokeD };
}

export const ButterflyBoundary: React.FC<ButterflyBoundaryProps> = ({
  id: customId,
  hasSculptedTop = true,
  hasSculptedBottom = false,
  theme = "dark",
  strokeColor = "rgba(179, 154, 117, 0.40)",
  className = "",
  children,
}) => {
  const generatedId = useId().replace(/:/g, "-");
  const clipId = customId ? `clip-${customId}` : `caldim-butterfly-${generatedId}`;
  
  const containerRef = useRef<HTMLDivElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const topStrokeRef = useRef<SVGPathElement>(null);
  const bottomStrokeRef = useRef<SVGPathElement>(null);

  // Static initial values matching SSR to guarantee zero hydration mismatch
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: 1440,
    height: 900,
  });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const offsetWidth = containerRef.current.offsetWidth;
        const offsetHeight = containerRef.current.offsetHeight;

        if (offsetWidth > 0 && offsetHeight > 0) {
          const { clipPathD, topStrokeD, bottomStrokeD } = computeButterflyPaths(
            offsetWidth,
            offsetHeight,
            hasSculptedTop,
            hasSculptedBottom
          );

          // Direct DOM updates guarantee SVG clipPath and stroke paths match exact rendered element height
          const cp = document.getElementById(clipId);
          const clipPathNode = cp?.querySelector("path");
          if (clipPathNode) {
            clipPathNode.setAttribute("d", clipPathD);
          }

          if (topStrokeRef.current && topStrokeD) {
            topStrokeRef.current.setAttribute("d", topStrokeD);
          }
          if (bottomStrokeRef.current && bottomStrokeD) {
            bottomStrokeRef.current.setAttribute("d", bottomStrokeD);
          }

          setDimensions((prev) => {
            if (prev.width === offsetWidth && prev.height === offsetHeight) return prev;
            return { width: offsetWidth, height: offsetHeight };
          });
        }
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener("resize", updateDimensions);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateDimensions);
    };
  }, [hasSculptedTop, hasSculptedBottom]);

  const { width: w, height: h } = dimensions;
  const { clipPathD, topStrokeD, bottomStrokeD } = computeButterflyPaths(
    w,
    h,
    hasSculptedTop,
    hasSculptedBottom
  );

  return (
    <>
      {/* SVG ClipPath Definition (Rendered ONLY when butterfly boundary is active) */}
      {(hasSculptedTop || hasSculptedBottom) && (
        <svg
          className="absolute w-0 h-0 pointer-events-none"
          aria-hidden="true"
          style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
        >
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <path ref={clipPathRef} d={clipPathD} />
            </clipPath>
          </defs>
        </svg>
      )}

      {/* Main Container */}
      <div
        id={customId}
        ref={containerRef}
        className={`relative w-full ${className}`}
        style={{
          clipPath: (hasSculptedTop || hasSculptedBottom) ? `url(#${clipId})` : "none",
          WebkitClipPath: (hasSculptedTop || hasSculptedBottom) ? `url(#${clipId})` : "none",
          boxShadow: "none",
          filter: "none",
        }}
      >
        {children}

        {/* Elegant Hairline Boundary Stroke following the exact sculpted contour */}
        {(hasSculptedTop || hasSculptedBottom) && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-30"
            aria-hidden="true"
            style={{ width: "100%", height: "100%", overflow: "visible" }}
          >
            {hasSculptedTop && (
              <path
                ref={topStrokeRef}
                d={topStrokeD}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {hasSculptedBottom && (
              <path
                ref={bottomStrokeRef}
                d={bottomStrokeD}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        )}
      </div>
    </>
  );
};

export default ButterflyBoundary;
