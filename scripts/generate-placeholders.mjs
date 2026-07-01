/**
 * Generates premium SVG placeholder images for the demo.
 * Writes both .svg (display fallback) and .jpg (expected path) for each asset.
 * Replace .jpg files with real photos when available.
 */
import fs from "fs";
import path from "path";

const root = path.join(process.cwd(), "public", "images");

function svg(label, variant = "default") {
  const palettes = {
    default: ["#141410", "#1e1c18", "#c7a76c"],
    warm: ["#16140f", "#2a2318", "#d4b87a"],
    cool: ["#101214", "#1a1e22", "#9c9c92"],
    earth: ["#141210", "#242018", "#a08850"],
    stone: ["#121210", "#1c1c1a", "#8a8478"],
  };
  const [c1, c2, accent] = palettes[variant] || palettes.default;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="55%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c1}"/>
    </linearGradient>
    <linearGradient id="glow" x1="70%" y1="20%" x2="30%" y2="80%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <rect width="1600" height="1000" fill="url(#glow)"/>
  <line x1="0" y1="700" x2="1600" y2="700" stroke="${accent}" stroke-width="1" opacity="0.2"/>
  <line x1="533" y1="0" x2="533" y2="1000" stroke="${accent}" stroke-width="0.5" opacity="0.1"/>
  <line x1="1066" y1="0" x2="1066" y2="1000" stroke="${accent}" stroke-width="0.5" opacity="0.1"/>
  <rect x="320" y="200" width="960" height="560" fill="none" stroke="${accent}" stroke-width="1" opacity="0.25"/>
  <text x="800" y="520" text-anchor="middle" fill="${accent}" fill-opacity="0.5" font-family="Georgia, serif" font-size="28" letter-spacing="6">${label}</text>
</svg>`;
}

function writeBoth(basePath, content) {
  const svgPath = basePath.endsWith(".jpg")
    ? basePath.replace(/\.jpg$/, ".svg")
    : `${basePath}.svg`;
  const jpgPath = basePath.endsWith(".jpg")
    ? basePath
    : `${basePath}.jpg`;

  for (const rel of [svgPath, jpgPath]) {
    const full = path.join(root, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, "utf8");
  }
}

const projects = [
  { slug: "villa-interior", label: "VILLA INTERIOR", variant: "warm", extras: 4 },
  { slug: "modern-apartment", label: "MODERN APT", variant: "cool", extras: 3 },
  { slug: "restaurant-design", label: "RESTAURANT", variant: "earth", extras: 3 },
  { slug: "office-space", label: "OFFICE", variant: "cool", extras: 3 },
  { slug: "retail-showroom", label: "RETAIL", variant: "warm", extras: 3 },
  { slug: "landscape-concept", label: "LANDSCAPE", variant: "earth", extras: 3 },
  { slug: "boutique-hotel", label: "BOUTIQUE", variant: "stone", extras: 2 },
  { slug: "penthouse-suite", label: "PENTHOUSE", variant: "cool", extras: 2 },
];

writeBoth("hero/architecture-hero.jpg", svg("ATELIER FORMA", "warm"));

for (const p of projects) {
  writeBoth(`projects/${p.slug}.jpg`, svg(p.label, p.variant));
  for (let i = 2; i <= p.extras; i++) {
    writeBoth(`projects/${p.slug}-${i}.jpg`, svg(p.label, p.variant));
  }
}

writeBoth("projects/villa-before.jpg", svg("BEFORE", "stone"));
writeBoth("projects/villa-after.jpg", svg("AFTER", "warm"));
writeBoth("projects/restaurant-before.jpg", svg("BEFORE", "stone"));
writeBoth("projects/restaurant-after.jpg", svg("AFTER", "warm"));

for (const [file, label, variant] of [
  ["wood", "WOOD", "earth"],
  ["stone", "STONE", "stone"],
  ["fabric", "FABRIC", "warm"],
  ["metal", "METAL", "cool"],
  ["moodboard", "MOODBOARD", "warm"],
]) {
  writeBoth(`materials/${file}.jpg`, svg(label, variant));
}

writeBoth("presentation/client-presentation.jpg", svg("PRESENTATION", "warm"));
writeBoth("presentation/before-after.jpg", svg("BEFORE / AFTER", "earth"));

console.log("Placeholder images generated (.jpg + .svg).");
