import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { useCountUp } from "../../hooks/useCountUp";
import { useLang } from "../../hooks/useLang";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { WhatsAppGlyph } from "../icons/WhatsAppGlyph";
import { Button } from "../ui/Button";
import { GridPattern } from "../ui/GridPattern";
import { Reveal } from "../ui/Reveal";
import { ServicePhoto } from "../ui/ServicePhoto";

function useSeen() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, seen };
}

export default function Hero() {
  const { t } = useTranslation();
  const lang = useLang();
  const { ref, seen } = useSeen();
  const services = useCountUp(4, seen);
  const days = useCountUp(7, seen, 700);
  const whatsapp = buildWhatsAppUrl(t("hero.prefill", { name: site.shortName[lang] }));
  const locale = lang === "ar" ? "ar-SA" : "en-US";

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32" aria-labelledby="hero-title">
      <GridPattern />
      <div className="pointer-events-none absolute -top-10 start-[-4rem] h-72 w-72 rounded-full bg-glow/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 end-0 h-64 w-64 rounded-full bg-glow-2/20 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-content items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
        <Reveal>
          <p className="inline-flex max-w-full items-center rounded-full border border-glow/25 bg-glow/10 px-3 py-1 text-xs font-semibold text-glow sm:text-sm">
            {t("hero.badge", { cr: site.cr })}
          </p>
          <h1 id="hero-title" className="text-neon mt-5 font-display text-[2.35rem] font-extrabold leading-[1.15] sm:text-[2.6rem] lg:text-[3.6rem] lg:leading-[1.12] xl:text-[4rem]">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-muted rtl:text-lg rtl:leading-[1.9]">
            {t("hero.subtitle")}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button variant="whatsapp" href={whatsapp}>
              <WhatsAppGlyph className="h-5 w-5" />
              {t("hero.whatsapp")}
            </Button>
            <Button variant="ghost" href={`tel:${site.phone.tel}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t("hero.call")} <span dir="ltr">{site.phone.display}</span>
            </Button>
          </div>
          <div ref={ref} className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
            <Stat value={services.toLocaleString(locale)} label={t("hero.stats.services")} />
            <Stat value={t("hero.stats.responseValue")} label={t("hero.stats.response")} />
            <Stat value={days.toLocaleString(locale)} label={t("hero.stats.days")} />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="relative mx-auto w-full max-w-xl">
          <div className="overflow-hidden rounded-card border border-steel bg-white shadow-card">
            <ServicePhoto
              name="hero"
              alt={t("hero.photoAlt")}
              sizes="(min-width: 1024px) 560px, 92vw"
              priority
              className="aspect-[4/3]"
            />
          </div>
          <figure className="relative z-10 mx-auto -mt-10 w-[58%] max-w-[240px] -rotate-3 overflow-hidden rounded-card border-4 border-white shadow-glow rtl:rotate-3 sm:absolute sm:bottom-6 sm:start-[-1.5rem] sm:mx-0 sm:mt-0 sm:w-[46%]">
            <ServicePhoto
              name="plumbing-1"
              alt={t("services.items.plumbing.photoAlt")}
              sizes="240px"
              className="aspect-[4/5]"
            />
            <figcaption className="sr-only">{t("hero.photoCaption")}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-card border border-steel bg-white px-2 py-3 text-center shadow-card sm:px-3">
      <p className="font-display text-lg font-extrabold text-glow tabular-nums sm:text-2xl">{value}</p>
      <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">{label}</p>
    </div>
  );
}
