import fs from "node:fs";
import path from "node:path";
import { showPlaceholders } from "./site";

const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Show empty inline photo slots as illustrated placeholders when placeholders are enabled.
 * In production without real photos, empty inline slots are omitted while hero placeholders still render.
 */
export const showEmptyImageSlots = showPlaceholders;

/** "hero-table-mountain.webp" -> "Table mountain", "1-bo-kaap-houses.webp" -> "Bo kaap houses" */
function altFromFile(file: string) {
  const words = file
    .replace(/\.[^.]+$/, "")
    .replace(/^(hero|\d+)[-_ ]*/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : undefined;
}

/**
 * Reads public/images/explore/<slug>/ at build time.
 *  - a file whose name starts with "hero" (e.g. hero-table-mountain.webp) is the hero image
 *  - numbered/remaining image files (e.g. 1-bo-kaap.webp, 2-penguins.webp) become inline images in filename order
 */
export function getArticleImages(slug: string) {
  const dir = path.join(process.cwd(), "public", "images", "explore", slug);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).filter((f) => IMAGE_FILE.test(f)).sort();
  } catch {
    /* folder missing: placeholders are shown */
  }
  const heroFile = files.find((f) => /^hero([-_.\s]|$)/i.test(f));
  const url = (f: string) => `/images/explore/${slug}/${encodeURIComponent(f)}`;
  return {
    hero: heroFile ? url(heroFile) : undefined,
    heroAlt: heroFile ? altFromFile(heroFile) : undefined,
    inline: files
      .filter((f) => f !== heroFile)
      .map((f) => ({ src: url(f), alt: altFromFile(f) })),
  };
}
