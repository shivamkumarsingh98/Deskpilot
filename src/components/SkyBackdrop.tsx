import React from "react";

interface SkyBackdropProps {
  className?: string;
  children: React.ReactNode;
  variant?: "hero" | "opensource" | "install";
}

/**
 * Rich multi-layered atmospheric sky & sunset cumulus cloud backdrop
 * reproducing Freefall's signature periwinkle → lavender → peach → coral cloud aesthetic.
 */
export function SkyBackdrop({
  className = "",
  children,
  variant = "hero",
}: SkyBackdropProps) {
  const cloudOpacity = variant === "hero" ? 0.95 : 0.98;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Base sky gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            variant === "install"
              ? "linear-gradient(180deg, #b5cbf6 0%, #c6cef2 30%, #e1d5ec 56%, #f8d2c2 78%, #eda288 100%)"
              : variant === "opensource"
                ? "linear-gradient(180deg, #a7bff2 0%, #bebfe9 32%, #dec8e5 56%, #f4cbbd 78%, #e99a82 100%)"
                : "linear-gradient(180deg, #9eb8f0 0%, #b8c2ee 34%, #d9cbe9 58%, #f4cebf 80%, #eda089 100%)",
        }}
      />

      {/* Soft atmospheric upper glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[60%] rounded-full blur-[90px]"
        style={{ background: "rgba(210, 225, 255, 0.55)" }}
      />
      <div
        className="pointer-events-none absolute top-[18%] -right-24 h-[360px] w-[48%] rounded-full blur-[100px]"
        style={{ background: "rgba(247, 200, 186, 0.48)" }}
      />

      {/* Volumetric sunset clouds along the bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
        style={{ opacity: cloudOpacity }}
        aria-hidden="true"
      >
        {/* Distant purple-pink cloud bank */}
        <div
          className="absolute -bottom-16 -left-[10%] h-64 w-[50%] rounded-full blur-[42px]"
          style={{
            background:
              "radial-gradient(circle at 48% 35%, rgba(255,214,195,0.92), rgba(169,134,174,0.82) 60%, rgba(114,96,144,0.7) 100%)",
          }}
        />
        <div
          className="absolute -bottom-12 left-[22%] h-60 w-[44%] rounded-full blur-[38px]"
          style={{
            background:
              "radial-gradient(circle at 52% 28%, rgba(255,222,202,0.95), rgba(226,154,142,0.85) 55%, rgba(138,108,150,0.72) 100%)",
          }}
        />
        <div
          className="absolute -bottom-16 right-[-8%] h-68 w-[52%] rounded-full blur-[42px]"
          style={{
            background:
              "radial-gradient(circle at 45% 32%, rgba(255,216,192,0.94), rgba(235,146,125,0.86) 56%, rgba(126,102,148,0.75) 100%)",
          }}
        />

        {/* Crisp sunlit cumulus puffs */}
        <svg
          className="absolute inset-x-0 bottom-0 h-full w-full"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
        >
          <defs>
            <radialGradient id={`cLight-${variant}`} cx="50%" cy="22%" r="75%">
              <stop offset="0%" stopColor="#FFEADF" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#F4B8A4" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#947BA8" stopOpacity="0.82" />
            </radialGradient>
            <radialGradient id={`cWarm-${variant}`} cx="50%" cy="18%" r="78%">
              <stop offset="0%" stopColor="#FFF0E6" stopOpacity="0.96" />
              <stop offset="42%" stopColor="#F5AA8E" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7C6A99" stopOpacity="0.88" />
            </radialGradient>
            <filter id={`cloudBlur-${variant}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          <g filter={`url(#cloudBlur-${variant})`}>
            <ellipse cx="140" cy="300" rx="190" ry="95" fill={`url(#cWarm-${variant})`} />
            <ellipse cx="380" cy="275" rx="220" ry="105" fill={`url(#cLight-${variant})`} />
            <ellipse cx="660" cy="295" rx="240" ry="98" fill={`url(#cWarm-${variant})`} />
            <ellipse cx="960" cy="270" rx="230" ry="108" fill={`url(#cLight-${variant})`} />
            <ellipse cx="1260" cy="285" rx="250" ry="112" fill={`url(#cWarm-${variant})`} />
            <ellipse cx="260" cy="335" rx="220" ry="85" fill="rgba(122,102,148,0.65)" />
            <ellipse cx="780" cy="340" rx="290" ry="82" fill="rgba(138,108,150,0.62)" />
            <ellipse cx="1180" cy="335" rx="260" ry="88" fill="rgba(116,96,142,0.66)" />
          </g>
        </svg>
      </div>

      {/* Subtle fine grain sheen for photographic warmth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(7,22,43,0.9) 0.55px, transparent 0.55px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
