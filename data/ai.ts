import type { Faq } from '@/data/services';
import type { FlydIconName } from '@/components/FlydIcon';

/**
 * Innholdet på /tjenester/ai/ (app/tjenester/ai/page.tsx).
 *
 * Tjenesteside til AI-kampanjen (nov. 2026): et rent AI-budskap som ikke handler om
 * regnskap eller revisjon. Teksten bygger på Floyds skisse til tjenesteside, strammet
 * inn så ingenting står to ganger på siden: «Bruksområder» er bakt inn i
 * tjenestekortene, og «Fra idé til drift» under «Hvorfor Flyd» er tatt ut fordi
 * tjenesteoverskriften sier det samme.
 *
 * Floyd (des. 2026): AI-assistenten vår har fått navn og figur på siden – som den som
 * svarer i samtalen, i en egen seksjon (`floyd`, erstatter «Vår egen AI», anker #floyd)
 * og i spørsmål og svar. Se også data/floyd.ts.
 *
 * Publisert 9.11.2026 med mildere tekst enn skissen: ingen «gratis AI-sjekk», «fast
 * pris», «45 minutter» eller tidsangivelser, og personvernsvaret er generelt (ikke at
 * dataene «ikke brukes til å trene andres modeller»). Legg ikke inn slike løfter før
 * de er bekreftet, og personvernsvaret bare etter godkjenning fra den som har ansvar
 * for personvern og IT. Kundecase legges inn når en ekte case med samtykke og
 * dokumenterbare tall er klar.
 */
