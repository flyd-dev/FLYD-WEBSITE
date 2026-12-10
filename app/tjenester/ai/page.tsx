import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, Plus } from 'lucide-react';
import Container from '@/components/Container';
import Section from '@/components/Section';
import Eyebrow from '@/components/Eyebrow';
import Breadcrumbs from '@/components/Breadcrumbs';
import NumberedList from '@/components/NumberedList';
import FlydIcon from '@/components/FlydIcon';
import AiSamtale from '@/components/AiSamtale';
import { FloydFigur, FloydHode } from '@/components/Floyd';
import ClosingCta from '@/components/ClosingCta';
import JsonLd from '@/components/JsonLd';
import { UtkastBanner } from '@/components/Bekreft';
import { ButtonLink, TextLink } from '@/components/Button';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { serviceUrl, visibleServices } from '@/data/services';
import { ai } from '@/data/ai';

/**
 * AI og automatisering har egen side i stedet for TjenesteMal: et rent AI-budskap
 * til kampanjen, med bilde av folkene i toppen, en AI-samtale som illustrasjon ved
 * problemet (det er Floyd som svarer), tjenestene, Floyd (vår egen AI, #floyd) og
 * spørsmål og svar. Tekstene står i data/ai.ts. Status styres av tjenesten i
 * data/services.ts.
 */
const tjeneste = visibleServices.find((s) => s.slug === 'ai');
const utkast = tjeneste?.status === 'utkast';

export const metadata: Metadata = {
  ...pageMetadata({
    title: ai.meta.title,
    description: ai.meta.description,
    path: '/tjenester/ai/',
  }),
  ...(utkast ? { robots: { index: false, follow: false } } : {}),
};

