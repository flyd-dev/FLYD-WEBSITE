/**
 * Artikkelen «ENK eller AS?» (/artikler/enk-eller-as/).
 * Kilde: brief 15.10.2026 (ideas-board id 20). Fakta og satser er sjekket mot
 * Skatteetaten, Lovdata og Brønnøysundregistrene 15.10.2026, se `kilder`.
 * Ingen priser. Satsene gjelder 2027 og er sjekket mot regjeringens og
 * Skatteetatens satssider 21.12.2026 (trygdeavgiften på næringsinntekt gikk fra
 * 10,8 til 10,7 prosent, resten er uendret). Oppdater hvert årsskifte.
 * Spørsmålene brukes både på siden og i FAQPage-JSON-LD.
 */
export const enkEllerAs = {
  path: '/artikler/enk-eller-as/',
  title: 'ENK eller AS? Når det lønner seg å bytte · Flyd',
  description:
    'ENK eller aksjeselskap? Se forskjellene i ansvar, skatt og formelle krav, tegn på at det er på tide å bytte, og hvordan du omdanner ENK til AS skattefritt.',
  h1: 'ENK eller AS? Slik vet du når det er på tide å bytte',
  published: '2026-10-15',
  modified: '2026-12-21',
  hero: {
    // Utsnitt (16:9) av kontor/moi-prat.webp, som også brukes på kontorsiden for Moi.
    src: '/header/topp-enk-eller-as.webp',
    width: 900,
    height: 506,
    alt: 'To kolleger i Flyd som prater og ler sammen i gangen på kontoret på Moi',
  },
};

export const kilder = {
  aksjeloven12: 'https://lovdata.no/lov/1997-06-13-44/%C2%A71-2',
  aksjeloven31: 'https://lovdata.no/lov/1997-06-13-44/%C2%A73-1',
  aksjeloven55: 'https://lovdata.no/lov/1997-06-13-44/%C2%A75-5',
  aksjeloven612: 'https://lovdata.no/lov/1997-06-13-44/%C2%A76-12',
  aksjeloven76: 'https://lovdata.no/lov/1997-06-13-44/%C2%A77-6',
  aksjeloven614: 'https://lovdata.no/lov/1997-06-13-44/%C2%A76-14',
  fsfin: 'https://lovdata.no/forskrift/1999-11-19-1158',
  skatteloven: 'https://lovdata.no/dokument/NL/lov/1999-03-26-14/KAPITTEL_11-2',
  brregEnk: 'https://www.brreg.no/enkeltpersonforetak/endre-opplysninger-for-et-enkeltpersonforetak/',
  altinnOmdanning: 'https://info.altinn.no/starte-og-drive/drive-bedrift/juridiske-og-regulatoriske-krav/skattemessig-omdanning/',
  fsfin3: 'https://lovdata.no/forskrift/1999-11-19-1158/%C2%A711-20-3',
  fsfin5: 'https://lovdata.no/forskrift/1999-11-19-1158/%C2%A711-20-5',
  enhetsregisterloven: 'https://lovdata.no/dokument/NL/lov/2025-06-20-105',
  folketrygdloven: 'https://lovdata.no/lov/1997-02-28-19/%C2%A723-2',
  skatteloven61: 'https://lovdata.no/lov/1999-03-26-14/%C2%A76-1',
  nyttEnk: 'https://www.skatteetaten.no/bedrift-og-organisasjon/starte-og-drive/ny-som-naringsdrivende/nytt-enk/',
  inngangsverdi:
    'https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/aksjer-og-verdipapirer/om/fastsette-inngangsverdien/skattefri-omdanning-fra-enkeltpersonsforetak-eller-selskap-med-deltakerfastsetting-til-aksjeselskapa/',
  skattesatser2027:
    'https://www.regjeringen.no/no/tema/okonomi-og-budsjett/skatter-og-avgifter/skatte-og-avgiftssatser/skattesatser-2027/id3173438/',
  regnskapSkatteetaten:
    'https://www.skatteetaten.no/bedrift-og-organisasjon/starte-og-drive/rutiner-regnskap-og-kassasystem/gode-rutiner-for-daglig-drift/regnskap/',
  skattemeldingEnk: 'https://www.skatteetaten.no/bedrift-og-organisasjon/skatt/skattemelding-naringsdrivende/selskap/enk/',
  arsregnskap: 'https://www.brreg.no/innsending-av-arsregnskap/',
  revisjonsplikt: 'https://www.brreg.no/aksjeselskap/revisjonsplikt-for-aksjeselskap/',
};

