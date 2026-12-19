import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { visUtkast } from '@/lib/utkast';
import ErpMal from '@/components/maler/ErpMal';
import SammenligningMal from '@/components/maler/SammenligningMal';
import { visibleErpSystems, getErpBySlug, erpComparisonStatus, erpUrl } from '@/data/services';

/**
 * Undersider under ERP: /tjenester/erp/[system]/ og /tjenester/erp/sammenligning/.
 * Innholdet ligger i erpSystems i data/services.ts.
 *
 * Statisk eksport tåler ikke en tom liste her. Er alle systemsidene utkast,
 * lages bare en skjult plassholder (noindex, ikke i sitemap, ingen lenker
 * til den) som viser 404-innholdet.
 */

const PLASSHOLDER = '_ingen';
const comparisonVisible = erpComparisonStatus === 'publisert' || visUtkast;

export function generateStaticParams() {
  const params = [
    ...visibleErpSystems.map((e) => ({ tjeneste: 'erp', system: e.slug })),
    ...(comparisonVisible ? [{ tjeneste: 'erp', system: 'sammenligning' }] : []),
  ];
  return params.length ? params : [{ tjeneste: 'erp', system: PLASSHOLDER }];
}

type Props = { params: Promise<{ tjeneste: string; system: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tjeneste, system } = await params;
  const noindex = { robots: { index: false, follow: false } };
  if (tjeneste !== 'erp') return { title: 'Fant ikke siden', ...noindex };
  if (system === 'sammenligning' && comparisonVisible) {
    return {
      ...pageMetadata({
        title: 'Sammenligning av ERP-systemer',
        description:
          'Tripletex, Visma Business NXT, Uni Micro og PowerOffice Go sammenlignet av Flyds konsulenter.',
        path: '/tjenester/erp/sammenligning/',
      }),
      ...(erpComparisonStatus === 'utkast' ? noindex : {}),
    };
  }
  const e = getErpBySlug(system);
  if (!e) return { title: 'Fant ikke siden', ...noindex };
  return {
    ...pageMetadata({
      title: `${e.name}: valg, innføring og integrasjoner`,
      description: e.description,
      path: erpUrl(e),
    }),
    ...(e.status === 'utkast' ? noindex : {}),
  };
}

export default async function ErpSide({ params }: Props) {
  const { tjeneste, system } = await params;
  if (tjeneste !== 'erp') notFound();
  if (system === 'sammenligning' && comparisonVisible) return <SammenligningMal />;
  const e = getErpBySlug(system);
  if (!e) notFound();
  return <ErpMal system={e} />;
}
