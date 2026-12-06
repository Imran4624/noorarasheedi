import { cn } from "../../lib/cn";

export const servicePhotos = {
  hero: { width: 1800, height: 1194 },
  "plumbing-1": { width: 1600, height: 1067 },
  "plumbing-2": { width: 1600, height: 1200 },
  "electrical-1": { width: 1600, height: 1068 },
  "electrical-2": { width: 1600, height: 1067 },
  "tile-1": { width: 1600, height: 1067 },
  "tile-2": { width: 1600, height: 1118 },
  "maintenance-1": { width: 1600, height: 1067 },
  "maintenance-2": { width: 1600, height: 1088 },
} as const;

export type ServicePhotoName = keyof typeof servicePhotos;

export function ServicePhoto({
  name,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: {
  name: ServicePhotoName;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const meta = servicePhotos[name];
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`/images/services/${name}-960.webp 960w, /images/services/${name}-1600.webp 1600w`}
        sizes={sizes}
      />
      <img
        src={`/images/services/${name}.jpg`}
        alt={alt}
        width={meta.width}
        height={meta.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={cn("h-full w-full object-cover", className)}
      />
    </picture>
  );
}
