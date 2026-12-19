// Stopper publisering hvis en side i det ferdige bygget inneholder [BEKREFT].
//
// Kjører automatisk etter `npm run build` (postbuild), men slår bare til for
// produksjonsbygg på Vercel (VERCEL_ENV=production). Lokalt og på
// forhåndsvisninger skal [BEKREFT] synes. Kjør sjekken for hånd med
// `npm run sjekk:bekreft`.
//
// Fasiten er .next/prerender-manifest.json, der Next lister alle sidene den har
// forhåndsgenerert. Hver av dem må finnes som ferdig HTML, ellers stopper bygget.
// Filene ligger i .next/server/app lokalt, og i .next/server/route-cache når
// Vercel bygger med Next 16. out/ sjekkes også hvis den finnes (gammel eksport).
import fs from 'node:fs';
import path from 'node:path';

const force = process.argv.includes('--alltid');
if (!force && process.env.VERCEL_ENV !== 'production') process.exit(0);

const SERVER = '.next/server';
const MANIFEST = '.next/prerender-manifest.json';
if (!fs.existsSync(MANIFEST) || !fs.existsSync(SERVER)) {
  console.error(`sjekk-bekreft: fant ikke ${MANIFEST} og ${SERVER}. Kjør \`npm run build\` først.`);
  process.exit(1);
}

// Sider har en dataRoute (.rsc). robots.txt, sitemap.xml og lignende har det ikke.
const { routes } = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
const forventet = Object.keys(routes).filter((rute) => routes[rute].dataRoute);

const htmlFiler = (dir) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir, { recursive: true })
        .filter((f) => f.endsWith('.html'))
        .map((f) => f.split(path.sep).join('/'))
    : [];

// «app/kontor/moi.html» og «route-cache/APP_PAGE/<hash>/$/kontor/moi.html» er begge /kontor/moi.
const tilRute = (fil) => {
  const navn = fil.match(/^(?:app|route-cache\/APP_PAGE\/[^/]+\/\$)\/(.+)\.html$/)?.[1];
  return navn === 'index' ? '/' : navn && `/${navn}`;
};

const serverFiler = htmlFiler(SERVER);
const funnet = new Set(serverFiler.map(tilRute));
const mangler = forventet.filter((rute) => !funnet.has(rute));
if (!forventet.length || mangler.length) {
  console.error(
    `sjekk-bekreft: fant ferdig HTML for ${forventet.length - mangler.length} av ${forventet.length} sider, så innholdet kan ikke kontrolleres.`,
  );
  for (const rute of mangler.slice(0, 10)) console.error(`  - mangler ${rute}`);
  process.exit(1);
}

const filer = [
  ...serverFiler.map((f) => `${SERVER}/${f}`),
  ...htmlFiler('out').map((f) => `out/${f}`),
];
const treff = filer.filter((f) => fs.readFileSync(f, 'utf8').includes('[BEKREFT'));

if (treff.length) {
  console.error(
    `\n[BEKREFT] står fortsatt i disse filene (${forventet.length} sider kontrollert), så de kan ikke publiseres:`,
  );
  for (const t of treff) console.error(`  - ${t}`);
  console.error('Fyll inn innholdet i data/, eller sett siden til status «utkast».\n');
  process.exit(1);
}
console.log(`sjekk-bekreft: ingen [BEKREFT] på ${forventet.length} sider (${filer.length} HTML-filer).`);
