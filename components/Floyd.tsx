import clsx from 'clsx';
import Image from 'next/image';
import { floyd } from '@/data/floyd';
import FloydHopp from './FloydHopp';

/**
 * Floyd i Korall-sirkelen (motivet fra salgspresentasjonen). Sirkelen er skåret
 * av nederst, så Floyd står på kanten av seksjonen. Seksjonen må derfor ha
 * `!pb-0` og figuren stå nederst i den.
 *
 * Bevegelsen er én hendelse: når figuren kommer til syne, hopper Floyd opp i
 * sirkelen og boblene spretter fram etterpå (`.floyd-figur`/`.floyd-boble` i
 * globals.css, styrt av `FloydHopp`). Står stille ved prefers-reduced-motion.
 *
 * - `boble`: det Floyd sier (forsiden), én linje per del.
 * - `sporsmal`: spørsmål til Floyd, i bobler over sirkelen (AI-siden, mørk bunn),
 *   hvert spørsmål delt i linjer.
 */
export function FloydFigur({
  boble,
  sporsmal,
  className,
  priority,
}: {
  boble?: string[];
  sporsmal?: string[][];
  className?: string;
  priority?: boolean;
}) {
  return (
    // Med snakkeboble får figuren litt luft over seg på smale skjermer, så boblen ikke dekker hodet.
    <FloydHopp className={clsx('relative mx-auto w-full max-w-[460px]', boble && 'pt-8 sm:pt-0', className)}>
      {sporsmal && sporsmal.length > 0 && (
        <ul
          aria-label={`Eksempler på spørsmål til ${floyd.navn}`}
          className="relative z-10 -mb-8 flex flex-col gap-3 sm:-mb-10 lg:-mx-6"
        >
          {sporsmal.map((linjer, i) => (
            <li
              key={linjer.join(' ')}
              className={clsx('floyd-boble flex', i % 2 === 0 ? 'justify-start' : 'justify-end')}
              style={{ '--i': i } as React.CSSProperties}
            >
              {/* Hver linje som egen blokk, så boblen blir like bred som den lengste linjen. */}
              <span
                className={clsx(
                  'block rounded-kort px-4 py-3 font-display text-[15px] font-semibold leading-[1.35] sm:px-5 sm:text-[17px]',
                  SPORSMAL_STIL[i % SPORSMAL_STIL.length],
                )}
              >
                {linjer.map((linje, j) => (
                  <span key={linje} className="block">
                    {j === 0 && '«'}
                    {linje}
                    {j === linjer.length - 1 ? '»' : ' '}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Sirkelen skåres av nederst: boksen er 82 % så høy som den er bred. */}
      <div className="relative aspect-[100/82] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 aspect-square rounded-full bg-flyd-korall" />
        <Image
          src={floyd.bilde.src}
          alt={floyd.bilde.alt}
          width={floyd.bilde.width}
          height={floyd.bilde.height}
          priority={priority}
          sizes="(min-width: 1024px) 240px, 52vw"
          className="floyd-figur absolute inset-x-0 bottom-0 mx-auto h-auto w-[51%]"
        />
      </div>

      {/* Hver del på egen linje, så boblen blir like bred som den lengste. */}
      {boble && boble.length > 0 && (
        <p className="floyd-boble absolute left-0 top-0 max-w-[75%] sm:max-w-[62%]">
          <span className="inline-block rounded-kort rounded-br-[4px] bg-flyd-skog px-4 py-3 font-display text-[15px] font-semibold leading-[1.35] text-flyd-sand sm:px-5 sm:text-[17px]">
            {boble.map((del) => (
              <span key={del} className="block">
                {del}
              </span>
            ))}
          </span>
        </p>
      )}
    </FloydHopp>
  );
}

// Boblene på mørk bunn veksler mellom flatene fra presentasjonen og heller litt hver
// sin vei. Halen (det spisse hjørnet) peker ned mot Floyd.
const SPORSMAL_STIL = [
  'bg-flyd-petrol text-flyd-sand -rotate-2 rounded-br-[4px]',
  'bg-flyd-sand text-flyd-skog rotate-[1.5deg] rounded-bl-[4px]',
  'bg-flyd-mint text-flyd-skog -rotate-1 rounded-br-[4px]',
];

/** Floyds hode i en Lys mint-sirkel: avatar i samtalen og ved lenker. Pynt, ikke innhold. */
export function FloydHode({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        'inline-flex flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-flyd-lysmint',
        className,
      )}
    >
      <Image
        src={floyd.hode.src}
        alt=""
        width={floyd.hode.width}
        height={floyd.hode.height}
        sizes="56px"
        className="mt-[8%] h-auto w-[78%]"
      />
    </span>
  );
}
