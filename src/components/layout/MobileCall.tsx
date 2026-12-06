import { Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { site } from "../../config/site";

export function MobileCall() {
  const { t } = useTranslation();

  return (
    <a
      href={`tel:${site.phone.tel}`}
      aria-label={`${t("float.call")} ${site.phone.display}`}
      className="fixed bottom-5 start-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-glow/50 bg-night text-glow shadow-glow md:hidden"
    >
      <Phone className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
