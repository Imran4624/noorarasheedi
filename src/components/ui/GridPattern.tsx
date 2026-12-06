import { useId } from "react";
import { cn } from "../../lib/cn";

export function GridPattern({ className }: { className?: string }) {
  const raw = useId().replace(/:/g, "");
  const patternId = `gp-${raw}`;
  const fadeId = `gf-${raw}`;
  const maskId = `gm-${raw}`;

  return (
    <svg className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} aria-hidden="true">
      <defs>
        <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 H0 V24" fill="none" stroke="#C5D7EA" strokeWidth="1" />
        </pattern>
        <radialGradient id={fadeId} cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="white" stopOpacity="0.95" />
          <stop offset="70%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="100%" height="100%" fill={`url(#${fadeId})`} />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} mask={`url(#${maskId})`} />
    </svg>
  );
}
