import type { Metadata } from 'next';
import { Check, Plus } from 'lucide-react';
import clsx from 'clsx';
import Container from '@/components/Container';
import Section from '@/components/Section';
import Eyebrow from '@/components/Eyebrow';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import FlydIcon from '@/components/FlydIcon';
import AiSamtale from '@/components/AiSamtale';
import ClosingCta from '@/components/ClosingCta';
import { FloydFigur, FloydHode } from '@/components/Floyd';
import { ButtonLink, TextLink } from '@/components/Button';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { formatDato } from '@/data/artikler';
import { floydArtikkel as a } from '@/data/floyd-ai-assistent';

/**
 * Artikkelen om Floyd (des. 2026). Bredere enn de andre artiklene: oppsettet følger
 * Flyds egen forhåndsvisning, med én idé per seksjon og Sand, Lys mint og Petrol
 * om hverandre. Derfor ingen «På denne siden» i høyrespalten (`data-uten-innholdsliste`).
 * Floyd står i Korall-sirkelen på kanten av toppkortet, som på /tjenester/ai/.
 * Tekstene står i data/floyd-ai-assistent.ts.
 */
const base = pageMetadata({
  absoluteTitle: a.title,
  description: a.description,
  path: a.path,
  image: { url: `${siteUrl}${a.deling.src}`, width: a.deling.width, height: a.deling.height, type: 'image/png', alt: a.deling.alt },
});
export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    type: 'article',
    publishedTime: a.published,
    modifiedTime: a.modified,
  },
};

const url = `${siteUrl}${a.path}`;

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${url}#article`,
  headline: a.h1,
  description: a.description,
  url,
  mainEntityOfPage: url,
  image: [`${siteUrl}${a.hero.src}`],
  inLanguage: 'nb-NO',
  datePublished: a.published,
  dateModified: a.modified,
  publisher: { '@id': `${siteUrl}/#organization` },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: a.faq.sporsmal.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

// Samme tema som AI-siden, så henvendelsen havner riktig.
const kontakt = `/kontakt/?tema=${encodeURIComponent('ai og automatisering')}`;
const aiSiden = '/tjenester/ai/';

const h2 = 'font-display text-display-lg font-semibold';
const ingress = 'font-display text-ingress font-medium text-flyd-petrol';
const brod = 'text-[17px] leading-[1.65] text-flyd-skifer';

