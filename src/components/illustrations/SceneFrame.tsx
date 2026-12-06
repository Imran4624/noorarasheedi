import { useId, type ReactNode } from "react";

type SceneIds = {
  orange: string;
  glow: string;
  volt: string;
};

export function SceneFrame({
  title,
  viewBox = "0 0 640 480",
  children,
}: {
  title: string;
  viewBox?: string;
  children: (ids: SceneIds) => ReactNode;
}) {
  const uid = useId().replace(/:/g, "");
  const ids: SceneIds = {
    orange: `${uid}-orange`,
    glow: `${uid}-glow`,
    volt: `${uid}-volt`,
  };

  return (
    <svg viewBox={viewBox} role="img" aria-label={title} className="h-auto w-full">
      <defs>
        <pattern id={`${uid}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 H0 V24" fill="none" stroke="#2A2E36" strokeWidth="0.8" />
        </pattern>
        <radialGradient id={`${uid}-fade`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${uid}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${uid}-fade)`} />
        </mask>
        <linearGradient id={ids.orange} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FF7A1A" />
          <stop offset="1" stopColor="#FFB347" />
        </linearGradient>
        <linearGradient id={ids.volt} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#3BA9FF" />
          <stop offset="1" stopColor="#FF7A1A" />
        </linearGradient>
        <filter id={ids.glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#22262E" />
          <stop offset="1" stopColor="#14161B" />
        </linearGradient>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#2A2E36" />
          <stop offset="1" stopColor="#191C22" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" rx="28" fill="#101218" />
      <rect width="100%" height="100%" fill={`url(#${uid}-grid)`} mask={`url(#${uid}-mask)`} />
      {children(ids)}
    </svg>
  );
}
