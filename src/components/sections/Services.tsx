import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { useLang } from "../../hooks/useLang";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { ServicePhoto, type ServicePhotoName } from "../ui/ServicePhoto";

const items: { id: "plumbing" | "electrical" | "tile" | "maintenance"; main: ServicePhotoName; extra: ServicePhotoName }[] = [
  { id: "plumbing", main: "plumbing-2", extra: "plumbing-1" },
  { id: "electrical", main: "electrical-1", extra: "electrical-2" },
  { id: "tile", main: "tile-1", extra: "tile-2" },
  { id: "maintenance", main: "maintenance-1", extra: "maintenance-2" },
];

export default function Services() {
  const { t } = useTranslation();
  const lang = useLang();
  const reduce = useReducedMotion();

  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        eyebrow={t("services.eyebrow")}
        title={t("services.title")}
        subtitle={t("services.subtitle")}
      />
      <div className="space-y-8 lg:space-y-12">
        {items.map((item, index) => {
          const rawPoints = t(`services.items.${item.id}.points`, { returnObjects: true });
          const points = Array.isArray(rawPoints) ? rawPoints.filter((point) => typeof point === "string") : [];
          const title = t(`services.items.${item.id}.title`);
          const href = buildWhatsAppUrl(
            t("services.requestMessage", { name: site.shortName[lang], service: title }),
          );
          const swapped = index % 2 === 1;
          return (
            <Reveal key={item.id}>
              <article className="grid items-center gap-6 rounded-card border border-steel bg-white p-4 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-glow/50 hover:shadow-glow sm:p-6 lg:grid-cols-2 lg:gap-10">
                <motion.div
                  className={cn("grid grid-cols-5 gap-3", swapped && "lg:col-start-2 lg:row-start-1")}
                  whileHover={reduce ? undefined : { scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                >
                  <div className="col-span-3 overflow-hidden rounded-[18px] border border-steel">
                    <ServicePhoto
                      name={item.main}
                      alt={t(`services.items.${item.id}.photoAlt`)}
                      sizes="(min-width: 1024px) 360px, 60vw"
                      className="aspect-[4/5] sm:aspect-[4/3]"
                    />
                  </div>
                  <div className="col-span-2 overflow-hidden rounded-[18px] border border-steel">
                    <ServicePhoto
                      name={item.extra}
                      alt={t(`services.items.${item.id}.photo2Alt`)}
                      sizes="(min-width: 1024px) 200px, 32vw"
                      className="aspect-[3/5] sm:aspect-[3/4]"
                    />
                  </div>
                </motion.div>
                <div className={swapped ? "lg:col-start-1 lg:row-start-1" : undefined}>
                  <h3 className="font-display text-3xl font-extrabold text-light">{title}</h3>
                  <p className="mt-3 text-[17px] leading-[1.7] text-muted rtl:leading-[1.9]">
                    {t(`services.items.${item.id}.summary`)}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm leading-6 text-light rtl:leading-7">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-glow" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Button href={href} className="mt-6">
                    {t("services.request")}
                  </Button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