export default function AiPage() {
  if (!tjeneste) notFound();
  const kontakt = `/kontakt?tema=${encodeURIComponent(tjeneste.tema.toLowerCase())}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}${serviceUrl(tjeneste)}#service`,
    name: tjeneste.title,
    description: tjeneste.short,
    url: `${siteUrl}${serviceUrl(tjeneste)}`,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Rogaland' },
      { '@type': 'AdministrativeArea', name: 'Agder' },
    ],
    subjectOf: {
      '@type': 'FAQPage',
      mainEntity: ai.faq.sporsmal.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  };

  return (
    <>
      {utkast && <UtkastBanner />}
      <JsonLd data={serviceJsonLd} />

      {/* TOPP: budskapet til venstre, en AI-samtale som illustrasjon til høyre */}
      <Section tone="sand" className="pt-10 md:pt-14">
        <Container>
          <Breadcrumbs
            items={[
              { name: 'Tjenester', href: '/tjenester/' },
              { name: tjeneste.title, href: serviceUrl(tjeneste) },
            ]}
          />
          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow>{ai.topp.kicker}</Eyebrow>
              <h1 className="mt-6 font-display text-display-xl font-semibold">{ai.topp.tittel}</h1>
              <span aria-hidden="true" className="aksentlinje mt-6 block h-1 w-24 rounded-pille bg-flyd-teal" />
              <p className="mt-8 max-w-2xl font-display text-ingress font-medium text-flyd-petrol">{ai.topp.ingress}</p>
              <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-flyd-skifer">{ai.topp.tekst}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink href={kontakt} variant="primary" withArrow>
                  Snakk med oss
                </ButtonLink>
                <ButtonLink href="tel:+4748019958" variant="secondary" external>
                  Ring +47 480 19 958
                </ButtonLink>
              </div>
              {/* Snarvei ned til Floyd-seksjonen. Pille fordi den er en lenke. */}
              <Link
                href="#floyd"
                className="group mt-8 inline-flex items-center gap-3 rounded-pille bg-flyd-lysmint py-1.5 pl-1.5 pr-5 text-[15px] leading-snug text-flyd-skog transition-colors duration-200 hover:bg-flyd-linje-mint active:bg-flyd-linje-mint"
              >
                <FloydHode className="h-9 w-9 bg-flyd-sand" />
                <span>
                  <span className="font-semibold">Nyhet:</span> møt Floyd,{' '}
                  <span className="whitespace-nowrap">AI-assistenten</span> vår
                </span>
                <ArrowDown
                  aria-hidden="true"
                  strokeWidth={2}
                  className="h-4 w-4 flex-shrink-0 text-flyd-petrol transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </Link>
            </div>
            {tjeneste.image && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-bilde bg-flyd-lysmint">
                  <Image
                    src={tjeneste.image.src}
                    alt={tjeneste.image.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* PROBLEMET – Petrol som seksjonsskille. Samtalen til høyre viser «koblingen til
          virkeligheten»: svar fra dataene og et ordreutkast som et menneske godkjenner. */}
      <Section tone="petrol" flyt>
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6" data-reveal>
              <Eyebrow tone="petrol">{ai.problem.kicker}</Eyebrow>
              <h2 className="mt-5 font-display text-display-lg font-semibold text-flyd-sand">{ai.problem.tittel}</h2>
              <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-flyd-dempet">{ai.problem.tekst}</p>
              <blockquote className="mt-10 max-w-xl border-l-2 border-flyd-mint pl-6 font-display text-[22px] font-medium leading-[1.4] text-flyd-sand md:text-[24px]">
                {ai.problem.sitat}
              </blockquote>
              <p className="mt-8 text-[17px] font-medium text-flyd-sand">{ai.problem.avslutning}</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8" data-reveal>
              <AiSamtale etikett={ai.samtale.etikett} meldinger={ai.samtale.meldinger} floyd />
            </div>
          </div>
        </Container>
      </Section>

      {/* TJENESTENE – seks kort, ikonene fra Flyds ikonsett */}
      <Section tone="lysmint">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{ai.tjenester.kicker}</Eyebrow>
            <h2 className="mt-5 font-display text-display-lg font-semibold">{ai.tjenester.tittel}</h2>
          </div>
          <ul className="stagger mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {ai.tjenester.punkter.map((p, i) => (
              <li
                key={p.tittel}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                className="flex flex-col rounded-kort bg-flyd-sand p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-flis bg-flyd-lysmint text-flyd-teal">
                  <FlydIcon name={p.ikon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-[22px] font-semibold leading-tight">{p.tittel}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-flyd-skifer">{p.tekst}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* HVORFOR FLYD */}
      <Section tone="sand">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <Eyebrow>{ai.hvorfor.kicker}</Eyebrow>
              <h2 className="mt-5 font-display text-display-lg font-semibold">{ai.hvorfor.tittel}</h2>
              <p className="mt-6 max-w-md text-[17px] leading-[1.65] text-flyd-skifer">{ai.hvorfor.tekst}</p>
            </div>
            <div className="lg:col-span-7">
              <NumberedList
                icons={ai.hvorfor.punkter.map((p) => p.ikon)}
                items={ai.hvorfor.punkter.map((p) => (
                  <Fragment key={p.tittel}>
                    <strong className="block font-display text-[20px] font-semibold leading-tight">{p.tittel}</strong>
                    <span className="mt-2 block text-[16px] text-flyd-skifer">{p.tekst}</span>
                  </Fragment>
                ))}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* FLOYD – vår egen AI, nå med navn og figur. Skog, og Floyd står i Korall-sirkelen
          (sidens aksentflate) på kanten ned mot Lys mint-seksjonen under, derfor ingen
          bunnmarg. Ankeret #floyd brukes fra forsiden og nyhetsbrev. */}
      <Section tone="skog" id="floyd" className="overflow-hidden !pb-0">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-6 lg:self-center lg:pb-28" data-reveal>
              <Eyebrow tone="dark">{ai.floyd.kicker}</Eyebrow>
              <h2 className="mt-5 font-display text-display-lg font-semibold text-flyd-sand">{ai.floyd.tittel}</h2>
              <p className="mt-6 max-w-xl font-display text-ingress font-medium text-flyd-mint">{ai.floyd.ingress}</p>
              {ai.floyd.tekst.map((t) => (
                <p key={t} className="mt-5 max-w-xl text-[17px] leading-[1.65] text-flyd-dempet">
                  {t}
                </p>
              ))}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <ButtonLink href={kontakt} variant="secondary-dark">
                  {ai.floyd.lenke}
                </ButtonLink>
                <TextLink href={ai.floyd.artikkel.href} tone="dark">
                  {ai.floyd.artikkel.tekst}
                </TextLink>
              </div>
            </div>
            <div className="lg:col-span-6">
              <FloydFigur sporsmal={ai.floyd.sporsmal} />
            </div>
          </div>
        </Container>
      </Section>

      {/* SLIK JOBBER VI – fire steg med farget topplinje */}
      <Section tone="lysmint">
        <Container>
          <div className="max-w-3xl" data-reveal>
            <Eyebrow>{ai.prosess.kicker}</Eyebrow>
            <h2 className="mt-5 font-display text-display-lg font-semibold">{ai.prosess.tittel}</h2>
          </div>
          <ol className="stagger mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ai.prosess.steg.map((s, i) => (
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
        </Container>
      </Section>

      {/* Kundecase kommer her, mellom stegene og spørsmålene, når en ekte case med
          samtykke og dokumenterbare tall er klar. */}

      {/* SPØRSMÅL OG SVAR */}
      <Section tone="sand">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <Eyebrow>{ai.faq.kicker}</Eyebrow>
              <h2 className="mt-5 font-display text-display-md font-semibold">{ai.faq.tittel}</h2>
            </div>
            <div className="lg:col-span-7" data-reveal>
              <div className="border-t border-flyd-linje-sand">
                {ai.faq.sporsmal.map((f) => (
                  <details key={f.q} className="faq group border-b border-flyd-linje-sand">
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
        kicker={ai.avslutning.kicker}
        title={ai.avslutning.tittel}
        text={ai.avslutning.tekst}
        primary={{ href: kontakt, label: 'Snakk med oss' }}
      />
    </>
  );
}
