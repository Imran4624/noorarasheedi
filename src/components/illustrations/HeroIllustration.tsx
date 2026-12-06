import { motion, useReducedMotion } from "framer-motion";
import { SceneFrame } from "./SceneFrame";

const panels = [
  { y: 0, fill: "#FFE3A3" },
  { y: 36, fill: "#F8FAFC" },
  { y: 72, fill: "#D7E8FF" },
  { y: 108, fill: "#FFB347" },
  { y: 144, fill: "#7DD3FC" },
];

export function HeroIllustration({ title }: { title: string }) {
  const reduce = useReducedMotion();

  return (
    <SceneFrame title={title} viewBox="0 0 640 760">
      {(ids) => (
        <g>
          <rect x="78" y="28" width="484" height="640" rx="6" fill="#17191E" />
          <rect x="78" y="250" width="484" height="70" fill="#24262C" />
          <rect x="118" y="64" width="404" height="168" rx="10" fill="#120E0C" />
          <ellipse cx="320" cy="148" rx="170" ry="62" fill="#FF7A1A" opacity="0.28" filter={`url(#${ids.glow})`} />
          <motion.g
            animate={reduce ? undefined : { opacity: [0.82, 1, 0.82] }}
            transition={reduce ? undefined : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <text
              x="320"
              y="122"
              textAnchor="middle"
              fill="#FFB066"
              fontFamily="Cairo, sans-serif"
              fontSize="32"
              fontWeight="800"
            >
              نوره الرشيدي
            </text>
            <text
              x="320"
              y="176"
              textAnchor="middle"
              fill="#FF7A1A"
              fontFamily="Cairo, sans-serif"
              fontSize="34"
              fontWeight="800"
            >
              للسباكة والكهرباء
            </text>
          </motion.g>

          <g transform="translate(92,92)">
            <rect width="18" height="36" rx="3" fill="#102418" />
            <rect x="4" y="4" width="10" height="12" rx="1" fill="#22C55E" />
            <rect x="4" y="20" width="10" height="10" rx="1" fill="#EF4444" opacity="0.9" />
          </g>
          <rect x="150" y="244" width="132" height="22" rx="3" fill="#0B1B38" />
          <text x="216" y="259" textAnchor="middle" fill="#9EC4FF" fontFamily="Inter, sans-serif" fontSize="11">
            CR:7033987160
          </text>

          {[230, 400].map((x, index) => (
            <g key={x}>
              <path d={`M${x} 268 v28`} stroke="#A1A1AA" strokeWidth="2" />
              <motion.circle
                cx={x}
                cy="312"
                r="15"
                fill="#FFF4D2"
                filter={`url(#${ids.glow})`}
                animate={reduce ? undefined : { opacity: [0.75, 1, 0.8, 1] }}
                transition={
                  reduce
                    ? undefined
                    : { duration: 2.4, repeat: Infinity, delay: index * 0.4, ease: "easeInOut" }
                }
              />
              <circle cx={x} cy="312" r="6" fill="#FFFFFF" />
            </g>
          ))}

          <rect x="126" y="348" width="388" height="28" rx="4" fill="#3A3E48" />
          {[0, 1, 2, 3].map((slat) => (
            <rect key={slat} x="132" y={384 + slat * 12} width="376" height="7" rx="2" fill="#4B5160" />
          ))}

          <rect x="126" y="436" width="388" height="196" fill="#2A2118" />
          <rect x="126" y="436" width="388" height="196" fill="#FF7A1A" opacity="0.08" />
          <rect x="146" y="456" width="150" height="16" rx="2" fill="#3F3428" />
          <rect x="146" y="480" width="170" height="16" rx="2" fill="#4A3B2C" />
          <rect x="146" y="504" width="120" height="16" rx="2" fill="#3F3428" />
          <rect x="150" y="546" width="90" height="64" rx="4" fill="#1C1917" />

          <g transform="translate(360,468)">
            <rect width="120" height="140" rx="8" fill="#1C1917" stroke="#3F3F46" />
            {panels.map((panel) => (
              <motion.circle
                key={panel.y}
                cx="60"
                cy={22 + panel.y * 0.72}
                r="14"
                fill={panel.fill}
                animate={reduce ? undefined : { opacity: [0.65, 1, 0.75] }}
                transition={
                  reduce
                    ? undefined
                    : { duration: 2.2, repeat: Infinity, delay: panel.y / 180, ease: "easeInOut" }
                }
              />
            ))}
          </g>

          <g transform="translate(300,500)">
            <path d="M20 8h34l8 18-8 48H20L12 26Z" fill={`url(#${ids.orange})`} />
            <path d="M30 10v60M18 30h48M20 48h44" stroke="#7C2D12" strokeWidth="2" opacity="0.4" />
          </g>

          <rect x="78" y="632" width="484" height="36" fill="#12141A" />
          {[0, 1, 2, 3, 4, 5].map((tile) => (
            <rect key={tile} x={40 + tile * 96} y="678" width="90" height="46" fill="#23262C" stroke="#12141A" />
          ))}
        </g>
      )}
    </SceneFrame>
  );
}
