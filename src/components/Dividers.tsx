import type { CSSProperties } from "react";

type P = { style?: CSSProperties };

// A. Water wave (hero -> services)
export function WaveDivider({ style }: P) {
  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      width="100%"
      height="100"
      aria-hidden="true"
      className="divider"
      style={style}
    >
      <path
        d="M0 70C120 100 240 100 360 70S600 40 720 70S960 100 1080 70S1320 40 1440 70V100H0Z"
        fill="#E4E4E0"
      />
      <path
        d="M0 55C120 15 240 15 360 55S600 95 720 55S960 15 1080 55S1320 95 1440 55V100H0Z"
        fill="#F4F4F2"
      />
      <path
        d="M0 55C120 15 240 15 360 55S600 95 720 55S960 15 1080 55S1320 95 1440 55"
        fill="none"
        stroke="#111"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// B. Ground line with risers and lids (services -> how it works)
export function RisersDivider({ style }: P) {
  return (
    <svg width="100%" height="96" aria-hidden="true" className="divider" style={style}>
      <defs>
        <pattern id="riserPat" x="0" y="0" width="520" height="96" patternUnits="userSpaceOnUse">
          <rect x="0" y="62" width="520" height="34" fill="#fff" />
          <path d="M0 62H520" fill="none" stroke="#111" strokeWidth="3" />
          <rect x="116" y="42" width="32" height="20" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="108" y="32" width="48" height="12" rx="5" fill="#111" />
          <rect x="376" y="49" width="22" height="13" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="369" y="40" width="36" height="11" rx="5" fill="#111" />
          <g fill="#CFCFC9">
            <circle cx="30" cy="80" r="2.5" />
            <circle cx="70" cy="88" r="2.5" />
            <circle cx="190" cy="78" r="2.5" />
            <circle cx="236" cy="87" r="2.5" />
            <circle cx="300" cy="80" r="2.5" />
            <circle cx="440" cy="86" r="2.5" />
            <circle cx="486" cy="76" r="2.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="96" fill="url(#riserPat)" />
    </svg>
  );
}

// C. Rising bubbles (how it works -> why us)
export function BubblesDivider({ style }: P) {
  return (
    <svg width="100%" height="84" aria-hidden="true" className="divider" style={style}>
      <defs>
        <pattern id="bubPat" x="0" y="0" width="420" height="84" patternUnits="userSpaceOnUse">
          <rect x="0" y="52" width="420" height="32" fill="#F4F4F2" />
          <g fill="#F4F4F2">
            <circle cx="40" cy="52" r="20" />
            <circle cx="86" cy="52" r="12" />
            <circle cx="170" cy="52" r="26" />
            <circle cx="236" cy="52" r="14" />
            <circle cx="320" cy="52" r="22" />
            <circle cx="372" cy="52" r="10" />
          </g>
          <g fill="none" stroke="#111" strokeWidth="2.5">
            <circle cx="62" cy="20" r="7" />
            <circle cx="204" cy="16" r="10" />
            <circle cx="346" cy="24" r="5" />
            <circle cx="130" cy="32" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="84" fill="url(#bubPat)" />
    </svg>
  );
}

// D. Pipe with collars and flow arrows (why us -> reviews)
export function PipeDivider({ style }: P) {
  return (
    <svg width="100%" height="96" aria-hidden="true" className="divider" style={style}>
      <defs>
        <pattern id="pipePat" x="0" y="0" width="360" height="96" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="360" height="48" fill="#F4F4F2" />
          <rect x="0" y="48" width="360" height="48" fill="#fff" />
          <rect x="-4" y="32" width="368" height="32" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="84" y="24" width="18" height="48" rx="4" fill="#111" />
          <rect x="264" y="24" width="18" height="48" rx="4" fill="#111" />
          <path
            d="M150 41l8 7-8 7M178 41l8 7-8 7"
            fill="none"
            stroke="#8E8E8E"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="96" fill="url(#pipePat)" />
    </svg>
  );
}

// E. Drips falling into the dark section (reviews -> estimate)
export function DripsDivider({ style }: P) {
  return (
    <svg width="100%" height="112" aria-hidden="true" className="divider" style={style}>
      <defs>
        <pattern id="dripPat" x="0" y="0" width="560" height="112" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="560" height="41" fill="#fff" />
          <rect x="0" y="40" width="560" height="72" fill="#111" />
          <g fill="#fff">
            <path d="M54 40Q69 40 69 52V63a11 11 0 0 0 22 0V52Q91 40 106 40Z" />
            <path d="M174 40Q189 40 189 52V53a11 11 0 0 0 22 0V52Q211 40 226 40Z" />
            <path d="M304 40Q319 40 319 52V81a11 11 0 0 0 22 0V52Q341 40 356 40Z" />
            <path d="M434 40Q449 40 449 52V59a11 11 0 0 0 22 0V52Q471 40 486 40Z" />
            <circle cx="330" cy="106" r="5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="112" fill="url(#dripPat)" />
    </svg>
  );
}
