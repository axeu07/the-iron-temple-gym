/** Option 3 · CSS background URLs from the image manifest (for the isometric slabs). */
import { images } from "@/lib/media";

/** The smallest WebP rendition at least `min` px wide (or the largest available). */
export function imgUrl(id: string, min = 800) {
  const img = images[id];
  if (!img) return undefined;
  const w = img.widths.find((x) => x >= min) ?? img.widths[img.widths.length - 1];
  return `${img.base}-${w}.webp`;
}
