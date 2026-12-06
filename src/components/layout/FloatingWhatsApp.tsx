import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { useLang } from "../../hooks/useLang";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { WhatsAppGlyph } from "../icons/WhatsAppGlyph";

export function FloatingWhatsApp() {
  const { t } = useTranslation();
  const lang = useLang();
  const href = buildWhatsAppUrl(t("hero.prefill", { name: site.shortName[lang] }));

  return (
    <div className="group fixed bottom-5 end-4 z-40 sm:end-6">
      <span className="pointer-events-none absolute end-full top-1/2 me-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-steel bg-coal px-3 py-1.5 text-sm text-light opacity-0 shadow-card transition group-hover:opacity-100 group-focus-within:opacity-100 md:block">
        {t("float.whatsapp")}
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("float.whatsapp")}
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-spark text-night shadow-glow"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-spark/40 motion-reduce:hidden" />
        <WhatsAppGlyph className="relative h-7 w-7" />
      </a>
    </div>
  );
}
