import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images/services");
const files = [
  "hero.jpg",
  "plumbing-1.jpg",
  "plumbing-2.jpg",
  "electrical-1.jpg",
  "electrical-2.jpg",
  "tile-1.jpg",
  "tile-2.jpg",
  "maintenance-1.jpg",
  "maintenance-2.jpg",
];

await mkdir(dir, { recursive: true });

for (const file of files) {
  const input = path.join(dir, file);
  const meta = await sharp(input).metadata();
  const sourceWidth = meta.width ?? 0;
  const base = file.replace(/\.jpe?g$/i, "");
  const widths = [...new Set([480, 960, 1600, sourceWidth].filter((width) => width > 0 && width <= sourceWidth))].sort(
    (a, b) => a - b,
  );

  for (const width of widths) {
    const resized = () => sharp(input).rotate().resize({ width, withoutEnlargement: true });
    await resized().webp({ quality: 78 }).toFile(path.join(dir, `${base}-${width}.webp`));
    await resized().avif({ quality: 50, effort: 4 }).toFile(path.join(dir, `${base}-${width}.avif`));
    if (width === 960) {
      await resized().jpeg({ quality: 76, mozjpeg: true }).toFile(path.join(dir, `${base}-${width}.jpg`));
    }
  }

  console.log(`${base}: ${widths.join(", ")} (source ${sourceWidth}px, no upscaling)`);
}
