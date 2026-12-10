import clsx from 'clsx';
import { Check } from 'lucide-react';
import { FloydHode } from './Floyd';

type Melding = { fra: 'du' | 'ai'; tekst: string; handling?: string; kilde?: string };

/**
 * Illustrasjon av en AI-assistent på /tjenester/ai/ (ved siden av problemet): et Skog-kort med
 * samtalen som ekte tekst (ikke et bilde), så den leses opp og indekseres.
 * Det du skriver står i Petrol til høyre, svaret i Sand til venstre, og
 * «Godkjenn» viser at et menneske bestemmer. Står stille: ingen skriveeffekt.
 * Ingen tall eller kundedata i samtalen. Med `floyd` er det Floyd som svarer:
 * hodet hans står ved svarene, som i salgspresentasjonen. `kilde` er en liten linje
 * under svaret som sier hvor tallene kommer fra (Floyd-artikkelen).
 */
export default function AiSamtale({
  etikett,
  meldinger,
  floyd,
  className,
}: {
  etikett: string;
  meldinger: Melding[];
  floyd?: boolean;
  className?: string;
}) {
  const navn = floyd ? 'Floyd' : 'AI-assistenten';
  return (
    <figure className={clsx('rounded-bilde bg-flyd-skog p-5 sm:p-7', className)}>
      <figcaption className="flex items-center gap-2.5 text-[13px] font-bold uppercase leading-[1.2] tracking-[0.12em] text-flyd-mint">
        <span aria-hidden="true" className="h-2 w-2 flex-shrink-0 rounded-[2px] bg-flyd-korall" />
        {/* Brytes bare ved tankestreken, ikke i «AI-assistent» på smale skjermer. */}
        <span>
          {etikett.split(' – ').map((del, i) => (
            <span key={del}>
              {i > 0 && ' – '}
              <span className="whitespace-nowrap">{del}</span>
            </span>
          ))}
        </span>
      </figcaption>
      <ol className="mt-6 space-y-3">
        {meldinger.map((m, i) => {
          const boble = (
            <div
              className={clsx(
                'rounded-kort px-4 py-3 text-[15px] leading-[1.55] sm:text-[16px]',
                m.fra === 'du'
                  ? 'rounded-br-[4px] bg-flyd-petrol text-flyd-sand'
                  : 'rounded-bl-[4px] bg-flyd-sand text-flyd-skog',
              )}
            >
              <span className="sr-only">{m.fra === 'du' ? 'Du: ' : `${navn}: `}</span>
              {m.tekst}
              {m.handling && (
                <span className="mt-3 flex">
                  <span className="inline-flex items-center gap-1.5 rounded-pille bg-flyd-skog px-3.5 py-1.5 text-[14px] font-medium text-flyd-sand">
                    <Check aria-hidden="true" strokeWidth={2.5} className="h-3.5 w-3.5 text-flyd-mint" />
                    {m.handling}
                  </span>
                </span>
              )}
              {m.kilde && <span className="mt-2 block text-[13px] leading-snug text-flyd-skifer">{m.kilde}</span>}
            </div>
          );
          if (m.fra === 'ai' && floyd) {
            return (
              <li key={i} className="flex max-w-[94%] items-end gap-2.5">
                <FloydHode className="h-9 w-9 sm:h-10 sm:w-10" />
                {boble}
              </li>
            );
          }
          return (
            <li key={i} className={clsx('max-w-[88%]', m.fra === 'du' && 'ml-auto')}>
              {boble}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
