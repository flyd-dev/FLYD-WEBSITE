import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { offices, getOfficeBySlug, atOffice } from "@/data/offices";
import { getKontorside } from "@/data/kontorsider";
import KontorMal from "@/components/maler/KontorMal";

export function generateStaticParams() {
  return offices.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const office = getOfficeBySlug(slug);
  if (!office) return { title: "Kontor ikke funnet" };
  const side = getKontorside(office.slug);
  if (side) {
    return pageMetadata({
      absoluteTitle: side.title,
      description: side.description,
      path: `/kontor/${office.slug}/`,
      image: side.image,
    });
  }
  const description =
    office.meta?.description ??
    `${office.blurb} Regnskap, rådgivning og teknologi – lokalt ${atOffice(office)}.`;
  if (office.meta) {
    return pageMetadata({
      absoluteTitle: office.meta.title,
      description,
      path: `/kontor/${office.slug}/`,
      image: office.meta.image,
    });
  }
  return pageMetadata({
    absoluteTitle: `Flyd ${office.city} – autorisert regnskapsfører ${atOffice(office)}`,
    description,
    path: `/kontor/${office.slug}/`,
  });
}

// Alle kontorene bruker samme mal (components/maler/KontorMal.tsx).
export default async function KontorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const office = getOfficeBySlug(slug);
  if (!office) notFound();
  return <KontorMal office={office} />;
}
