import type { FlydIconName } from '@/components/FlydIcon';

/**
 * Artikkelen «Møt Floyd» (/artikler/floyd-ai-assistent/), des. 2026.
 *
 * Kilde: Flyds egen forhåndsvisning av artikkelen (HTML, 10.12.2026), som bygger på
 * salgspresentasjonen «Floyd som produkt». Oppsettet følger forhåndsvisningen, tegnet
 * om etter designmanualen. Endret fra forhåndsvisningen på grunn av reglene i
 * data/floyd.ts og data/ai.ts:
 * - «Få svaret på sekunder» er blitt «Få svaret rett fra systemene» (ingen tidsangivelser).
 * - «Floyd gjetter aldri» er blitt «Dere har kontrollen».
 * - Sitatet bruker budskapet «Vi bygde Floyd til oss selv først. Nå tar vi ham med til dere.»
 * - Ingen hel Korall-seksjon: Korall-sirkelen rundt Floyd er sidens eneste Korall-flate.
 * - Skjermbildet av koblingene i appen (med produktlogoer) er byttet mot kategorier.
 *
 * Ikke legg inn tall for spart tid, «gratis», «fast pris» eller at dataene ikke brukes
 * til å trene modeller før det er bekreftet. Artikkelen lenker til /tjenester/ai/, og
 * Floyd-seksjonen der lenker hit. Oppdater `modified` når teksten endres.
 */
