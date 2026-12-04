"use client";

import React from "react";

interface OrbitalRingsProps {
  reducedMotion?: boolean;
}

export const OrbitalRings: React.FC<OrbitalRingsProps> = ({ reducedMotion = false }) => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox="0 0 500 500"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle Central Radial Glow Plane */}
      <circle cx="250" cy="250" r="230" fill="url(#ringGlow)" />

      {/* Group tilted in 3D perspective space */}
      <g style={{ transformOrigin: "250px 250px" }}>
        {/* Inner Orbital Ring: Radius 110, rotate clockwise 20s */}
        <ellipse
          cx="250"
          cy="250"
          rx="125"
          ry="90"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.55"
          className={reducedMotion ? "" : "animate-[spin_24s_linear_infinite]"}
          style={{ transformOrigin: "250px 250px" }}
        />

        {/* Middle Orbital Ring: Radius 175, rotate counter-clockwise 32s */}
        <ellipse
          cx="250"
          cy="250"
          rx="180"
          ry="130"
          fill="none"
          stroke="#C7D2FE"
          strokeWidth="1.2"
          strokeDasharray="6 10"
          opacity="0.65"
          className={reducedMotion ? "" : "animate-[spin_36s_linear_infinite_reverse]"}
          style={{ transformOrigin: "250px 250px" }}
        />

        {/* Outer Orbital Ring: Radius 230, rotate clockwise 48s */}
        <ellipse
          cx="250"
          cy="250"
          rx="235"
          ry="170"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1.0"
          strokeDasharray="3 8"
          opacity="0.75"
          className={reducedMotion ? "" : "animate-[spin_48s_linear_infinite]"}
          style={{ transformOrigin: "250px 250px" }}
        />
      </g>
    </svg>
  );
};

