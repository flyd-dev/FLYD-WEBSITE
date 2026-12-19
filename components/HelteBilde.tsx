'use client';

/**
 * Heltebildet på forsiden som vanlig <img> med srcset.
 *
 * Ligger i en klientkomponent av samme grunn som ForhandslastBilde: React 19
 * lager selv et forhåndslastingshint for <img> i serverkomponenter, og hintet
 * følger med når Next.js forhåndshenter lenker til forsiden. Da hentet
 * nettleseren bildet på alle sider med lenke dit.
 */
export default function HelteBilde({
  src,
  srcSet,
  sizes,
  alt,
  className,
}: {
  src: string;
  srcSet: string;
  sizes: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} fetchPriority="high" decoding="async" className={className} />
  );
}
