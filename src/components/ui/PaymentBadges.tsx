import { useTranslation } from "react-i18next";
import { site } from "../../config/site";

export function PaymentBadges({ className }: { className?: string }) {
  const { t } = useTranslation();

  return (
    <ul className={className ?? "flex flex-wrap gap-2"}>
      {site.payments.map((id) => {
        const label = t(`payments.${id}`);
        const width = Math.max(92, Math.round(label.length * 8.4 + 36));
        return (
          <li key={id}>
            <svg viewBox={`0 0 ${width} 36`} className="h-9" role="img" aria-label={label}>
              <rect width={width} height="36" rx="18" fill="#FFFFFF" stroke="#0B63CE" />
              <text
                x={width / 2}
                y="23"
                textAnchor="middle"
                fill="#0E2A4A"
                fontFamily="Cairo, Inter, sans-serif"
                fontSize="13"
                fontWeight="700"
              >
                {label}
              </text>
            </svg>
          </li>
        );
      })}
    </ul>
  );
}