export const ai = {
  meta: {
    title: 'AI og automatisering for bedrifter',
    description:
      'AI koblet til systemene og dataene dere bruker hver dag. Møt Floyd, AI-assistenten vi bygde til oss selv først – nå setter vi ham opp hos dere.',
  },

  topp: {
    kicker: 'AI og automatisering',
    tittel: 'AI som kjenner bedriften din.',
    ingress:
      'De fleste har prøvd ChatGPT. Færre har AI som faktisk jobber i systemene, med dataene og arbeidsflyten de bruker hver dag. Det bygger vi.',
    tekst:
      'Vi kobler AI til ERP, CRM, dokumenter og e-post, og lager assistenter og agenter som gjør ferdig oppgaver. Dere beholder kontrollen hele veien.',
  },

  /**
   * Illustrasjonen ved siden av problemet («koblingen til virkeligheten»): det er
   * Floyd som svarer. Ingen tall eller kundedata.
   */
  samtale: {
    etikett: 'Illustrasjon – Floyd',
    meldinger: [
      { fra: 'du', tekst: 'Hvilke prosjekter går med lavere margin enn budsjettert?' },
      {
        fra: 'ai',
        tekst:
          'Tre prosjekter ligger under budsjett. Det største avviket skyldes timer som ikke er fakturert. Vil du at jeg lager et ordreutkast?',
        handling: 'Godkjenn',
      },
      { fra: 'du', tekst: 'Ja, og lag en kort oppsummering til prosjektlederen.' },
    ] as { fra: 'du' | 'ai'; tekst: string; handling?: string }[],
  },

  problem: {
    kicker: 'Fra prat til drift',
    // Hardt mellomrom før tankestreken, så den ikke starter en linje.
    tittel: 'AI er lett å prøve\u00A0– og vanskelig å få i drift.',
    tekst:
      'Mange har testet AI og kjent på mulighetene. Så stopper det. Verktøyet vet ingenting om bedriften, det snakker ikke med systemene, og ingen vet helt hva det er trygt å dele.',
    sitat:
      'Det er ikke modellen som er problemet. Det er koblingen til virkeligheten: dataene, systemene og arbeidsflyten.',
    avslutning: 'Det er der vi jobber hver dag.',
  },

  tjenester: {
    kicker: 'Tjenester',
    tittel: 'Fra første idé til løsning i drift.',
    punkter: [
      {
        ikon: 'plan',
        tittel: 'AI-kartlegging',
        tekst:
          'Vi går gjennom prosessene og systemene deres og finner de tre stedene der AI gir mest. Dere får en prioritert plan med forventet gevinst, før dere bruker en krone på utvikling.',
      },
      {
        ikon: 'sparring',
        tittel: 'AI-assistent for de ansatte',
        tekst:
          'En assistent som kjenner bedriften. Den finner svar i systemene, dokumentene og e-posten, med den ansattes egne tilganger. Spør bedriften din som du spør en kollega.',
      },
      {
        ikon: 'automatisering',
        tittel: 'AI-agenter',
        tekst:
          'Agenter som gjør jobben ferdig: lager tilbud fra kalkylen, setter opp ordre, skriver e-poster, fører timer og lager presentasjoner. Agenten forbereder, du trykker godkjenn.',
      },
      {
        ikon: 'innsikt',
        tittel: 'Data og innsikt',
        tekst:
          'AI er bare så god som dataene den har. Vi samler dataene, bygger rapporter og dashbord i Power BI og gjør det mulig å stille spørsmål til tallene med vanlig språk.',
      },
      {
        ikon: 'nettsider',
        tittel: 'AI ut mot kundene dine',
        tekst:
          'AI på nettsiden og i kundeportalen svarer, veileder og tar imot bestillinger – også klokka ti en søndag kveld. Det den ikke kan svare på, går til riktig person.',
      },
      {
        ikon: 'medarbeidere',
        tittel: 'Opplæring og innføring',
        tekst:
          'Den beste løsningen er verdiløs om ingen bruker den. Vi lærer opp de ansatte, lager retningslinjer for trygg bruk og følger opp til AI er en del av hverdagen.',
      },
    ] as { ikon: FlydIconName; tittel: string; tekst: string }[],
  },

  hvorfor: {
    kicker: 'Hvorfor Flyd',
    tittel: 'Vi kjenner systemene AI skal jobbe i.',
    tekst:
      'AI blir først nyttig når den er koblet til det som driver bedriften. Vi har implementert og integrert forretningssystemer i mange år, og vi kjenner dataene, flytene og fallgruvene.',
    punkter: [
      {
        ikon: 'erp',
        tittel: 'Vi starter i systemene',
        tekst: 'ERP, CRM, dokumenter og e-post – vi vet hvor dataene ligger og hvordan de henger sammen.',
      },
      {
        ikon: 'godkjenn',
        tittel: 'Dere beholder kontrollen',
        tekst: 'Ingenting lagres eller sendes uten at et menneske har sagt ja.',
      },
      {
        ikon: 'skjold',
        tittel: 'Trygt fra start',
        tekst: 'Vi går gjennom tilganger, sikkerhet og personvern med dere før noe tas i bruk.',
      },
      {
        ikon: 'lokal',
        tittel: 'Nær og lokal',
        tekst: 'Seks kontorer på Sør-Vestlandet, og folk som kommer på besøk.',
      },
    ] as { ikon: FlydIconName; tittel: string; tekst: string }[],
  },

  /**
   * Floyd, AI-assistenten vår (des. 2026). Erstatter «Vår egen AI»: samme budskap,
   * nå med navn og figur. Tekstene er fra salgspresentasjonen «Floyd som produkt».
   * Spørsmålene i boblene er eksempler fra presentasjonen, ikke det samme som
   * spørsmålet i samtalen over (marginer per prosjekt).
   */
  floyd: {
    kicker: 'Møt Floyd',
    tittel: 'Kollegaen som aldri må lete etter tallene.',
    ingress: 'Vi bygde Floyd til oss selv først. Nå tar vi ham med til dere.',
    tekst: [
      'Floyd er AI-assistenten vår. Dere spør med vanlige ord, og Floyd henter tallene fra regnskapet, prosjektene, rapportene og e-posten og setter dem sammen til ett svar – som tekst, tabell, graf eller dashbord, med kilden oppgitt.',
      'For oss i Flyd har det gitt en helt ny arbeidshverdag: vi sparer mye tid og får fram innsikt raskt. Nå kobler vi Floyd til systemene dere bruker.',
    ],
    lenke: 'Be om en demo',
    /** Artikkelen om Floyd (/artikler/floyd-ai-assistent/), som lenker tilbake hit. */
    artikkel: { href: '/artikler/floyd-ai-assistent/', tekst: 'Les artikkelen om Floyd' },
    /** Spørsmålene i boblene, delt i to linjer hver. */
    sporsmal: [
      ['Hvordan går resultatet', 'mot budsjettet i år?'],
      ['Hva står utestående', 'hos kundene våre nå?'],
      ['Lag et dashbord over', 'omsetningen per måned'],
    ],
  },

  prosess: {
    kicker: 'Slik jobber vi',
    tittel: 'Slik kommer dere i gang.',
    steg: [
      {
        tittel: 'AI-sjekk',
        tekst: 'En uforpliktende samtale der vi blir kjent med bedriften og peker på de første mulighetene.',
      },
      {
        tittel: 'Kartlegging',
        tekst: 'Vi går i dybden på prosesser, systemer og data og lager en prioritert plan.',
      },
      {
        tittel: 'Bygg',
        tekst: 'Vi bygger, kobler til systemene og tester sammen med dem som skal bruke løsningen.',
      },
      {
        tittel: 'I drift',
        tekst: 'Opplæring, oppfølging og videreutvikling. Løsningen skal vokse med bedriften.',
      },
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
        q: 'Trenger vi en IT-avdeling for å komme i gang?',
        a: 'Nei. Vi tar oss av det tekniske og sørger for at løsningen passer til hvordan dere jobber.',
      },
      {
        q: 'Er dataene våre trygge?',
        a: 'Sikkerhet og personvern er en del av løsningen fra starten. Før vi bygger noe, går vi sammen med dere gjennom hvilke data AI-en skal bruke, hvem som skal ha tilgang og hvor dataene behandles.',
      },
      {
        q: 'Kan Floyd endre noe i systemene våre?',
        a: 'Ikke uten at dere sier ja. Floyd ser bare det brukeren selv har tilgang til, og oppslag endrer ingenting. Alt som skal skrives, vises først og krever et klikk fra dere.',
      },
      {
        q: 'Hvilke systemer kan dere koble AI til?',
        a: 'Vanlige forretningssystemer som Tripletex, Visma Business NXT, Uni Micro og PowerOffice Go, i tillegg til Microsoft 365, CRM og bransjesystemer. Har dere andre systemer, ser vi på mulighetene sammen med dere.',
      },
      {
        q: 'Hvor lang tid tar det?',
        a: 'Det avhenger av omfanget. Etter kartleggingen får dere en plan med tidslinje, og vi starter gjerne med en avgrenset løsning som kan tas i bruk tidlig.',
      },
      {
        q: 'Hva koster det?',
        a: 'Det avhenger av hva som skal bygges. Vi starter med en uforpliktende samtale, og dere får et tydelig estimat før vi bygger noe.',
      },
      {
        q: 'Tar AI over jobben til de ansatte?',
        a: 'AI tar over de repetitive oppgavene. Folkene deres får mer tid til kundene, vurderingene og det de er gode på.',
      },
    ] as Faq[],
  },

  avslutning: {
    kicker: 'Kom i gang',
    tittel: 'Hvor vil du starte?',
    tekst:
      'Fortell oss om bedriften og hvor tiden går i dag. Så finner vi ut hvor AI kan gjøre en forskjell – uten forpliktelser.',
  },
};
