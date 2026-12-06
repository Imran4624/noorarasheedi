import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { useLang } from "../../hooks/useLang";
import { Logo } from "../brand/Logo";
import { PaymentBadges } from "../ui/PaymentBadges";

const quick = [
  ["home", "nav.home"],
  ["about", "nav.about"],
  ["why", "footer.why"],
  ["process", "footer.process"],
  ["gallery", "nav.gallery"],
  ["contact", "nav.contact"],
] as const;

const services = [
  ["services", "services.items.plumbing.title"],
  ["services", "services.items.electrical.title"],
  ["services", "services.items.tile.title"],
  ["services", "services.items.maintenance.title"],
] as const;

export function Footer() {
  const { t } = useTranslation();
  const lang = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-steel bg-coal">
      <div className="mx-auto grid w-full max-w-content gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo variant="full" lang={lang} />
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted rtl:leading-8">{t("footer.blurb")}</p>
        </div>
        <nav aria-label={t("footer.quick")}>
          <h2 className="font-display text-sm font-bold text-light">{t("footer.quick")}</h2>
          <ul className="mt-4 space-y-2">
            {quick.map(([id, key]) => (
              <li key={key}>
                <a href={`#${id}`} className="text-sm text-muted hover:text-glow">
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t("footer.services")}>
          <h2 className="font-display text-sm font-bold text-light">{t("footer.services")}</h2>
          <ul className="mt-4 space-y-2">
            {services.map(([id, key]) => (
              <li key={key}>
                <a href={`#${id}`} className="text-sm text-muted hover:text-glow">
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold text-light">{t("footer.contact")}</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a href={`tel:${site.phone.tel}`} className="hover:text-glow">
                <span dir="ltr">{site.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={site.phone.whatsapp} className="hover:text-glow" target="_blank" rel="noopener noreferrer">
                {t("contact.whatsapp")}
              </a>
            </li>
            <li>
              <a href={site.maps.link} className="hover:text-glow" target="_blank" rel="noopener noreferrer">
                {t("contact.openMaps")}
              </a>
            </li>
            <li>{site.hours.display[lang]}</li>
            <li>{t("footer.cr", { cr: site.cr })}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-content flex-col gap-4 px-4 pb-8 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-muted">{t("contact.paymentsLabel")}</p>
        <PaymentBadges />
        <p className="text-sm text-muted">{t("footer.rights", { year, name: site.shortName[lang] })}</p>
      </div>
    </footer>
  );
}
