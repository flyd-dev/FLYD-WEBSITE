/**
 * Floyd – Flyds AI-assistent, som figur og navn på nettstedet (des. 2026).
 *
 * Floyd ble bygget til bruk internt i Flyd (lenken «For ansatte» i footer) og
 * selges nå til kunder (salgspresentasjonen «Floyd som produkt»). Budskapet:
 * «Vi bygde Floyd til oss selv først. Nå tar vi ham med til dere.»
 *
 * Figuren er den samme som i Floyd-appen (flyd-dev/floyd-almighty): flat, i
 * Flyd-teal med mageflekk i Mint og ansikt i Skog. SVG-ene lages fra appens mål
 * med `node scripts/make-floyd.mjs ../floyd-almighty`, så nettstedet følger med
 * når Floyd endrer form der. Ikke tegn ham om her.
 *
 * Figuren står alltid i en Korall-sirkel (`FloydFigur` i components/Floyd.tsx).
 * Sirkelen er sidens ene Korall-flate, derfor er hodet i samtalen og lenken
 * øverst på /tjenester/ai/ (`FloydHode`) på Lys mint, ikke Korall.
 *
 * Tekstene er hentet fra presentasjonen. Ikke «Floyd gjetter aldri» eller
 * målte tall (timer spart o.l.) før Flyd har tall som kan dokumenteres.
 */
export const floyd = {
  navn: 'Floyd',
  /** Hele figuren midt i hilsenen, som i appen (public/floyd/, laget av scripts/make-floyd.mjs). */
  bilde: {
    src: '/floyd/floyd.svg',
    width: 187,
    height: 238,
    alt: 'Floyd, AI-assistenten til Flyd: en liten, rund figur i Flyd-teal med to små spirer på hodet, som smiler og vinker.',
  },
  /** Bare hodet, til samtalen og små lenker. Pynt ved siden av navnet, så alt-teksten er tom. */
  hode: { src: '/floyd/floyd-hode.svg', width: 152, height: 152 },
  /** Ankeret til Floyd-seksjonen på AI-siden. Fint å lenke til fra nyhetsbrev. */
  lenke: '/tjenester/ai/#floyd',

  /** Seksjonen mellom «Tjenester» og «Hvorfor Flyd» på forsiden. */
  forside: {
    kicker: 'Nyhet fra Flyd',
    tittel: 'Vi bygde Floyd til oss selv først.',
    aksent: 'Nå tar vi ham med til dere.',
    tekst:
      'Floyd er AI-assistenten vår. Spør med vanlige ord, så henter han tallene fra systemene og gir deg svaret ferdig sammenstilt – på sekunder, ikke dager.',
    /** Snakkeboblen, én linje per del. */
    boble: ['Hei!', 'Spør meg om tallene.'],
    knapp: 'Møt Floyd',
    demo: 'Be om en demo',
  },
};
