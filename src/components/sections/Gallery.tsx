import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Lightbox } from "../ui/Lightbox";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { ServicePhoto, type ServicePhotoName } from "../ui/ServicePhoto";

const shots: { name: ServicePhotoName; key: string }[] = [
  { name: "plumbing-1", key: "plumbing1" },
  { name: "plumbing-2", key: "plumbing2" },
  { name: "electrical-1", key: "electrical1" },
  { name: "electrical-2", key: "electrical2" },
  { name: "tile-1", key: "tile1" },
  { name: "tile-2", key: "tile2" },
  { name: "maintenance-1", key: "maintenance1" },
  { name: "maintenance-2", key: "maintenance2" },
];

export default function Gallery() {
  const { t } = useTranslation();
  const [index, setIndex] = useState<number | null>(null);
  const onClose = useCallback(() => setIndex(null), []);
  const onIndex = useCallback((next: number) => setIndex(next), []);
  const images = shots.map((shot) => ({ name: shot.name, alt: t(`gallery.images.${shot.key}`) }));

  return (
    <Section id="gallery" labelledBy="gallery-title">
      <SectionHeading
        id="gallery-title"
        eyebrow={t("gallery.eyebrow")}
        title={t("gallery.title")}
        subtitle={t("gallery.subtitle")}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shots.map((shot, shotIndex) => (
          <Reveal key={shot.name} delay={(shotIndex % 4) * 0.05}>
            <button
              type="button"
              className="group relative w-full overflow-hidden rounded-card border border-steel text-start"
              onClick={() => setIndex(shotIndex)}
              aria-label={t("gallery.open", { label: t(`gallery.images.${shot.key}`) })}
            >
              <ServicePhoto
                name={shot.name}
                alt=""
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                className="aspect-[4/3] transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-sm text-white">
                {t(`gallery.images.${shot.key}`)}
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={onClose} onIndex={onIndex} />
    </Section>
  );
}
