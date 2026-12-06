import { motion, useReducedMotion } from "framer-motion";
import { SceneFrame } from "./SceneFrame";

export function MaintenanceIllustration({ title }: { title: string }) {
  const reduce = useReducedMotion();

  return (
    <SceneFrame title={title}>
      {(ids) => (
        <g>
          <polygon points="120,118 500,118 470,92 150,92" fill="#14120F" />
          <rect x="150" y="118" width="320" height="250" fill="#2A2724" />
          <rect x="150" y="118" width="320" height="16" fill="#3C362F" />
          <rect x="176" y="156" width="92" height="72" rx="4" fill="#101820" stroke="#C4A574" />
          <path d="M222 156v72M176 192h92" stroke="#C4A574" strokeWidth="3" />
          <rect x="180" y="160" width="38" height="28" fill="#FFB347" opacity="0.28" />
          <rect x="196" y="250" width="92" height="52" rx="6" fill="#E6EBF0" />
          <rect x="204" y="260" width="76" height="8" rx="2" fill="#2A2E36" />
          <rect x="204" y="274" width="76" height="6" rx="2" fill="#3BA9FF" opacity="0.75" />
          <rect x="204" y="286" width="76" height="6" rx="2" fill="#2A2E36" />
          <rect x="330" y="230" width="78" height="138" rx="3" fill="#4A2E22" />
          <circle cx="392" cy="302" r="4" fill="#FFB347" />
          <rect x="430" y="150" width="40" height="150" fill="#E7E2DA" />
          <rect x="430" y="150" width="16" height="150" fill={`url(#${ids.orange})`} opacity="0.9" />

          <motion.g
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={reduce ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="454" y="168" width="22" height="48" rx="5" fill={`url(#${ids.orange})`} />
            <path d="M465 216v46" stroke="#D4D4D8" strokeWidth="4" strokeLinecap="round" />
            <path d="M452 262h28" stroke="#A1A1AA" strokeWidth="5" strokeLinecap="round" />
          </motion.g>

          <g stroke="#D6D3D1" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M96 250 150 214" />
            <path d="M108 300 162 264" />
            <path d="M118 350 176 310" />
            <path d="M128 400 188 356" />
            <path d="M104 262 120 338" />
            <path d="M142 230 176 372" />
          </g>

          {[0, 1, 2, 3, 4].map((tile) => (
            <rect
              key={tile}
              x={188 + tile * 46}
              y={382}
              width="40"
              height="28"
              rx="2"
              fill={tile === 3 ? "#D6D3D1" : "#8A8178"}
              stroke="#2A2E36"
              transform={tile === 3 ? "rotate(-8 208 396)" : undefined}
            />
          ))}
          <path d="M330 392h36" stroke="#A8A29E" strokeWidth="3" strokeDasharray="3 3" />

          <g transform="translate(500,360) rotate(-20)">
            <rect x="0" y="10" width="78" height="22" rx="6" fill="#FF7A1A" />
            <rect x="58" y="6" width="28" height="30" rx="4" fill="#2A2E36" />
            <circle cx="86" cy="21" r="6" fill="#D4D4D8" />
          </g>

          <g transform="translate(78,360)">
            <path d="M28 8c14 0 22 10 22 22v8H6v-8C6 18 14 8 28 8Z" fill="#FFB347" />
            <path d="M16 30h24v8H16z" fill="#F5F5F4" />
            <path d="M22 16h4M30 16h4" stroke="#1A1D24" strokeWidth="2" strokeLinecap="round" />
          </g>

          <g transform="translate(520,300)">
            <path d="M8 8h36l8 16-8 40H8L0 24Z" fill={`url(#${ids.orange})`} />
            <path d="M18 8v56M8 28h44M10 44h40" stroke="#7C2D12" strokeWidth="2" opacity="0.45" />
          </g>
        </g>
      )}
    </SceneFrame>
  );
}
