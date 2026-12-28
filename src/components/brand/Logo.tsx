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
        <linearGradient id={gradientId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0877E6" />
          <stop offset="1" stopColor="#2F67D6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={light ? "#FFFFFF" : `url(#${gradientId})`} />
      <circle cx="32" cy="32" r="23" stroke={light ? "#0B63CE" : "#FFFFFF"} strokeOpacity="0.16" strokeWidth="1.5" />
      <path
        d="M15.5 28.5 32 14.8 48.5 28.5"
        stroke={light ? "#0B63CE" : "#FFFFFF"}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 27.5V49.2H43.5V27.5"
        stroke={light ? "#0B63CE" : "#FFFFFF"}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 25.5V49" stroke={light ? "#0B63CE" : "#FFFFFF"} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M24.5 49V40.2C24.5 37.2 27.1 34.7 30.1 34.7H33.9C36.9 34.7 39.5 37.2 39.5 40.2V49"
        stroke={light ? "#0B63CE" : "#FFFFFF"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M27.2 45.5H36.8" stroke={light ? "#0877E6" : "#66B5FF"} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M40.5 20.2 44.2 16.5M43.3 23 47 19.3"
        stroke={light ? "#0877E6" : "#66B5FF"}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="44.6" cy="17" r="4.2" stroke={light ? "#0877E6" : "#66B5FF"} strokeWidth="2.2" />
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
