/**
 * Downloads and optimises the editorial photography used across the site.
 * Sources are free-to-use Unsplash photographs, resized and converted to WebP.
 * Run with: node scripts/fetch-assets.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('public/images');

const assets = {
  // Editorial
  'hero.webp': ['photo-1669093369467-f1251a87f2d4', 2200, 1300, 82],
  'story-room.webp': ['photo-1703163015032-949f08e5fd8f', 1000, 1200, 78],
  'story-craft.webp': ['photo-1715115448498-aaeb37a8578a', 720, 860, 78],
  'story-fragrance.webp': ['photo-1608571423902-eed4a5ad8108', 560, 680, 78],
  'lifestyle.webp': ['photo-1765541268140-c40997e7a61b', 2200, 1240, 80],
  'journal-ritual.webp': ['photo-1636399271543-28d022b1353e', 1100, 760, 78],

  // Collections
  'collection-signature.webp': ['photo-1669093402590-45a215f3a8e4', 960, 1180, 78],
  'collection-floral.webp': ['photo-1676959137657-7e26409c6669', 880, 1080, 78],
  'collection-minimalist.webp': ['photo-1707839568483-9f1924d5f5de', 880, 1080, 78],
  'collection-gift.webp': ['photo-1769286145156-70a40fff80ec', 960, 1180, 78],

  // Signature Scents
  'p-vanilla-1.webp': ['photo-1602874801007-bd458bb1b8b6', 900, 1125, 78],
  'p-vanilla-2.webp': ['photo-1603006905003-be475563bc59', 900, 1125, 78],
  'p-vanilla-3.webp': ['photo-1608263153703-caa6b0fd7bc7', 900, 1125, 78],
  'p-oud-1.webp': ['photo-1580445206726-c6eace8e02e3', 900, 1125, 78],
  'p-oud-2.webp': ['photo-1668112037360-900ff60ef6f7', 900, 1125, 78],
  'p-oud-3.webp': ['photo-1607284235728-e0d256e519f9', 900, 1125, 78],
  'p-oud-4.webp': ['photo-1572726729207-a78d6feb18d7', 900, 1125, 78],
  'p-amber-2.webp': ['photo-1662820368409-19b31e11d639', 900, 1125, 78],
  'p-amber-3.webp': ['photo-1638467049316-f1877e344597', 900, 1125, 78],
  'p-amber-4.webp': ['photo-1694299782738-4aa23cb3922e', 900, 1125, 78],
  'p-fig-1.webp': ['photo-1724581703524-9c8c182be390', 900, 1125, 78],
  'p-fig-3.webp': ['photo-1668699009475-9e4bb3ac0de5', 900, 1125, 78],
  'p-fig-4.webp': ['photo-1595055258834-8290e4181590', 900, 1125, 78],

  // Floral Collection
  'p-rose-2.webp': ['photo-1637504521103-1b029f176be0', 900, 1125, 78],
  'p-rose-3.webp': ['photo-1619695662870-32c1e1c91142', 900, 1125, 78],
  'p-rose-4.webp': ['photo-1682764330940-5802113eaaa4', 900, 1125, 78],
  'p-peony-1.webp': ['photo-1619695662870-32c1e1c91142', 900, 1125, 78],
  'p-peony-2.webp': ['photo-1682764330940-5802113eaaa4', 900, 1125, 78],
  'p-peony-3.webp': ['photo-1602263820127-fe69086f3bfb', 900, 1125, 78],
  'p-peony-4.webp': ['photo-1637504521103-1b029f176be0', 900, 1125, 78],
  'p-gardenia-1.webp': ['photo-1773005695201-68b25ae975c0', 900, 1125, 78],
  'p-gardenia-2.webp': ['photo-1637504521103-1b029f176be0', 900, 1125, 78],
  'p-gardenia-3.webp': ['photo-1603006905003-be475563bc59', 900, 1125, 78],
  'p-hydrangea-1.webp': ['photo-1595679733716-e5d1bc847446', 900, 1125, 78],
  'p-hydrangea-2.webp': ['photo-1619695662870-32c1e1c91142', 900, 1125, 78],
  'p-hydrangea-3.webp': ['photo-1693567398116-da2a0e76c119', 900, 1125, 78],

  // Minimalist Collection
  'p-blanc-1.webp': ['photo-1619695663382-ba3916f2d79f', 900, 1125, 78],
  'p-blanc-2.webp': ['photo-1693567398116-da2a0e76c119', 900, 1125, 78],
  'p-blanc-3.webp': ['photo-1510028735437-476418ee352d', 900, 1125, 78],
  'p-blanc-4.webp': ['photo-1707839568443-912e7206c726', 900, 1125, 78],
  'p-linea-1.webp': ['photo-1611650135177-6c021294b72d', 900, 1125, 78],
  'p-linea-2.webp': ['photo-1649344164842-3196fd796ac0', 900, 1125, 78],
  'p-linea-3.webp': ['photo-1658915294986-ecae46200c99', 900, 1125, 78],
  'p-stone-2.webp': ['photo-1707839568443-912e7206c726', 900, 1125, 78],
  'p-stone-3.webp': ['photo-1634799588859-9b4f7cd8f7f8', 900, 1125, 78],
  'p-nordic-1.webp': ['photo-1593542468714-ac3ba4b38d43', 900, 1125, 78],
  'p-nordic-2.webp': ['photo-1634799588859-9b4f7cd8f7f8', 900, 1125, 78],
  'p-nordic-3.webp': ['photo-1707839568483-9f1924d5f5de', 900, 1125, 78],

  // Gift Collection
  'p-giftbox-1.webp': ['photo-1769286145156-70a40fff80ec', 900, 1125, 78],
  'p-giftbox-2.webp': ['photo-1646389097588-804e46e08797', 900, 1125, 78],
  'p-giftbox-3.webp': ['photo-1716625300695-f0cba776ee1f', 900, 1125, 78],
  'p-ritual-1.webp': ['photo-1716625300695-f0cba776ee1f', 900, 1125, 78],
  'p-ritual-2.webp': ['photo-1701312267578-ba8d09559f70', 900, 1125, 78],
  'p-ritual-3.webp': ['photo-1642773472991-9d5151fbd83c', 900, 1125, 78],
  'p-goldenhour-1.webp': ['photo-1646389097588-804e46e08797', 900, 1125, 78],
  'p-goldenhour-2.webp': ['photo-1701312267578-ba8d09559f70', 900, 1125, 78],
  'p-goldenhour-3.webp': ['photo-1638467049316-f1877e344597', 900, 1125, 78],
  'p-trio-1.webp': ['photo-1701312267578-ba8d09559f70', 900, 1125, 78],
  'p-trio-2.webp': ['photo-1716625300695-f0cba776ee1f', 900, 1125, 78],
  'p-trio-3.webp': ['photo-1572726729207-a78d6feb18d7', 900, 1125, 78],
  'p-trio-4.webp': ['photo-1602874801007-bd458bb1b8b6', 900, 1125, 78],
};

await fs.mkdir(OUT, { recursive: true });

const entries = Object.entries(assets);
const queue = [...entries];
let ok = 0;
let failed = 0;

async function worker() {
  while (queue.length) {
    const [file, [id, w, h, q]] = queue.shift();
    const url = `https://images.unsplash.com/${id}?fm=jpg&fit=crop&crop=entropy&w=${w}&h=${h}&q=88`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(45000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await sharp(buf).webp({ quality: q, effort: 5 }).toFile(path.join(OUT, file));
      ok += 1;
      console.log(`✓ ${file}`);
    } catch (err) {
      failed += 1;
      console.error(`✗ ${file} (${id}): ${err.message}`);
    }
  }
}

await Promise.all(Array.from({ length: 6 }, worker));
console.log(`\nDone: ${ok} optimised, ${failed} failed.`);
if (failed) process.exitCode = 1;
