/**
 * Downloads royalty-free architecture/interior photos for the demo.
 * Sources: Unsplash + Pexels (free to use).
 *
 * Run: npm run download-images
 */
import fs from "fs";
import path from "path";

const root = path.join(process.cwd(), "public", "images");

const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=85&auto=format&fit=crop`;

const pexels = (id, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const assets = [
  ["hero/architecture-hero.jpg", unsplash("photo-1600210492486-724fe5c67fb0", 1920)],

  ["projects/villa-interior.jpg", unsplash("photo-1618221195710-dd6b41faaea6")],
  ["projects/villa-interior-1.jpg", unsplash("photo-1600607687939-ce8a6c25118c")],
  ["projects/villa-interior-2.jpg", pexels(1571460)],
  ["projects/villa-interior-3.jpg", pexels(1643383)],
  ["projects/villa-before.jpg", unsplash("photo-1503387762-592deb58ef4e")],
  ["projects/villa-after.jpg", unsplash("photo-1618221195710-dd6b41faaea6")],

  ["projects/modern-apartment.jpg", unsplash("photo-1600607687644-c7171b42498f")],
  ["projects/modern-apartment-1.jpg", pexels(1571453)],
  ["projects/modern-apartment-2.jpg", unsplash("photo-1600210492486-724fe5c67fb0")],
  ["projects/modern-apartment-3.jpg", pexels(276724)],

  ["projects/restaurant-design.jpg", unsplash("photo-1559339352-11d035aa65de")],
  ["projects/restaurant-design-1.jpg", pexels(259588)],
  ["projects/restaurant-design-2.jpg", pexels(1267320)],
  ["projects/restaurant-design-3.jpg", pexels(941864)],
  ["projects/restaurant-before.jpg", unsplash("photo-1517248135467-4c7edcad34c4")],
  ["projects/restaurant-after.jpg", unsplash("photo-1559339352-11d035aa65de")],

  ["projects/office-space.jpg", unsplash("photo-1497366216548-37526070297c")],
  ["projects/office-space-1.jpg", unsplash("photo-1497215842964-222b430dc094")],
  ["projects/office-space-2.jpg", pexels(37347)],
  ["projects/office-space-3.jpg", pexels(380769)],

  ["projects/retail-showroom.jpg", unsplash("photo-1441986300917-64674bd600d8")],
  ["projects/retail-showroom-1.jpg", pexels(1080721)],
  ["projects/retail-showroom-2.jpg", pexels(1571468)],
  ["projects/retail-showroom-3.jpg", pexels(1571459)],

  ["projects/landscape-concept.jpg", pexels(250698)],
  ["projects/landscape-concept-1.jpg", pexels(250698)],
  ["projects/landscape-concept-2.jpg", pexels(1457842)],
  ["projects/landscape-concept-3.jpg", pexels(113831)],

  ["projects/boutique-hotel.jpg", unsplash("photo-1611892440504-42a792e24d32")],
  ["projects/boutique-hotel-1.jpg", unsplash("photo-1631049307264-da0ec9d70304")],
  ["projects/boutique-hotel-2.jpg", unsplash("photo-1590490360182-c33d57733427")],

  ["projects/penthouse-suite.jpg", unsplash("photo-1600607687644-c7171b42498f")],
  ["projects/penthouse-suite-1.jpg", unsplash("photo-1600210492486-724fe5c67fb0")],
  ["projects/penthouse-suite-2.jpg", pexels(1571460)],

  ["materials/wood.jpg", unsplash("photo-1541123437800-1bb1317badc2", 1200)],
  ["materials/stone.jpg", unsplash("photo-1618005182384-a83a8bd57fbe", 1200)],
  ["materials/fabric.jpg", unsplash("photo-1558618666-fcd25c85cd64", 1200)],
  ["materials/metal.jpg", pexels(2724749)],
  ["materials/moodboard.jpg", pexels(1571458)],

  ["presentation/client-presentation.jpg", unsplash("photo-1497366216548-37526070297c", 1400)],
  ["presentation/before-after.jpg", pexels(1571463)],
];

function isRealJpeg(filePath) {
  if (!fs.existsSync(filePath)) return false;
  const stat = fs.statSync(filePath);
  if (stat.size < 5000) return false;
  const head = fs.readFileSync(filePath).subarray(0, 3);
  return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
}

function repairFakeJpegs() {
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".jpg") && !isRealJpeg(full)) {
        const base = entry.name.replace(/\.jpg$/, "");
        const parent = path.dirname(full);
        const candidates = [
          path.join(parent, `${base.replace(/-\d+$/, "")}-1.jpg`),
          path.join(parent, `${base.replace(/-\d+$/, "")}.jpg`),
          path.join(root, "hero/architecture-hero.jpg"),
        ];
        const source = candidates.find((c) => isRealJpeg(c));
        if (source) {
          fs.copyFileSync(source, full);
          console.log(`↳ repaired ${path.relative(root, full)} from ${path.relative(root, source)}`);
        } else {
          console.log(`  TODO: manually add ${path.relative(root, full)}`);
        }
      }
    }
  };
  walk(root);
}

async function download(relPath, url) {
  const dest = path.join(root, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  const res = await fetch(url, {
    headers: { "User-Agent": "AtelierForma-Demo/1.0" },
    redirect: "follow",
  });

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) {
    throw new Error(`file too small (${buf.length} bytes)`);
  }
  if (!(buf[0] === 0xff && buf[1] === 0xd8)) {
    throw new Error("not a valid JPEG");
  }

  fs.writeFileSync(dest, buf);
  console.log(`✓ ${relPath} (${Math.round(buf.length / 1024)} KB)`);
}

async function main() {
  console.log("Downloading demo images...\n");
  const failed = [];

  for (const [rel, url] of assets) {
    try {
      await download(rel, url);
    } catch (err) {
      console.error(`✗ ${rel}: ${err.message}`);
      failed.push(rel);
    }
  }

  if (failed.length) {
    console.log("\n--- Repair failed downloads from sibling images ---");
    repairFakeJpegs();
  }

  console.log("\n--- Verifying all .jpg files ---");
  repairFakeJpegs();

  console.log(`\nDone. ${assets.length} image paths configured.`);
}

main();
