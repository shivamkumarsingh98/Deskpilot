"use client";

import React, { useId } from "react";

export type DropVariant =
  | "idle"
  | "listening"
  | "thinking"
  | "working"
  | "paused"
  | "error"
  | "done";

interface DropIconProps {
  className?: string;
  size?: number;
  variant?: DropVariant;
  tilt?: number;
}

/**
 * DeskPilot's signature glossy 3D compass-pilot emblem (distinct geometric badge,
 * replacing the teardrop mark). Supports all 7 live companion states.
 */
export function DropIcon({
  className = "",
  size = 28,
  variant = "idle",
  tilt = 0,
}: DropIconProps) {
  const uid = useId().replace(/:/g, "");

  const palette: Record<
    DropVariant,
    { c1: string; c2: string; c3: string; glow: string }
  > = {
    idle: {
      c1: "#FF8B5E",
      c2: "#FF4E2A",
      c3: "#C9220A",
      glow: "rgba(255, 90, 54, 0.42)",
    },
    listening: {
      c1: "#FF956B",
      c2: "#FF4B26",
      c3: "#C41E08",
      glow: "rgba(255, 86, 50, 0.52)",
    },
    thinking: {
      c1: "#FFD9CC",
      c2: "#FF8A6E",
      c3: "#B87E86",
      glow: "rgba(255, 136, 107, 0.48)",
    },
    working: {
      c1: "#FF7D4D",
      c2: "#FF441F",
      c3: "#B81B04",
      glow: "rgba(255, 76, 40, 0.55)",
    },
    paused: {
      c1: "#FFD56E",
      c2: "#F59E0B",
      c3: "#B45D00",
      glow: "rgba(245, 158, 11, 0.48)",
    },
    error: {
      c1: "#FF6B8A",
      c2: "#D9265B",
      c3: "#881337",
      glow: "rgba(217, 38, 91, 0.48)",
    },
    done: {
      c1: "#FF8B5E",
      c2: "#FF4E2A",
      c3: "#C9220A",
      glow: "rgba(255, 84, 48, 0.45)",
    },
  };

  const p = palette[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        filter: `drop-shadow(0 ${Math.max(2, size * 0.08)}px ${Math.max(4, size * 0.16)}px ${p.glow})`,
      }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`dp-body-${uid}`} cx="32%" cy="28%" r="76%">
          <stop offset="0%" stopColor={p.c1} />
          <stop offset="52%" stopColor={p.c2} />
          <stop offset="100%" stopColor={p.c3} />
        </radialGradient>

        <linearGradient id={`dp-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.12)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.38)" />
        </linearGradient>

        <linearGradient id={`dp-shimmer-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#FFD2C4" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8E6C7A" stopOpacity="0.22" />
        </linearGradient>

        <clipPath id={`dp-clip-${uid}`}>
          <rect x="10" y="10" width="80" height="80" rx="26" />
        </clipPath>
      </defs>

      <g transform={`rotate(${tilt * 0.35} 50 50)`}>
        {/* Rounded squircle badge */}
        <rect
          x="10"
          y="10"
          width="80"
          height="80"
          rx="26"
          fill={`url(#dp-body-${uid})`}
        />

        {/* Thinking shimmer band */}
        {variant === "thinking" && (
          <g clipPath={`url(#dp-clip-${uid})`}>
            <rect
              x="28"
              y="-10"
              width="44"
              height="120"
              fill={`url(#dp-shimmer-${uid})`}
              transform="rotate(26 50 50)"
              opacity="0.72"
            />
          </g>
        )}

        {/* Top glossy sheen */}
        <path
          d="M22 34C22 24 30 16 40 16H60C70 16 78 24 78 34C70 40 30 40 22 34Z"
          fill="rgba(255,255,255,0.22)"
        />

        {/* Subtle inner rim */}
        <rect
          x="11.5"
          y="11.5"
          width="77"
          height="77"
          rx="24.5"
          stroke={`url(#dp-rim-${uid})`}
          strokeWidth="2"
          opacity="0.7"
        />

        {/* State glyph inside the DeskPilot badge */}
        {variant === "paused" ? (
          <g>
            <rect x="38" y="34" width="8.5" height="32" rx="4.25" fill="#FFFFFF" />
            <rect x="53.5" y="34" width="8.5" height="32" rx="4.25" fill="#FFFFFF" />
          </g>
        ) : variant === "done" ? (
          <path
            d="M32 51L44 63L68 38"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : variant === "error" ? (
          <g>
            <path
              d="M37 37L63 63M63 37L37 63"
              stroke="#FFFFFF"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
          </g>
        ) : (
          /* Distinct paper-plane / pilot cursor chevron */
          <path
            d="M30 28L74 47L53 54L46 75L30 28Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
      </g>
    </svg>
  );
}
