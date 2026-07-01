/**
 * Central image paths for the demo (.jpg).
 * SVG fallbacks in the same folders are used only when a .jpg fails to load.
 */
export const images = {
  hero: "/images/hero/architecture-hero.jpg",
  presentation: {
    client: "/images/presentation/client-presentation.jpg",
    beforeAfter: "/images/presentation/before-after.jpg",
  },
} as const;

/** Cover / card thumbnail */
export function projectCover(slug: string): string {
  return `/images/projects/${slug}.jpg`;
}

/** Hero on project detail page */
export function projectHero(slug: string): string {
  return `/images/projects/${slug}.jpg`;
}

/** Gallery image by index (1-based) */
export function projectGalleryImage(slug: string, index: number): string {
  return `/images/projects/${slug}-${index}.jpg`;
}

export function projectBefore(slug: string): string {
  if (slug.includes("villa")) return "/images/projects/villa-before.jpg";
  if (slug.includes("restaurant")) return "/images/projects/restaurant-before.jpg";
  return `/images/projects/${slug}-before.jpg`;
}

export function projectAfter(slug: string): string {
  if (slug.includes("villa")) return "/images/projects/villa-after.jpg";
  if (slug.includes("restaurant")) return "/images/projects/restaurant-after.jpg";
  return `/images/projects/${slug}-after.jpg`;
}

export function materialImage(name: string): string {
  return `/images/materials/${name}.jpg`;
}

export function imageFallbackSrc(src: string): string | null {
  if (src.endsWith(".jpg")) {
    return src.replace(/\.jpg$/i, ".svg");
  }
  return null;
}

export function imageCandidates(src: string): string[] {
  if (!src) return [];
  const fallback = imageFallbackSrc(src);
  return fallback ? [src, fallback] : [src];
}
