import clsx from 'clsx';
import { fastBindestrek } from '@/lib/fast-bindestrek';

export type TabellKolonne = {
  navn: string;
  /**
   * Hvordan kolonnenavnet vises i kortene på mobil: over teksten, foran den på
   * samme linje («Kilde: Altinn»), eller ikke i det hele tatt når teksten
   * forklarer seg selv.
   */
  etikett?: 'over' | 'foran' | 'ingen';
  /** Mindre tekst (kildelenker). */
  liten?: boolean;
};

export type TabellRad = { id: string; tittel: React.ReactNode; celler: React.ReactNode[] };

/**
 * Tabellene i artiklene. Fra md er det en vanlig tabell med hårlinjer. Under
 * md blir hver rad et kort, der første kolonne er overskriften, så ingenting
 * må rulles sidelengs. (Før hadde tabellene minst 640 px bredde og ble kuttet
 * i høyre kant på mobil.)
 *
 * Det er samme tabell i begge visningene. Rollene står eksplisitt fordi
 * nettlesere kan slutte å lese opp en tabell som tabell når `display` endres.
 * Etikettene på mobil er skjult for skjermlesere, som leser kolonnenavnet.
 */
export default function Tabell({
  navn,
  forsteKolonne,
  kolonner,
  rader,
  bunn,
  fastForste = false,
  className,
}: {
  /** Leses opp av skjermlesere som navnet på tabellen. */
  navn: string;
  forsteKolonne: { navn: string; skjult?: boolean };
  kolonner: TabellKolonne[];
  rader: TabellRad[];
  /** Bakgrunnen seksjonen har. Kortene på mobil får den andre lyse flaten. */
  bunn: 'sand' | 'lysmint';
  /** Første kolonne brytes ikke (datoer). */
  fastForste?: boolean;
  className?: string;
}) {
  const linje = bunn === 'sand' ? 'md:border-flyd-linje-sand' : 'md:border-flyd-linje-mint';
  const kort = bunn === 'sand' ? 'bg-flyd-lysmint' : 'bg-flyd-sand';

  return (
    <div className={clsx('relative max-w-4xl', className)}>
      <table
        role="table"
        aria-label={navn}
        className="block w-full border-collapse text-left text-[16px] leading-relaxed text-flyd-skog md:table"
      >
        <thead role="rowgroup" className="sr-only md:not-sr-only">
          <tr role="row" className={clsx('font-display text-[15px] font-semibold md:border-b-2', linje)}>
            <th role="columnheader" scope="col" className="py-3 pr-6">
              {forsteKolonne.skjult ? <span className="sr-only">{forsteKolonne.navn}</span> : forsteKolonne.navn}
            </th>
            {kolonner.map((k) => (
              <th key={k.navn} role="columnheader" scope="col" className="py-3 pr-6 last:pr-0">
                {k.navn}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block space-y-3 md:table-row-group md:space-y-0">
          {rader.map((r) => (
            <tr
              key={r.id}
              role="row"
              className={clsx(
                'block rounded-kort p-5 align-top md:table-row md:rounded-none md:border-b md:bg-transparent md:p-0',
                kort,
                linje,
              )}
            >
              <th
                role="rowheader"
                scope="row"
                className={clsx(
                  'block font-display text-[18px] font-semibold leading-[1.3] md:table-cell md:py-4 md:pr-6 md:text-[16px] md:leading-relaxed',
                  fastForste && 'md:whitespace-nowrap',
                )}
              >
                {r.tittel}
              </th>
              {r.celler.map((c, i) => {
                const { navn: kolonne, etikett = 'over', liten } = kolonner[i];
                return (
                  <td
                    key={kolonne}
                    role="cell"
                    className={clsx(
                      'mt-3 block md:mt-0 md:table-cell md:py-4 md:pr-6 md:last:pr-0',
                      liten ? 'text-[15px]' : 'text-flyd-skifer',
                    )}
                  >
                    {etikett !== 'ingen' && (
                      <span
                        aria-hidden="true"
                        className={clsx(
                          'font-medium text-flyd-skog md:hidden',
                          etikett === 'over' && 'block text-[15px]',
                        )}
                      >
                        {etikett === 'foran' ? `${kolonne}: ` : kolonne}
                      </span>
                    )}
                    {typeof c === 'string' ? fastBindestrek(c) : c}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
