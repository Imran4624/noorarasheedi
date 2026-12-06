import type { ReactNode } from "react";

type IconProps = { className?: string };

function Stroke({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function FastResponseIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <circle cx="14" cy="16" r="8" {...stroke} />
      <path d="M14 12.5V16l2.4 1.6" {...stroke} />
      <path d="M22.5 8.5 25 6.2M23.2 12.2h3.2M22.2 6.8 24.6 8" {...stroke} />
    </Stroke>
  );
}

export function CertifiedIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <circle cx="16" cy="13" r="6.5" {...stroke} />
      <path d="m13.4 13.1 1.7 1.7 3.6-3.8" {...stroke} />
      <path d="m12.2 18.2-1.6 7.2L16 22.8l5.4 2.6-1.6-7.2" {...stroke} />
    </Stroke>
  );
}

export function GenuineIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M16 4.8 26 9.2v7.2c0 5.2-3.8 8.6-10 10.8C9.8 25 6 21.6 6 16.4V9.2L16 4.8Z" {...stroke} />
      <path d="m12.2 16.1 2.5 2.5 5.2-5.4" {...stroke} />
    </Stroke>
  );
}

export function FairPriceIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M8 22.5h16" {...stroke} />
      <path d="M16 6.5v3.2" {...stroke} />
      <path d="M10.5 12.2h11l-1.2 7.2a5.5 5.5 0 0 1-8.6 0l-1.2-7.2Z" {...stroke} />
      <path d="M12.2 15.2h7.6" {...stroke} />
    </Stroke>
  );
}

export function WeekSupportIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <rect x="6" y="7.5" width="20" height="18" rx="3" {...stroke} />
      <path d="M6 13h20M11 5.5v4M21 5.5v4" {...stroke} />
      <text x="16" y="23.5" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Cairo, Inter, sans-serif" fontWeight="700">
        7
      </text>
    </Stroke>
  );
}

export function WarrantyIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M16 4.5 26.5 8v6.8c0 6-4.2 9.6-10.5 12.2C9.7 24.4 5.5 20.8 5.5 14.8V8L16 4.5Z" {...stroke} />
      <path d="m12.2 16.2 2.4 2.4 5.3-5.6" {...stroke} />
    </Stroke>
  );
}
