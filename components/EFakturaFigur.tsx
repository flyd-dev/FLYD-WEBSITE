import clsx from 'clsx';
import Eyebrow from '@/components/Eyebrow';
import { fastBindestrek } from '@/lib/fast-bindestrek';
import { eFaktura2027 } from '@/data/e-faktura-2027';

function Ledd({ navn, tekst, flate, className }: { navn: string; tekst: string; flate: string; className?: string }) {
  return (
    <div className={clsx('rounded-kort px-5 py-5 text-center text-flyd-sand', flate, className)}>
      <p className="font-display text-[20px] font-semibold leading-[1.3]">{navn}</p>
      <p className="mx-auto mt-1.5 max-w-[15rem] text-[16px] leading-[1.5]">{tekst}</p>
    </div>
  );
}

/** Pil mellom leddene: nedover på mobil, mot høyre fra lg. */
function Pil({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={clsx('flex items-center justify-center', className)}>
      <span className="relative block h-full min-h-10 w-[3px] bg-flyd-teal lg:h-[3px] lg:min-h-0 lg:w-full">
        <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-[3px] border-r-[3px] border-flyd-teal lg:bottom-auto lg:left-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:-rotate-45" />
      </span>
    </span>
  );
}

/**
 * Figuren i e-faktura-artikkelen: fra avsenderens system til mottakerens, med
 * oppslaget i ELMA ved siden av (fakturaen går ikke gjennom ELMA), og de to
 * datoene under. Var et bilde på 1200 px, der teksten ble rundt 5 px på mobil.
 * Nå er den vanlig tekst som legges om: nedover under lg, bortover fra lg.
 */
export default function EFakturaFigur() {
  const { avsender, elma, peppol, mottaker, datoer, merknad, kicker, tittel } = eFaktura2027.figur;
  return (
    <div className="max-w-4xl rounded-bilde bg-flyd-lysmint p-6 md:p-10">
      <Eyebrow>{fastBindestrek(kicker)}</Eyebrow>
      <p className="mt-3 font-display text-[22px] font-semibold leading-[1.25] text-flyd-skog md:text-[26px]">{tittel}</p>

      <div className="mt-8 lg:grid lg:grid-cols-[1fr_3.5rem_1fr_3.5rem_1fr]">
        <Ledd {...avsender} flate="bg-flyd-skog" className="lg:col-start-1 lg:row-start-1" />

        {/* Mobil: pilen til Peppol går forbi ELMA-kortet, som henger i en stiplet
            linje fra avsenderen. Fra lg står kortet under avsenderen. */}
        <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 lg:contents">
          <Pil className="lg:col-start-2 lg:row-start-1" />
          <div className="pb-7 lg:col-span-3 lg:col-start-1 lg:row-start-2 lg:max-w-[24rem] lg:pb-0">
            <span
              aria-hidden="true"
              className="ml-8 block h-7 w-0 border-l-2 border-dashed border-flyd-teal lg:h-12"
            />
            <div className="rounded-flis bg-flyd-sand px-5 py-4">
              <p className="font-display text-[18px] font-semibold leading-[1.3] text-flyd-skog">{elma.navn}</p>
              <p className="mt-1 text-[16px] leading-[1.5] text-flyd-skifer">{elma.tekst}</p>
            </div>
          </div>
        </div>

        <Ledd {...peppol} flate="bg-flyd-petrol" className="lg:col-start-3 lg:row-start-1" />
        <Pil className="h-12 lg:col-start-4 lg:row-start-1 lg:h-auto" />
        <Ledd {...mottaker} flate="bg-flyd-skog" className="lg:col-start-5 lg:row-start-1" />
      </div>

      <ol className="mt-10 border-l-2 border-flyd-mint md:mt-12 md:grid md:grid-cols-2 md:border-l-0 md:border-t-2">
        {datoer.map((d) => (
          <li key={d.dato} className="relative pb-6 pl-6 last:pb-0 md:pb-0 md:pl-0 md:pr-8 md:pt-6">
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-flyd-petrol md:-top-[9px] md:left-0"
            />
            <p className="font-display text-[20px] font-semibold leading-[1.3] text-flyd-skog">{d.dato}</p>
            <p className="mt-1 text-[16px] leading-[1.5] text-flyd-skifer">{fastBindestrek(d.tekst)}</p>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-[16px] leading-[1.5] text-flyd-skifer">{fastBindestrek(merknad)}</p>
    </div>
  );
}
