// Tegner Floyd til nettstedet fra Floyd-appens egne mål (repoet flyd-dev/floyd-almighty).
//
//   node scripts/make-floyd.mjs ../floyd-almighty
//
// Floyd er tegnet i kode i appen (packages/frontend/src/floyd/ og components/floydForm.ts): flat, i Flyd-teal med
// mageflekk i Mint og ansikt i Skog, og med en smal luft mellom hodet, kroppen og lemmene. Skriptet setter sammen
// den samme tegningen som `FloydFigur` og `FloydAvatar` i appen (components/Floyd.tsx der), med fargene som verdier,
// og skriver to SVG-er:
//
//   public/floyd/floyd.svg       hele figuren midt i hilsenen (høyre arm løftet), som introduksjonen i appen
//   public/floyd/floyd-hode.svg  bare hodet, med avatarens større ansikt
//
// Kjøres når Floyd får ny form i appen. Krever Node 22 (leser appens .ts-filer direkte).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const floydRepo = process.argv[2];
if (!floydRepo) {
  console.error('Bruk: node scripts/make-floyd.mjs <sti til floyd-almighty>');
  process.exit(1);
}
const src = resolve(floydRepo, 'packages/frontend/src');
const hent = (fil) => import(pathToFileURL(join(src, fil)).href);

const { FLOYD_FLAT: F } = await hent('components/floydForm.ts');
const { HVILE, STILLBILDE } = await hent('floyd/animasjon.ts');
const { AVATAR_ANSIKT } = await hent('floyd/form.ts');
const { lagPositur, leddFra } = await hent('floyd/positur.ts');

// Designmanualens farger (tailwind.config.ts): figuren Flyd-teal, mageflekken Mint, ansiktet Skog, glimtet Sand.
const FARGE = { mork: '#4C8687', lys: '#8BC2BB', ansikt: '#17292A', glimt: '#F8F6F1' };
/** Luften mellom delene (som i appen): en kontur som skjærer bort, så bakgrunnen viser mellom delene. */
const LUFT = 6;

const del = (navn) => F.deler.find((d) => d.navn === navn);
const sti = (navn) => `<path fill="${FARGE[del(navn).farge]}" d="${del(navn).d}"/>`;

function hode(p) {
  const oyne = F.oyne
    .map(
      (o, i) =>
        `<g transform="${p[i === 0 ? 'oyeVenstre' : 'oyeHoyre']}">` +
        `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}"/>` +
        `<circle fill="${FARGE.glimt}" cx="${o.lys.cx}" cy="${o.lys.cy}" r="${o.lys.r}"/></g>`,
    )
    .join('');
  return (
    `<g transform="${p.hals}">${sti('hode')}${sti('spire1')}${sti('spire2')}` +
    `<g fill="${FARGE.ansikt}">${oyne}<path transform="${p.munn}" d="${F.munn}"/></g></g>`
  );
}

function figur(p) {
  const flate = 'x="-300" y="-300" width="600" height="600"';
  const kontur = (navn) => `<path fill="#000" stroke="#000" stroke-width="${LUFT}" d="${del(navn).d}"/>`;
  const hodeKontur = `<g transform="${p.hals}">${kontur('hode')}</g>`;
  const fk = F.mageflekk;
  return [
    '<defs>',
    `<clipPath id="kropp"><path d="${del('kropp').d}"/></clipPath>`,
    `<mask id="bak-hodet" maskUnits="userSpaceOnUse" ${flate}><rect ${flate} fill="#fff"/>` +
      `<g transform="${p.hofte}">${hodeKontur}</g></mask>`,
    `<mask id="bak-kroppen" maskUnits="userSpaceOnUse" ${flate}><rect ${flate} fill="#fff"/>` +
      `<g transform="${p.hofte}">${kontur('kropp')}${hodeKontur}</g></mask>`,
    '</defs>',
    // Armene og føttene bak kroppen og hodet.
    `<g mask="url(#bak-kroppen)"><g transform="${p.hofte}">` +
      `<g transform="${p.skulderVenstre}">${sti('armVenstre')}</g>${sti('leddVenstre')}` +
      `<g transform="${p.skulderHoyre}">${sti('armHoyre')}</g>${sti('leddHoyre')}</g>` +
      `${sti('fotVenstre')}${sti('fotHoyre')}</g>`,
    // Kroppen med mageflekken, bak hodet.
    `<g mask="url(#bak-hodet)"><g transform="${p.hofte}">${sti('kropp')}` +
      `<g clip-path="url(#kropp)"><g transform="${p.mageflekk}">` +
      `<ellipse fill="${FARGE.lys}" cx="${fk.cx}" cy="${fk.cy}" rx="${fk.rx}" ry="${fk.ry}"/></g></g></g></g>`,
    `<g transform="${p.hofte}">${hode(p)}</g>`,
  ].join('\n');
}

const svg = (viewBox, innhold) => {
  const [, , b, h] = viewBox.split(' ').map(Number);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${b}" height="${h}" viewBox="${viewBox}">\n${innhold}\n</svg>\n`;
};

const ut = resolve(import.meta.dirname, '..', 'public', 'floyd');
mkdirSync(ut, { recursive: true });

const hele = svg(F.viewBox, figur(lagPositur(F, leddFra(STILLBILDE))));
writeFileSync(join(ut, 'floyd.svg'), hele);
const bareHodet = svg(F.viewBoxHode, hode(lagPositur(F, leddFra(HVILE), AVATAR_ANSIKT)));
writeFileSync(join(ut, 'floyd-hode.svg'), bareHodet);

console.log(`Skrev public/floyd/floyd.svg (${F.viewBox}) og floyd-hode.svg (${F.viewBoxHode})`);
