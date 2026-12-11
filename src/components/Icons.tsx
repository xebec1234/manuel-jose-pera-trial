import type { CSSProperties, ReactNode } from "react";

type P = { size?: number };

function Svg({
  size = 24,
  sw = 2,
  children,
}: {
  size?: number;
  sw?: number;
  children: ReactNode;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = ({ size = 24 }: P) => (
  <Svg size={size}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Svg>
);

export const ArrowRight = ({ size = 18 }: P) => (
  <Svg size={size} sw={2.2}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const ChevronRight = ({ size = 20 }: P) => (
  <Svg size={size} sw={2.6}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
);

export const CheckCircle = ({ size = 30 }: P) => (
  <Svg size={size} sw={2.2}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M7.5 12.5l3 3 6-6.5" />
  </Svg>
);

export const ShieldCheck = ({ size = 22 }: P) => (
  <Svg size={size}>
    <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
    <path d="M8.5 12l2.5 2.5L16 9.5" />
  </Svg>
);

export const MapPin = ({ size = 22 }: P) => (
  <Svg size={size}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Svg>
);

export const Bolt = ({ size = 22 }: P) => (
  <Svg size={size}>
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
  </Svg>
);

export const WrenchIcon = ({ size = 28 }: P) => (
  <Svg size={size}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </Svg>
);

export const TankIcon = ({ size = 28 }: P) => (
  <Svg size={size}>
    <rect x="3" y="8" width="18" height="12" rx="3" />
    <path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
    <path d="M8 8V5M16 8V5M6.5 5h3M14.5 5h3" />
  </Svg>
);

export const FieldIcon = ({ size = 28 }: P) => (
  <Svg size={size}>
    <path d="M12 3v4M4 7h16" />
    <path d="M4 7v11M12 7v11M20 7v11" strokeDasharray="1 3.5" />
  </Svg>
);

export const CycleIcon = ({ size = 28 }: P) => (
  <Svg size={size}>
    <path d="M20 12a8 8 0 0 1-13.5 5.8" />
    <path d="M4 12A8 8 0 0 1 17.5 6.2" />
    <path d="M17.5 2.5v3.7h-3.7M6.5 21.5v-3.7h3.7" />
  </Svg>
);

export const PumpIcon = ({ size = 28 }: P) => (
  <Svg size={size}>
    <path d="M12 17V4" />
    <path d="M6.5 9.5L12 4l5.5 5.5" />
    <rect x="4" y="19" width="16" height="3" rx="1.5" />
  </Svg>
);

export const LidIcon = ({ size = 28 }: P) => (
  <Svg size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 3.5V8.5M12 15.5v5M3.5 12h5M15.5 12h5" />
  </Svg>
);

export function DropIcon() {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true">
      <path
        d="M7 1C7 1 1.5 7.5 1.5 11.5a5.5 5.5 0 0 0 11 0C12.5 7.5 7 1 7 1z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Stars({
  size = 20,
  color = "#111",
}: {
  size?: number;
  color?: string;
}) {
  const style: CSSProperties = { color };
  return (
    <span className="stars" role="img" aria-label="5 out of 5 stars" style={style}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-6 3.1 1.3-6.6L2.4 8.9l6.7-.8L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export function GoogleLogo({ size = 28 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Google">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

// Simple CS mark. Swap for your real logo file in /public when ready.

import Image from "next/image";
import { site, phoneHref } from "../lib/site";

export default function Header() {
  return (
    <header>
      <div className="hdr">
        <a href="#top" className="brand" aria-label="CS Septic and Services, home">
          <Image
            src="/images/cs-logo.png"
            alt="CS Septic & Services"
            width={200}
            height={90}
            priority
            className="header-logo"
          />
        </a>

        <nav className="nav" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#how">How it works</a>
          <a href="#why">Why us</a>
          <a href="#reviews">Reviews</a>
        </nav>

        <a className="btn btn--hdr" href={phoneHref}>
          <PhoneIcon size={22} />
          <span className="btn-stack">
            <small>Call now</small>
            <strong>{site.phone}</strong>
          </span>
        </a>
      </div>
    </header>
  );
}