/** Overskrift over to linjer: hver linje som egen blokk fra sm, vanlig flyt på smale skjermer. */
function Linjer({ linjer }: { linjer: string[] }) {
  return (
    <>
      {linjer.map((l, i) => (
        <span key={l} className="sm:block">
          {l}
          {i < linjer.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}

// Lappene i «Utfordringen» heller litt hver sin vei, som løse ark.
const SKRAA = ['-rotate-1', 'rotate-2', '-rotate-2', 'rotate-1', 'rotate-0'];

export default function FloydArtikkelPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* TOPP: Skog-kort med Floyd i Korall-sirkelen på kanten nederst */}
      <section data-uten-innholdsliste className="bg-flyd-sand px-3 pt-3 md:px-4 md:pt-4">
        <div className="on-dark relative overflow-hidden rounded-bilde bg-flyd-skog pt-14 text-flyd-sand md:pt-20">
          <Container className="relative">
            <Breadcrumbs
              tone="dark"
              items={[
                { name: 'Artikler', href: '/artikler/' },
                { name: 'Møt Floyd', href: a.path },
              ]}
            />
            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7 lg:self-center lg:pb-20">
                <span className="block h-0.5 w-10 bg-flyd-mint" aria-hidden="true" />
                <Eyebrow tone="dark" className="mt-5">
                  Nyhet fra Flyd · AI og automatisering
                </Eyebrow>
                <h1 className="mt-5 font-display text-display-xl font-semibold text-flyd-sand">
                  <span className="block">{a.h1Linjer[0]}</span>
                  <span className="block text-flyd-mint">{a.h1Linjer[1]}</span>
                </h1>
                <p className="mt-8 max-w-2xl font-display text-ingress font-medium text-flyd-dempet">{a.ingress}</p>
                <p className="mt-6 text-[15px] text-flyd-dempet">
                  Publisert <time dateTime={a.published}>{formatDato(a.published)}</time>.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <ButtonLink href={kontakt} variant="primary-dark" withArrow>
                    Be om en demo
                  </ButtonLink>
                  <ButtonLink href={aiSiden} variant="secondary-dark">
                    Se alt vi gjør med AI
                  </ButtonLink>
                </div>
              </div>
              <div className="lg:col-span-5 lg:self-end">
                <FloydFigur priority />
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* UTFORDRINGEN */}
      <Section tone="sand" id="utfordringen">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.utfordringen.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>
              <Linjer linjer={a.utfordringen.tittel} />
            </h2>
            <p className={`mt-6 max-w-2xl ${ingress}`}>{a.utfordringen.tekst}</p>
          </div>
          <ul aria-label="Der tallene ligger i dag" className="mt-10 flex max-w-4xl flex-wrap gap-3" data-reveal>
            {a.utfordringen.kaos.map((k, i) => (
              <li
                key={k}
                className={clsx(
                  'rounded-flis border-[1.5px] border-dashed border-flyd-teal px-4 py-2 text-[15px] text-flyd-petrol',
                  SKRAA[i % SKRAA.length],
                )}
              >
                {k}
              </li>
            ))}
          </ul>
          <p
            className="on-dark mt-12 max-w-4xl rounded-kort bg-flyd-skog px-7 py-8 font-display text-[22px] font-medium leading-[1.4] text-flyd-sand md:px-10 md:text-[26px]"
            data-reveal
          >
            {a.utfordringen.sporsmal[0]}
            <span className="text-flyd-mint">{a.utfordringen.sporsmal[1]}</span>
            {a.utfordringen.sporsmal[2]}
          </p>
        </Container>
      </Section>

      {/* MØT FLOYD – tre steg */}
      <Section tone="lysmint" id="mot-floyd">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.mote.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>{a.mote.tittel}</h2>
            <p className={`mt-6 max-w-2xl ${ingress}`}>{a.mote.tekst}</p>
          </div>
          <ol className="stagger mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {a.mote.steg.map((s, i) => (
              <li
                key={s.tittel}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                className="rounded-kort bg-flyd-sand p-7"
              >
                <span aria-hidden="true" className="font-display text-[44px] font-semibold leading-none tabular-nums text-flyd-rust">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-[22px] font-semibold leading-tight">{s.tittel}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-flyd-skifer">{s.tekst}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ALT HENGER SAMMEN – Petrol som seksjonsskille, systemene som brikker */}
      <Section tone="petrol" id="systemene" flyt>
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6" data-reveal>
              <Eyebrow tone="petrol">{a.systemer.kicker}</Eyebrow>
              <h2 className={`mt-5 ${h2} text-flyd-sand`}>
                <Linjer linjer={a.systemer.tittel} />
              </h2>
              <p className="mt-6 max-w-xl text-[18px] leading-[1.65] text-flyd-dempet">{a.systemer.tekst}</p>
            </div>
            <div className="lg:col-span-6" data-reveal>
              <div className="rounded-bilde bg-flyd-skog p-4 sm:p-7">
                <p className="flex items-center gap-3 text-[13px] font-bold uppercase leading-[1.2] tracking-[0.12em] text-flyd-mint">
                  <FloydHode className="h-10 w-10" />
                  Floyd leser på tvers av
                </p>
                <ul className="mt-6 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2">
                  {a.systemer.liste.map((s) => (
                    <li key={s.navn} className="flex items-center gap-2.5 rounded-flis bg-flyd-petrol px-3 py-4 sm:gap-3 sm:px-4">
                      <FlydIcon name={s.ikon} className="h-5 w-5 flex-shrink-0 text-flyd-mint sm:h-6 sm:w-6" />
                      {/* «Prosjekt­styring» har myk bindestrek, så den brytes på smale skjermer. */}
                      <span className="min-w-0 text-[15px] font-medium leading-snug text-flyd-sand">
                        {s.navn.replace('Prosjektstyring', 'Prosjekt\u00ADstyring')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* SLIK SER DET UT – samtalen med Floyd */}
      <Section tone="sand" id="slik-ser-det-ut">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6" data-reveal>
              <Eyebrow>{a.samtale.kicker}</Eyebrow>
              <h2 className={`mt-5 ${h2}`}>
                <Linjer linjer={a.samtale.tittel} />
              </h2>
              <p className={`mt-6 ${ingress}`}>{a.samtale.tekst}</p>
            </div>
            <div className="lg:col-span-6" data-reveal>
              <AiSamtale etikett={a.samtale.etikett} meldinger={a.samtale.meldinger} floyd />
            </div>
          </div>
        </Container>
      </Section>

      {/* SPØRSMÅL – boblene veksler mellom Sand og Petrol */}
      <Section tone="lysmint" id="sporsmal">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.sporsmal.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>{a.sporsmal.tittel}</h2>
          </div>
          <ul aria-label={`Eksempler på spørsmål til Floyd`} className="mt-10 max-w-4xl gap-4 sm:columns-2" data-reveal>
            {a.sporsmal.liste.map((q, i) => (
              <li
                key={q}
                className={clsx(
                  'mb-4 break-inside-avoid rounded-kort px-5 py-4 font-display text-[18px] font-semibold leading-[1.4]',
                  i % 2 === 0
                    ? 'rounded-bl-[4px] bg-flyd-sand text-flyd-skog'
                    : 'rounded-br-[4px] bg-flyd-petrol text-flyd-sand',
                )}
              >
                «{q}»
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* FØR OG ETTER */}
      <Section tone="sand" id="for-og-etter">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.forEtter.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>{a.forEtter.tittel}</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            <div className="rounded-kort bg-flyd-lysmint p-7 md:p-9" data-reveal>
              <h3 className="text-[13px] font-bold uppercase leading-[1.2] tracking-[0.12em] text-flyd-skog">
                {a.forEtter.idag.tittel}
              </h3>
              <ol className="mt-6 border-t border-flyd-linje-mint">
                {a.forEtter.idag.steg.map((s, i) => (
                  <li key={s} className="flex items-baseline gap-4 border-b border-flyd-linje-mint py-3 text-[17px] text-flyd-skifer">
                    <span aria-hidden="true" className="font-display text-[15px] font-semibold tabular-nums text-flyd-petrol">
                      {i + 1}
                    </span>
                    <span className="line-through decoration-flyd-korall decoration-2">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="on-dark flex flex-col justify-between rounded-kort bg-flyd-skog p-7 md:p-9" data-reveal>
              <h3 className="text-[13px] font-bold uppercase leading-[1.2] tracking-[0.12em] text-flyd-korall">
                {a.forEtter.medFloyd.tittel}
              </h3>
              <p className="mt-8 font-display text-[32px] font-semibold leading-[1.15] text-flyd-sand md:text-[40px]">
                {a.forEtter.medFloyd.linjer.map((l, i) => (
                  <span key={l} className={clsx('block', i === a.forEtter.medFloyd.linjer.length - 1 && 'text-flyd-mint')}>
                    {l}
                  </span>
                ))}
              </p>
              <p className="mt-8 text-[17px] leading-[1.6] text-flyd-dempet">{a.forEtter.medFloyd.tekst}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* MER ENN SVAR */}
      <Section tone="lysmint" id="mer-enn-svar">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.merEnnSvar.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>{a.merEnnSvar.tittel}</h2>
            <p className={`mt-6 max-w-2xl ${ingress}`}>{a.merEnnSvar.tekst}</p>
          </div>
          <ul className="stagger mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {a.merEnnSvar.kort.map((k, i) => (
              <li
                key={k.tittel}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                className="flex flex-col rounded-kort bg-flyd-sand p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-flis bg-flyd-lysmint text-flyd-teal">
                  <FlydIcon name={k.ikon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-[22px] font-semibold leading-tight">{k.tittel}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-flyd-skifer">{k.tekst}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* TRYGGHET */}
      <Section tone="petrol" id="trygghet" flyt>
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow tone="petrol">{a.trygghet.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2} text-flyd-sand`}>{a.trygghet.tittel}</h2>
            <p className="mt-6 max-w-2xl font-display text-ingress font-medium text-flyd-dempet">{a.trygghet.tekst}</p>
          </div>
          <ul className="stagger mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
            {a.trygghet.punkter.map((p, i) => (
              <li
                key={p.tittel}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                className="flex items-start gap-4 rounded-kort bg-flyd-skog p-6 md:p-7"
              >
                <Check aria-hidden="true" strokeWidth={2.5} className="mt-1 h-5 w-5 flex-shrink-0 text-flyd-mint" />
                <span>
                  <strong className="block font-display text-[19px] font-semibold leading-tight text-flyd-sand">
                    {p.tittel}
                  </strong>
                  <span className="mt-2 block text-[16px] leading-[1.6] text-flyd-dempet">{p.tekst}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* HISTORIEN BAK – budskapet som sitat med Korall-strek */}
      <Section tone="sand" id="historien-bak">
        <Container>
          <figure className="max-w-4xl" data-reveal>
            <Eyebrow>{a.historien.kicker}</Eyebrow>
            <h2 className="sr-only">Vi bygde Floyd til oss selv først</h2>
            <blockquote className="mt-8 border-l-4 border-flyd-korall pl-6 font-display text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-[1.15] text-flyd-skog md:pl-8">
              <Linjer linjer={a.historien.sitat} />
            </blockquote>
            <figcaption className={`mt-8 max-w-2xl pl-7 md:pl-9 ${brod}`}>{a.historien.tekst}</figcaption>
          </figure>
        </Container>
      </Section>

      {/* FLYD BAK */}
      <Section tone="lysmint" id="flyd-bak">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.flydBak.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>{a.flydBak.tittel}</h2>
          </div>
          <ol className="stagger mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {a.flydBak.punkter.map((p, i) => (
              <li
                key={p.tittel}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                className="rounded-kort bg-flyd-sand p-7"
              >
                <span aria-hidden="true" className="font-display text-[32px] font-semibold leading-none tabular-nums text-flyd-rust">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-[22px] font-semibold leading-tight">{p.tittel}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-flyd-skifer">{p.tekst}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10" data-reveal>
            <TextLink href={aiSiden}>Se alt vi gjør med AI og automatisering</TextLink>
          </p>
        </Container>
      </Section>

      {/* KOM I GANG – tre steg med farget topplinje */}
      <Section tone="sand" id="kom-i-gang">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{a.komIGang.kicker}</Eyebrow>
            <h2 className={`mt-5 ${h2}`}>{a.komIGang.tittel}</h2>
          </div>
          <ol className="stagger mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
            {a.komIGang.steg.map((s, i) => (
              <li
                key={s.tittel}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                className="border-t-2 border-flyd-teal pt-6"
              >
                <span aria-hidden="true" className="font-display text-[24px] font-semibold leading-none tabular-nums text-flyd-rust">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-[20px] font-semibold leading-tight">{s.tittel}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-flyd-skifer">{s.tekst}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12" data-reveal>
            <ButtonLink href={kontakt} variant="primary" withArrow>
              Be om en demo
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* SPØRSMÅL OG SVAR */}
      <Section tone="lysmint" id="faq">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <Eyebrow>{a.faq.kicker}</Eyebrow>
              <h2 className="mt-5 font-display text-display-md font-semibold">{a.faq.tittel}</h2>
            </div>
            <div className="lg:col-span-7" data-reveal>
              <div className="border-t border-flyd-linje-mint">
                {a.faq.sporsmal.map((f) => (
                  <details key={f.q} className="faq group border-b border-flyd-linje-mint">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-flis py-5 font-display text-[18px] font-semibold text-flyd-skog transition-colors duration-200 hover:text-flyd-petrol">
                      <span className="min-w-0 break-words max-sm:hyphens-auto">{f.q}</span>
                      <Plus className="faq-pil h-5 w-5 flex-shrink-0 text-flyd-teal" strokeWidth={2} aria-hidden="true" />
                    </summary>
                    <p className="faq-svar pb-6 text-[16px] leading-relaxed text-flyd-skifer">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCta
        kicker={a.avslutning.kicker}
        title={a.avslutning.tittel}
        text={a.avslutning.tekst}
        primary={{ href: kontakt, label: 'Snakk med oss' }}
        secondary={{ href: 'tel:+4748019958', label: 'Ring +47 480 19 958', external: true }}
      />
    </>
  );
}
