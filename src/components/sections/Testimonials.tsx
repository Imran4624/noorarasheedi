import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

// Replace with real customer reviews
const reviewIds = ["t1", "t2", "t3"] as const;

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dir = i18n.dir() === "rtl" ? -1 : 1;
  const current = reviewIds[index] ?? "t1";

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % reviewIds.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const go = (step: number) => setIndex((value) => (value + step + reviewIds.length) % reviewIds.length);

  return (
    <Section id="testimonials" className="bg-coal" labelledBy="testimonials-title">
      <SectionHeading
        id="testimonials-title"
        eyebrow={t("testimonials.eyebrow")}
        title={t("testimonials.title")}
        subtitle={t("testimonials.subtitle")}
      />
      <div
        className="relative mx-auto max-w-3xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current}
            initial={reduce ? false : { opacity: 0, x: 24 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -24 * dir }}
            transition={{ duration: 0.35 }}
            className="rounded-card border border-steel bg-night px-6 py-8 sm:px-10"
          >
            <p className="font-display text-5xl leading-none text-glow" aria-hidden="true">
              “
            </p>
            <p className="mt-2 text-lg leading-[1.7] text-light rtl:text-xl rtl:leading-[1.9]">
              {t(`testimonials.items.${current}.quote`)}
            </p>
            <footer className="mt-6">
              <p className="font-semibold text-light">{t(`testimonials.items.${current}.name`)}</p>
              <p className="text-sm text-muted">{t(`testimonials.items.${current}.role`)}</p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-steel text-light"
            aria-label={t("testimonials.prev")}
            onClick={() => go(-1)}
          >
            <ChevronLeft className="h-5 w-5 rtl:scale-x-[-1]" />
          </button>
          <div className="flex gap-2">
            {reviewIds.map((id, dot) => (
              <button
                key={id}
                type="button"
                aria-label={t("testimonials.dot", { n: dot + 1 })}
                aria-current={dot === index ? "true" : undefined}
                onClick={() => setIndex(dot)}
                className={dot === index ? "h-2.5 w-6 rounded-full bg-glow" : "h-2.5 w-2.5 rounded-full bg-steel"}
              />
            ))}
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-steel text-light"
            aria-label={t("testimonials.next")}
            onClick={() => go(1)}
          >
            <ChevronRight className="h-5 w-5 rtl:scale-x-[-1]" />
          </button>
        </div>
      </div>
    </Section>
  );
}
