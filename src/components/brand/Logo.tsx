import { useId } from "react";
import { site, type Lang } from "../../config/site";
import { cn } from "../../lib/cn";

type Tone = "brand" | "white";

function LogoMark({ tone, className }: { tone: Tone; className?: string }) {
  const gradientId = `nr-${useId().replace(/:/g, "")}`;
  const light = tone === "white";

  return (
    <svg viewBox="0 0 64 64" className={cn("h-11 w-11", className)} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="4" y1="2" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0B63CE" />
          <stop offset="1" stopColor="#3B8BFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={light ? "#FFFFFF" : `url(#${gradientId})`} />
      <path
        d="M17 26.5 32 13.5 47 26.5"
        fill="none"
        stroke={light ? "#0B1F38" : "#FFFFFF"}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 49c0 3.4 6.4 3.4 6.4 0 0-1.8-1.6-3-2.8-4.6V37.5H33.5l6.4-5.6-3.8 4.8H41l6.2-5.2"
        fill="none"
        stroke={light ? "#0B1F38" : "#FFFFFF"}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  variant = "full",
  lang,
  tone = "brand",
  className,
}: {
  variant?: "full" | "mark";
  lang: Lang;
  tone?: Tone;
  className?: string;
}) {
  if (variant === "mark") {
    return <LogoMark tone={tone} className={className} />;
  }

  const lockup = site.logo[lang];

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display text-[15px] font-extrabold tracking-wide",
            tone === "white" ? "text-white" : "text-light",
          )}
        >
          {lockup.wordmark}
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.12em] text-muted rtl:tracking-normal">
          {lockup.sub}
        </span>
      </span>
    </span>
  );
}
