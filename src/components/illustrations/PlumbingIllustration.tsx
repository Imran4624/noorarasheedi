import { motion, useReducedMotion } from "framer-motion";
import { SceneFrame } from "./SceneFrame";

export function PlumbingIllustration({ title }: { title: string }) {
  const reduce = useReducedMotion();

  return (
    <SceneFrame title={title}>
      {(ids) => (
        <g>
          <polygon points="90,305 300,200 300,78 90,183" fill="#22262E" />
          <polygon points="300,200 510,305 510,183 300,78" fill="#1B1E25" />
          <polygon points="90,305 300,200 510,305 300,410" fill="#16181D" />
          <polygon points="90,305 300,410 510,305" fill="#12141A" opacity="0.35" />
          <path d="M150 292 300 217 M210 322 360 247 M270 352 420 277" stroke="#2A2E36" strokeWidth="3" />
          <path d="M360 140 500 210 M360 175 500 245" stroke="#2A2E36" strokeWidth="2" />

          <g transform="translate(124,118)">
            <rect width="62" height="92" rx="9" fill="#2A2E36" stroke="#3D4452" />
            <rect x="8" y="10" width="46" height="24" rx="4" fill="#12141A" />
            <circle cx="22" cy="22" r="4" fill="#FF7A1A" />
            <circle cx="40" cy="22" r="4" fill="#22C55E" />
            <rect x="16" y="48" width="30" height="7" rx="2" fill={`url(#${ids.orange})`} />
            <path d="M31 92v22" stroke="#E7E5E4" strokeWidth="7" strokeLinecap="round" />
          </g>

          <path d="M155 232h92" stroke="#C4784A" strokeWidth="9" strokeLinecap="round" />
          <path d="M155 232h92" stroke="#E2A57A" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <circle cx="247" cy="232" r="7" fill="#E8C4A4" stroke="#8C5434" />
          <path d="M247 232v78" stroke="#E7E5E4" strokeWidth="9" strokeLinecap="round" />
          <circle cx="247" cy="268" r="11" fill="#16181D" stroke="#FF7A1A" strokeWidth="3" />
          <path d="M247 259v18M238 268h18" stroke="#FFB347" strokeWidth="2" strokeLinecap="round" />
          <circle cx="247" cy="310" r="7" fill="#D6D3D1" stroke="#78716C" />
          <path d="M247 310h78" stroke="#E7E5E4" strokeWidth="8" strokeLinecap="round" />

          <polygon points="286,286 412,232 512,286 386,340" fill="#343A46" />
          <polygon points="286,286 386,340 386,404 286,350" fill="#22262E" />
          <polygon points="386,340 512,286 512,350 386,404" fill="#2A2E36" />
          <path d="M318 318h52M318 338h40" stroke="#FF7A1A" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
          <ellipse cx="398" cy="286" rx="52" ry="22" fill="#12141A" />
          <ellipse cx="398" cy="282" rx="42" ry="15" fill="#D5DDE6" />
          <ellipse cx="390" cy="280" rx="16" ry="6" fill="#FFFFFF" opacity="0.45" />

          <path
            d="M398 268v-34h46"
            fill="none"
            stroke="#F5F7FA"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M444 234v10" stroke="#F5F7FA" strokeWidth="7" strokeLinecap="round" />
          <circle cx="444" cy="228" r="5" fill="#FFFFFF" />

          {[0, 1, 2].map((drop) => (
            <motion.circle
              key={drop}
              cx="444"
              r="3.1"
              fill="#7DD3FC"
              initial={false}
              animate={reduce ? { cy: 250, opacity: 0.8 } : { cy: [246, 292], opacity: [0, 1, 0] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 1.35, repeat: Infinity, delay: drop * 0.42, ease: "easeIn" }
              }
            />
          ))}

          <g transform="translate(430,300) rotate(-24)">
            <path d="M0 8h78" stroke="#C5CDD6" strokeWidth="7" strokeLinecap="round" />
            <path d="M-6 0h18v16H-6z" fill="#AEB8C4" />
            <path d="M-2 4h8v8H-2z" fill="#1A1D24" />
            <path d="M8 3h8v10H8z" fill="#8E99A6" />
          </g>

          <g transform="translate(168,300)">
            <rect width="18" height="34" rx="5" fill="#3BA9FF" opacity="0.85" />
            <rect y="30" width="18" height="8" rx="2" fill="#FFB347" />
          </g>
        </g>
      )}
    </SceneFrame>
  );
}
