// Lager kortbildet og delingsbildet til artikkelen om Floyd (/artikler/floyd-ai-assistent/):
// Floyd i Korall-sirkelen på Skog, slik han står på /tjenester/ai/ (`FloydFigur`).
// Sirkelen er skåret av nederst, og Floyd står på kanten.
//
//   node scripts/make-floyd-artikkelbilde.mjs
//
// Kjøres bare når Floyd får ny form (etter scripts/make-floyd.mjs).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const rot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const floydSvg = fs.readFileSync(path.join(rot, 'public/floyd/floyd.svg'));
const SKOG = '#17292A';
const KORALL = '#F2905A';

async function lag({ bredde, hoyde, sirkel, fil, format }) {
  // Som i FloydFigur: 82 % av sirkelen synlig, Floyd 54 % av sirkelens bredde.
  const synlig = Math.round(sirkel * 0.82);
  const topp = hoyde - synlig;
  const venstre = Math.round((bredde - sirkel) / 2);
  const bakgrunn = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${bredde}" height="${hoyde}">
      <rect width="100%" height="100%" fill="${SKOG}"/>
      <circle cx="${venstre + sirkel / 2}" cy="${topp + sirkel / 2}" r="${sirkel / 2}" fill="${KORALL}"/>
    </svg>`,
  );
  const floydBredde = Math.round(sirkel * 0.54);
  const figur = await sharp(floydSvg, { density: 600 }).resize({ width: floydBredde }).png().toBuffer();
  const { height: figurHoyde } = await sharp(figur).metadata();
  let bilde = sharp(bakgrunn).composite([
    { input: figur, left: Math.round((bredde - floydBredde) / 2), top: hoyde - figurHoyde },
  ]);
  bilde = format === 'png' ? bilde.png() : bilde.webp({ quality: 86 });
  await bilde.toFile(path.join(rot, fil));
  console.log(`${fil} (${bredde}×${hoyde})`);
}

await lag({ bredde: 1600, hoyde: 900, sirkel: 960, fil: 'public/header/topp-floyd-ai-assistent.webp', format: 'webp' });
await lag({ bredde: 1200, hoyde: 630, sirkel: 690, fil: 'public/floyd/deling-floyd.png', format: 'png' });
