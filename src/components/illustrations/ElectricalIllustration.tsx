import { motion, useReducedMotion } from "framer-motion";
import { SceneFrame } from "./SceneFrame";

const breakers = [
  { x: 18, y: 28, on: true, hot: false },
  { x: 58, y: 28, on: true, hot: true },
  { x: 98, y: 28, on: false, hot: false },
  { x: 138, y: 28, on: true, hot: false },
  { x: 18, y: 92, on: true, hot: false },
  { x: 58, y: 92, on: true, hot: false },
  { x: 98, y: 92, on: true, hot: false },
  { x: 138, y: 92, on: false, hot: false },
];

export function ElectricalIllustration({ title }: { title: string }) {
  const reduce = useReducedMotion();

  return (
    <SceneFrame title={title}>
      {(ids) => (
        <g>
          <rect x="48" y="36" width="544" height="300" rx="16" fill="#171A20" />
          <motion.g
            filter={`url(#${ids.glow})`}
            animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
            transition={reduce ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="188" y="52" width="230" height="36" rx="8" fill="#F8F4EC" />
            <rect x="198" y="60" width="210" height="20" rx="4" fill="#FFF8E6" />
          </motion.g>
          <path d="M303 88v26" stroke="#D6D3D1" strokeWidth="4" />

          <g transform="translate(64,118)">
            <rect width="196" height="230" rx="12" fill="#14171C" stroke="#3A4150" strokeWidth="2" />
            <path d="M196 16h78l16 198H196Z" fill="#242830" stroke="#3A4150" />
            <path d="M214 40h48M214 70h40M220 150h36" stroke="#FF7A1A" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
            {breakers.map((breaker) => (
              <g key={`${breaker.x}-${breaker.y}`}>
                <rect x={breaker.x} y={breaker.y} width="32" height="52" rx="4" fill="#22262E" stroke="#3A4150" />
                <rect
                  x={breaker.x + 10}
                  y={breaker.on ? breaker.y + 8 : breaker.y + 26}
                  width="12"
                  height="16"
                  rx="2"
                  fill={breaker.hot ? "#FF7A1A" : breaker.on ? "#22C55E" : "#71717A"}
                />
              </g>
            ))}
            <rect x="18" y="164" width="152" height="46" rx="6" fill="#101218" />
            <circle cx="40" cy="187" r="6" fill="#8B5A2B" />
            <circle cx="70" cy="187" r="6" fill="#3BA9FF" />
            <circle cx="100" cy="187" r="6" fill="#22C55E" />
            <circle cx="130" cy="187" r="6" fill="#FFB347" />
          </g>

          <path d="M150 360c70 50 180 10 300-40" fill="none" stroke="#8B5A2B" strokeWidth="5" strokeLinecap="round" />
          <path d="M160 372c70 54 190 16 320-28" fill="none" stroke="#3BA9FF" strokeWidth="5" strokeLinecap="round" />
          <path d="M170 382c80 50 180 20 330-18" fill="none" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M170 382c80 50 180 20 330-18"
            fill="none"
            stroke="#FFB347"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="10 12"
          />

          <g transform="translate(470,150)">
            <rect width="58" height="72" rx="8" fill="#F3F1EC" />
            <rect x="21" y="16" width="16" height="30" rx="3" fill={`url(#${ids.orange})`} />
          </g>
          <g transform="translate(456,250)">
            <rect width="96" height="78" rx="10" fill="#F3F1EC" />
            <circle cx="34" cy="34" r="8" fill="#1A1D24" />
            <circle cx="62" cy="34" r="8" fill="#1A1D24" />
            <rect x="42" y="52" width="12" height="14" rx="2" fill="#C4B8A8" />
          </g>

          <motion.g
            filter={`url(#${ids.glow})`}
            animate={reduce ? undefined : { opacity: [0.35, 1, 0.35], scale: [0.92, 1.06, 0.92] }}
            transition={reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "292px", originY: "118px" }}
          >
            <path d="M300 78 278 112h18l-16 28 40-40h-20l16-22Z" fill={`url(#${ids.volt})`} />
          </motion.g>

          <g transform="translate(250,392) rotate(-8)">
            <rect width="132" height="70" rx="10" fill="#16181D" stroke="#3A4150" />
            <rect x="12" y="12" width="70" height="28" rx="4" fill="#071821" />
            <text x="20" y="32" fill="#3BA9FF" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700">
              230
            </text>
            <circle cx="104" cy="28" r="12" fill="#22262E" stroke="#FF7A1A" strokeWidth="3" />
            <path d="M104 70c20 16 40 8 52-6" fill="none" stroke="#EF4444" strokeWidth="3" />
            <path d="M28 70c-24 18-40 8-48-2" fill="none" stroke="#18181B" strokeWidth="3" />
          </g>
        </g>
      )}
    </SceneFrame>
  );
}
