import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { ServicePhoto, type ServicePhotoName } from "./ServicePhoto";

export type GalleryShot = {
  name: ServicePhotoName;
  alt: string;
};

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: GalleryShot[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const { t, i18n } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;
  useFocusTrap(open, ref, onClose);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      const rtl = i18n.dir() === "rtl";
      if (event.key === "ArrowRight") onIndex((index + (rtl ? -1 : 1) + images.length) % images.length);
      if (event.key === "ArrowLeft") onIndex((index + (rtl ? 1 : -1) + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i18n, images.length, index, onIndex]);

  if (index === null) return null;
  const shot = images[index];
  if (!shot) return null;

  const go = (step: number) => onIndex((index + step + images.length) % images.length);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={t("gallery.dialog")}
        className="relative flex w-full max-w-4xl flex-col"
      >
        <div className="mb-3 flex items-center justify-between gap-3 text-sm text-white/80">
          <p>{t("gallery.counter", { current: index + 1, total: images.length })}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white"
            aria-label={t("gallery.close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-hidden rounded-card border border-white/20 bg-ink">
          <ServicePhoto
            name={shot.name}
            alt={shot.alt}
            sizes="(min-width: 1024px) 896px, 100vw"
            priority
            className="max-h-[72vh] object-contain"
          />
        </div>
        <p className="mt-3 text-center text-sm text-white">{shot.alt}</p>
        <div className="mt-4 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white"
            aria-label={t("gallery.prev")}
          >
            <ChevronLeft className="h-5 w-5 rtl:scale-x-[-1]" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white"
            aria-label={t("gallery.next")}
          >
            <ChevronRight className="h-5 w-5 rtl:scale-x-[-1]" />
          </button>
        </div>
      </div>
      <button type="button" className="absolute inset-0 -z-10 cursor-default" aria-label={t("gallery.close")} onClick={onClose} />
    </div>
  );
}
