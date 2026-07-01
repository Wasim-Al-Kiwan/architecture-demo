import type { LocalizedString } from "@/lib/utils";
import { materialImage } from "@/lib/images";

export interface Material {
  id: string;
  name: LocalizedString;
  image: string;
}

export const materials: Material[] = [
  {
    id: "wood",
    name: { en: "Wood", ar: "خشب" },
    image: materialImage("wood"),
  },
  {
    id: "stone",
    name: { en: "Stone", ar: "حجر" },
    image: materialImage("stone"),
  },
  {
    id: "fabric",
    name: { en: "Fabric", ar: "قماش" },
    image: materialImage("fabric"),
  },
  {
    id: "metal",
    name: { en: "Metal", ar: "معدن" },
    image: materialImage("metal"),
  },
  {
    id: "neutral",
    name: { en: "Neutral Palette", ar: "لوحة محايدة" },
    image: materialImage("moodboard"),
  },
];
