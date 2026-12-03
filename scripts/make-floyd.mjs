#!/usr/bin/env node
// Floyd-figuren til nettstedet: brand_assets/floyd/*.png → public/floyd/*.webp.
// Kildene er figuren fra salgspresentasjonen «Floyd som produkt» (des. 2026).
// Høylyset i øynene er rent hvitt i kilden og farges Sand (#F8F6F1), fordi
// nettstedet ikke bruker rent hvitt. Mellomrommene mellom hode, kropp, armer og
// bein er gjennomsiktige, så de får fargen til flaten bak.
// Kjøres bare når kildene endres: node scripts/make-floyd.mjs
import { mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KILDE = join(ROOT, 'brand_assets', 'floyd');
const MAL = join(ROOT, 'public', 'floyd');
const SAND = [0xf8, 0xf6, 0xf1];

// Hele figuren vises inntil ca. 300 px bred, hodet inntil ca. 56 px.
const filer = [
  { inn: 'floyd.png', ut: 'floyd.webp', bredde: 640 },
  { inn: 'floyd-hode.png', ut: 'floyd-hode.webp', bredde: 168 },
];

await mkdir(MAL, { recursive: true });
for (const { inn, ut, bredde } of filer) {
  const { data, info } = await sharp(join(KILDE, inn))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    // Nesten hvitt (høylyset og kantene rundt det) blir Sand.
    if (Math.min(r, g, b) > 200) {
      const t = (Math.min(r, g, b) - 200) / 55;
      data[i] = Math.round(r + (SAND[0] - r) * t);
      data[i + 1] = Math.round(g + (SAND[1] - g) * t);
      data[i + 2] = Math.round(b + (SAND[2] - b) * t);
    }
  }
  const resultat = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .resize({ width: bredde })
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(join(MAL, ut));
  console.log(`make-floyd: ${ut} ${resultat.width}×${resultat.height}, ${Math.round(resultat.size / 1024)} kB`);
}