export const enkEllerAsFaq: { q: string; a: string }[] = [
  {
    q: 'Når lønner det seg å gå fra ENK til AS?',
    a: 'Regelverket har ingen omsetningsgrense for når du må bytte. Det handler om risiko, hvor mye av overskuddet som blir stående i virksomheten, og om du vil ha med flere eiere. Med høy risiko eller et overskudd du ikke trenger privat, blir AS oftere aktuelt. Tar du ut alt privat, blir forskjellen ofte mindre.',
  },
  {
    q: 'Kan jeg omdanne ENK til AS uten å betale skatt?',
    a: 'Ja, hvis vilkårene er oppfylt. Du må eie alle aksjene i det nye selskapet, og aktivitet, driftsmidler og forpliktelser må i det vesentlige overføres. Fast eiendom og gjeld kreves ikke overført, og bolig eller hytte du bruker selv, kan ikke overføres. Aksjeselskapet må være nystiftet. Reglene står i skatteloven § 11-20 og skatteforskriften §§ 11-20-1 og videre.',
  },
  {
    q: 'Må jeg gjøre det 1. januar?',
    a: 'Overgangen til selskapsfastsetting kan bare skje fra 1. januar. Er aksjeselskapet stiftet og meldt til Foretaksregisteret innen 1. juli, kan omdanningen få virkning fra 1. januar samme år, så lenge selskapet har foretatt skattetrekk og beregnet arbeidsgiveravgift senest fra 1. juli.',
  },
  {
    q: 'Beholder jeg organisasjonsnummeret?',
    a: 'Nei. En direkte omdanning fra ENK til AS kan ikke registreres. Du registrerer det nye aksjeselskapet og sletter deretter enkeltpersonforetaket. Ved nyregistrering tildeles aksjeselskapet et nytt organisasjonsnummer (enhetsregisterloven § 6-2), så avtaler med kunder og leverandører må normalt reforhandles.',
  },
  {
    q: 'Hvor mye aksjekapital trenger et AS?',
    a: 'Et aksjeselskap skal ha en aksjekapital på minst 30 000 kroner (aksjeloven § 3-1). Det er et lovkrav, ikke en pris.',
  },
  {
    q: 'Har jeg personlig ansvar i et AS?',
    a: 'Aksjeeierne hefter ikke overfor kreditorene for selskapets forpliktelser (aksjeloven § 1-2). Som styremedlem eller daglig leder har du likevel plikter etter aksjeloven, blant annet å påse at regnskapet er under betryggende kontroll. I et ENK har innehaveren fullt personlig ansvar for gjeld og forpliktelser.',
  },
  {
    q: 'Kan jeg ta inn en medeier når jeg omdanner?',
    a: 'Ikke som en del av den skattefrie omdanningen. Ved skattemessig omdanning av et enkeltpersonforetak kan det ikke tas inn nye eiere på omdanningstidspunktet, og du må eie alle aksjene i det nye selskapet.',
  },
  {
    q: 'Må et AS ha revisor?',
    a: 'Hovedregelen er at alle aksjeselskap har revisjonsplikt. Er driftsinntekten under 7 millioner kroner, balansesummen under 27 millioner kroner og selskapet har høyst 10 årsverk, kan revisjon velges bort. Det krever et vedtak som registreres i Foretaksregisteret (aksjeloven § 7-6). Noen selskaper har revisjonsplikt uansett størrelse, for eksempel advokatselskap.',
  },
];
