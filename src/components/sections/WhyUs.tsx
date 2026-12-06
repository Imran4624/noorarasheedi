import { useTranslation } from "react-i18next";
import {
  CertifiedIcon,
  FairPriceIcon,
  FastResponseIcon,
  GenuineIcon,
  WarrantyIcon,
  WeekSupportIcon,
} from "../icons/FeatureIcons";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

const items = [
  { id: "fast", Icon: FastResponseIcon },
  { id: "certified", Icon: CertifiedIcon },
  { id: "genuine", Icon: GenuineIcon },
  { id: "pricing", Icon: FairPriceIcon },
  { id: "support", Icon: WeekSupportIcon },
  { id: "warranty", Icon: WarrantyIcon },
] as const;

export default function WhyUs() {
  const { t } = useTranslation();

  return (
    <Section id="why" labelledBy="why-title">
      <SectionHeading id="why-title" eyebrow={t("why.eyebrow")} title={t("why.title")} subtitle={t("why.subtitle")} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.06}>
            <article className="h-full rounded-card border border-steel bg-coal p-5 transition duration-300 hover:-translate-y-1 hover:border-glow/50 hover:shadow-glow">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-glow/10 text-glow">
                <item.Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-light">{t(`why.items.${item.id}.title`)}</h3>
              <p className="mt-2 text-sm leading-7 text-muted rtl:leading-8">{t(`why.items.${item.id}.body`)}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