export const floydArtikkel = {
  path: '/artikler/floyd-ai-assistent/',
  title: 'Møt Floyd – spør om tallene, få svaret rett fra systemene · Flyd',
  description:
    'Møt Floyd, AI-assistenten vi bygde til oss selv først. Dere spør med vanlige ord, og Floyd henter tallene fra systemene og gir svaret ferdig sammenstilt, med kilden oppgitt.',
  /** Tittelen i oversikten og i JSON-LD. På siden står den over to linjer (`h1Linjer`). */
  h1: 'Spør om tallene. Få svaret rett fra systemene.',
  h1Linjer: ['Spør om tallene.', 'Få svaret rett fra systemene.'],
  ingress: 'Møt Floyd – assistenten som kjenner tallene deres og samler dem fra alle systemene på ett sted.',
  published: '2026-12-10',
  modified: '2026-12-10',
  /** Kortbildet i oversikten: Floyd i Korall-sirkelen på Skog (scripts/make-floyd-artikkelbilde.mjs). */
  hero: {
    src: '/header/topp-floyd-ai-assistent.webp',
    width: 1600,
    height: 900,
    alt: 'Floyd, AI-assistenten til Flyd, som vinker i en Korall-sirkel',
  },
  /** Delingsbildet (1200×630), samme motiv. */
  deling: {
    src: '/floyd/deling-floyd.png',
    width: 1200,
    height: 630,
    alt: 'Floyd, AI-assistenten til Flyd, som vinker i en Korall-sirkel',
  },

  utfordringen: {
    kicker: 'Utfordringen',
    tittel: ['Tallene har dere.', 'Svaret tar for lang tid.'],
    tekst:
      'Noen må hente, eksportere, lime inn og dobbeltsjekke – før noen kan ta en beslutning. Når rapporten endelig er klar, er tallene allerede gamle.',
    /** Det tallene ligger spredt i i dag. Vises som løse lapper, litt på skrå. */
    kaos: [
      'Regnskap',
      'Excel-ark v3_ENDELIG',
      'Power BI',
      'E-post med vedlegg',
      'Prosjektstyring',
      'Timelister',
      'PDF-rapport',
      'Budsjett.xlsx',
      'Endringsmeldinger',
    ],
    sporsmal: ['Hvor lang tid tar det hos dere å få et ', 'sikkert svar', ' på hvordan et prosjekt egentlig går?'],
  },

  mote: {
    kicker: 'Møt Floyd',
    tittel: 'Kollegaen som aldri må lete etter tallene.',
    tekst:
      'Dere spør med vanlige ord. Floyd henter tallene fra systemene deres og gir svaret ferdig sammenstilt – som tekst, tabell, graf eller dashbord.',
    steg: [
      { tittel: 'Spør', tekst: 'Skriv spørsmålet som du ville sagt det til en kollega.' },
      { tittel: 'Få svaret', tekst: 'Floyd henter tallene og setter dem sammen – med kilden oppgitt.' },
      { tittel: 'Bestem selv', tekst: 'Du ser over, og du trykker godkjenn. Alltid.' },
    ],
  },

  systemer: {
    kicker: 'Alt henger sammen',
    tittel: ['Ett spørsmål.', 'Alle systemene.'],
    tekst:
      'Regnskapet, prosjektene, endringsmeldingene, BI-modellen, dokumentene og e-posten. Floyd leser på tvers – og setter det sammen til ett svar.',
    /** Kategorier, ikke bestemte produkter (som systembanen). */
    liste: [
      { ikon: 'regnskap', navn: 'Regnskap' },
      { ikon: 'plan', navn: 'Prosjektstyring' },
      { ikon: 'analyse', navn: 'Power BI' },
      { ikon: 'sky', navn: 'Microsoft 365' },
      { ikon: 'dokument', navn: 'Dokumenter' },
      { ikon: 'epost', navn: 'E-post' },
    ] as { ikon: FlydIconName; navn: string }[],
  },

  samtale: {
    kicker: 'Slik ser det ut',
    tittel: ['Spør som du snakker.', 'Få svar som du kan bruke.'],
    tekst: 'Ingen rapporter å bygge. Ingen eksport til Excel. Bare spørsmålet – og svaret.',
    etikett: 'Illustrasjon – Floyd',
    meldinger: [
      { fra: 'du', tekst: 'Hvilke prosjekter går med lavere margin enn budsjettert?' },
      {
        fra: 'ai',
        tekst:
          'Tre prosjekter ligger under budsjett. Det største avviket skyldes timer som ikke er fakturert. Vil du at jeg lager et ordreutkast?',
        handling: 'Godkjenn',
        kilde: 'Kilde: regnskap og prosjektstyring',
      },
      { fra: 'du', tekst: 'Ja, og lag en kort oppsummering til prosjektlederen.' },
    ] as { fra: 'du' | 'ai'; tekst: string; handling?: string; kilde?: string }[],
  },

  sporsmal: {
    kicker: 'Spør om det dere lurer på',
    tittel: 'Hva vil dere vite i morgen tidlig?',
    liste: [
      'Hvordan går resultatet mot budsjettet i år?',
      'Hva står utestående hos kundene våre nå?',
      'Hvilke prosjekter går dårligere enn kalkylen?',
      'Hvilke leverandørfakturaer venter på godkjenning?',
      'Lag et dashbord over omsetningen per måned',
      'Oppsummer endringsmeldingene i prosjektet',
    ],
  },

  forEtter: {
    kicker: 'Før og etter',
    tittel: 'Fra fem steg til ett spørsmål.',
    idag: {
      tittel: 'I dag',
      steg: [
        'Eksportere fra regnskapet',
        'Hente prosjekttallene',
        'Lime alt inn i Excel',
        'Sende rapporten på e-post',
        'Vente på spørsmålene',
      ],
    },
    medFloyd: {
      tittel: 'Med Floyd',
      linjer: ['Ett spørsmål.', 'Ett svar.', 'Med kilden.'],
      tekst: 'Rett fra systemene – mens tallene fortsatt er ferske.',
    },
  },

  merEnnSvar: {
    kicker: 'Mer enn svar',
    tittel: 'Fra svar til ferdig materiale.',
    tekst: 'Det samme spørsmålet kan bli et dashbord, en rapport til styret, et dokument eller et e-postutkast.',
    kort: [
      { ikon: 'analyse', tittel: 'Dashbord', tekst: 'Nøkkeltall og grafer, rett fra kildene.' },
      { ikon: 'videreutvikling', tittel: 'Rapporter', tekst: 'Lettleste oversikter til ledermøtet og styret.' },
      { ikon: 'dokument', tittel: 'Dokumenter', tekst: 'Notater, presentasjoner og regneark i deres profil.' },
      { ikon: 'epost', tittel: 'E-post', tekst: 'Utkast med tallene på plass. Dere sender selv.' },
    ] as { ikon: FlydIconName; tittel: string; tekst: string }[],
  },

  trygghet: {
    kicker: 'Trygghet',
    tittel: 'Dere har kontrollen.',
    tekst: 'Hvert tall har en kilde. Hver endring har en godkjenning.',
    punkter: [
      { tittel: 'Egne tilganger', tekst: 'Floyd ser bare det brukeren selv har lov til å se.' },
      { tittel: 'Leser – endrer ikke', tekst: 'Oppslag endrer ingenting i systemene deres.' },
      { tittel: 'Dere godkjenner', tekst: 'Alt som skal skrives, vises først og krever et klikk.' },
      { tittel: 'Tall med kilde', tekst: 'Floyd sier hvor tallene kommer fra.' },
    ],
  },

  historien: {
    kicker: 'Historien bak',
    sitat: ['Vi bygde Floyd til oss selv først.', 'Nå tar vi ham med til dere.'],
    tekst:
      'For oss i Flyd har det gitt en helt ny arbeidshverdag: vi sparer mye tid, og vi får fram verdifull innsikt raskt – i et format som er laget for den som skal lese.',
  },

  flydBak: {
    kicker: 'Flyd bak',
    tittel: 'Teknologi – med folk som kan tallene.',
    punkter: [
      { tittel: 'Regnskap', tekst: 'Vi kjenner tallene deres – og hva de betyr.' },
      { tittel: 'Rådgivning', tekst: 'Når svaret krever en vurdering, er vi der.' },
      { tittel: 'Teknologi', tekst: 'Vi kobler systemene og tilpasser Floyd til dere.' },
    ],
  },

  komIGang: {
    kicker: 'Kom i gang',
    tittel: 'Tre steg til første svar.',
    steg: [
      { tittel: 'Kartlegging', tekst: 'Hvilke systemer og spørsmål betyr mest for dere.' },
      { tittel: 'Demo på deres tall', tekst: 'Se Floyd svare på deres egne spørsmål.' },
      { tittel: 'Pilot', tekst: 'En prøveperiode der vi måler tiden dere sparer.' },
    ],
  },

  faq: {
    kicker: 'Spørsmål og svar',
    tittel: 'Det mange lurer på',
    sporsmal: [
      {
        q: 'Hvem er Floyd?',
        a: 'Floyd er AI-assistenten vi bygde til oss selv i Flyd. Han henter tallene fra systemene og svarer med vanlige ord, med kilden oppgitt. Nå setter vi opp Floyd hos kunder også, koblet til systemene de bruker.',
      },
      {
        q: 'Kan Floyd endre noe i systemene våre?',
        a: 'Ikke uten at dere sier ja. Floyd ser bare det brukeren selv har tilgang til, og oppslag endrer ingenting. Alt som skal skrives, vises først og krever et klikk fra dere.',
      },
      {
        q: 'Er dataene våre trygge?',
        a: 'Sikkerhet og personvern er en del av løsningen fra starten. Før vi bygger noe, går vi sammen med dere gjennom hvilke data AI-en skal bruke, hvem som skal ha tilgang og hvor dataene behandles.',
      },
      {
        q: 'Trenger vi en IT-avdeling for å komme i gang?',
        a: 'Nei. Vi tar oss av det tekniske og sørger for at løsningen passer til hvordan dere jobber.',
      },
      {
        q: 'Hvilke systemer kan dere koble Floyd til?',
        a: 'Vanlige forretningssystemer som Tripletex, Visma Business NXT, Uni Micro og PowerOffice Go, i tillegg til Microsoft 365, CRM og bransjesystemer. Har dere andre systemer, ser vi på mulighetene sammen med dere.',
      },
      {
        q: 'Hva koster det?',
        a: 'Det avhenger av hva som skal bygges. Vi starter med en uforpliktende samtale, og dere får et tydelig estimat før vi bygger noe.',
      },
    ],
  },

  avslutning: {
    kicker: 'Ta kontakt',
    tittel: 'Hva vil dere spørre om først?',
    tekst:
      'Fortell oss hvor tiden går i dag, så viser vi hvordan Floyd kan svare på det – uten forpliktelser.',
  },
};
