import { BadgeCheck, ClipboardList, MessageCircle, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

const steps = [
  { id: "s1", icon: MessageCircle },
  { id: "s2", icon: ClipboardList },
  { id: "s3", icon: Wrench },
  { id: "s4", icon: BadgeCheck },
] as const;

export default function Process() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <Section id="process" className="bg-coal" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        eyebrow={t("process.eyebrow")}
        title={t("process.title")}
        subtitle={t("process.subtitle")}
      />
      <div className="relative">
        <div className="absolute bottom-6 start-6 top-6 w-px bg-steel md:hidden" aria-hidden="true" />
        <motion.div
          className="absolute bottom-6 start-6 top-6 w-px origin-top bg-gradient-to-b from-glow to-glow-2 md:hidden"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
        />
        <div className="absolute start-[12%] end-[12%] top-6 hidden h-px bg-steel md:block" aria-hidden="true" />
        <motion.div
          className="absolute start-[12%] end-[12%] top-6 hidden h-px origin-left bg-gradient-to-r from-glow to-glow-2 rtl:origin-right rtl:bg-gradient-to-l md:block"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
        />
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.id} delay={index * 0.08}>
                <article className="relative ps-16 md:ps-0 md:text-center">
                  <span className="absolute start-0 top-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-night font-display text-sm font-extrabold text-glow ring-2 ring-glow md:static">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-0 font-display text-sm font-bold text-glow md:mt-4">0{index + 1}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-light">{t(`process.steps.${step.id}.title`)}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted rtl:leading-8">{t(`process.steps.${step.id}.body`)}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
