import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { ServicePhoto } from "../ui/ServicePhoto";

const points = ["plumbing", "electrical", "tile", "care"] as const;

export default function About() {
  const { t } = useTranslation();

  return (
    <Section id="about" className="bg-coal" labelledBy="about-title">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="grid gap-4 sm:grid-cols-5">
          <div className="overflow-hidden rounded-card border border-steel sm:col-span-3">
            <ServicePhoto
              name="tile-1"
              alt={t("about.photo1Alt")}
              sizes="(min-width: 1024px) 420px, 90vw"
              className="aspect-[3/4]"
            />
          </div>
          <div className="flex flex-col gap-4 sm:col-span-2">
            <div className="rounded-card border border-glow/30 bg-white p-5 shadow-glow">
              <p className="font-display text-xl font-extrabold leading-snug text-light">{t("about.card")}</p>
            </div>
            <div className="overflow-hidden rounded-card border border-steel">
              <ServicePhoto
                name="tile-2"
                alt={t("about.photo2Alt")}
                sizes="(min-width: 1024px) 240px, 70vw"
                className="aspect-[4/5]"
              />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-sm font-semibold text-glow ltr:tracking-[0.22em] ltr:uppercase">{t("about.eyebrow")}</p>
          <h2 id="about-title" className="mt-3 font-display text-[2.25rem] font-extrabold leading-[1.2] text-light md:text-[2.75rem]">
            {t("about.title")}
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-muted rtl:text-lg rtl:leading-[1.9]">{t("about.body")}</p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-light">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-glow/10 text-glow">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-7 rtl:leading-8">{t(`about.points.${point}`)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
