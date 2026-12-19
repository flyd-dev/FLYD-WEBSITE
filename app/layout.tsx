import type { Metadata } from "next";
import { DM_Sans, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PointerFx from "@/components/PointerFx";
import Reveal from "@/components/Reveal";
import ScrollToTop from "@/components/ScrollToTop";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import { offices, openingHours } from "@/data/offices";
import { getKontorside } from "@/data/kontorsider";
import { allTeam } from "@/data/team";
import { kombinerbareTjenester, uavhengigeTjenester, serviceUrl } from "@/data/services";
import type { MenyTjeneste } from "@/components/TjenesteMeny";

// Designmanualen: Poppins (500 ingress, 600 overskrifter og tall) og
// DM Sans (400 brødtekst, 500 knapper, 700 kickers). Kursiv (400, til sitater)
// er ikke med før det kommer sitater på sidene: den ble forhåndslastet med høy
// prioritet (40 kB) og konkurrerte med heltebildet på forsiden. Legg den da inn
// i et eget DM_Sans-kall med `preload: false`.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.flyd.no"),
  verification: {
    google: "etU_ZA2jeyyDin4pgdzxqQzG6LLkLYft9oiBM0HhzPA",
  },
  title: {
    default: "Flyd AS – regnskapsfører, revisor og ERP på Sør-Vestlandet",
    template: "%s · Flyd",
  },
  description:
    "Flyd er et kompetansehus for økonomi og teknologi. Vi hjelper bedrifter med regnskap, revisjon, rådgivning, ERP og integrasjoner – lokalt i Sør-Vest-Norge.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "nb_NO",
    url: "https://www.flyd.no/",
    siteName: "Flyd AS",
    title: "Flyd AS – regnskapsfører, revisor og ERP på Sør-Vestlandet",
    description:
      "Et kompetansehus for økonomi og teknologi. Vi hjelper bedrifter med regnskap, revisjon, rådgivning, ERP og integrasjoner.",
    images: [
      {
        url: "https://www.flyd.no/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Flyd – Regnskap, rådgivning og teknologi i samme hus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flyd AS – regnskapsfører, revisor og ERP på Sør-Vestlandet",
    description:
      "Et kompetansehus for økonomi og teknologi. Vi hjelper bedrifter med regnskap, revisjon, rådgivning, ERP og integrasjoner.",
    images: ["https://www.flyd.no/opengraph-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-512.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon-32.png",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

// Tjenestene i nedtrekksmenyen under «Tjenester». Revisjon står sist: under en strek når de andre
// går opp i hele rader, ellers på den tomme plassen ved siden av den siste (TjenesteMeny).
const menyTjenester: MenyTjeneste[] = [
  ...kombinerbareTjenester.map((t) => ({ title: t.title, short: t.short, icon: t.icon, href: serviceUrl(t) })),
  ...uavhengigeTjenester.map((t) => ({ title: t.title, short: t.short, icon: t.icon, href: serviceUrl(t), separat: true })),
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl = "https://www.flyd.no";
  const orgId = `${siteUrl}/#organization`;

  const organization = {
    "@type": ["Organization", "AccountingService"],
    "@id": orgId,
    name: "Flyd",
    alternateName: ["Flyd AS"],
    legalName: "Flyd AS",
    url: siteUrl,
    logo: `${siteUrl}/brand/flyd-teal.png`,
    image: `${siteUrl}/brand/flyd-teal.png`,
    email: "support@flyd.no",
    telephone: "+4748019958",
    description:
      "Flyd er et kompetansehus for økonomi og teknologi som hjelper bedrifter med regnskap, revisjon, rådgivning, ERP og integrasjoner, med kontorer i Sør-Vest-Norge.",
    // Alle sjekket med curl 16.10.2026. Bare lenker som viser en ekte side.
    sameAs: [
      "https://www.linkedin.com/company/flyd-as/",
      "https://www.facebook.com/flyd.no",
      "https://www.proff.no/selskap/flyd-as/sandnes/bedriftsr%C3%A5dgivning/IFFVMXI043Z",
      "https://www.wikidata.org/wiki/Q141747053",
    ],
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: allTeam.length,
    },
    memberOf: {
      "@type": "Organization",
      name: "Regnskap Norge",
      url: "https://www.regnskapnorge.no/",
    },
    // Forretningsadressen i Enhetsregisteret (data.brreg.no), sjekket 16.10.2026.
    // Hentes ikke fra kontorlista, så rekkefølgen der ikke flytter hovedadressen.
    // Org.nr. (vatID/taxID) er tatt ut til nytt nummer er klart etter fusjonen med Liit.
    address: {
      "@type": "PostalAddress",
      streetAddress: "Grenseveien 21",
      postalCode: "4313",
      addressLocality: "Sandnes",
      addressCountry: "NO",
    },
    areaServed: offices.map((o) => ({ "@type": "City", name: o.city })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+4748019958",
        email: "support@flyd.no",
        areaServed: "NO",
        availableLanguage: ["Norwegian", "English"],
      },
    ],
  };

  const localBusinesses = offices.map((o) => ({
    "@type": ["LocalBusiness", "AccountingService"],
    "@id": `${siteUrl}/#office-${o.city.toLowerCase()}`,
    name: getKontorside(o.slug)?.schemaName ?? `Flyd ${o.city}`,
    parentOrganization: { "@id": orgId },
    url: `${siteUrl}/kontor/${o.slug}/`,
    // Fasadebildet, som på kontorsiden (KontorMal). Logoen står på organisasjonen.
    image: `${siteUrl}${o.image?.src ?? "/brand/flyd-teal.png"}`,
    telephone: "+4748019958",
    email: "support@flyd.no",
    address: {
      "@type": "PostalAddress",
      ...(o.street && { streetAddress: o.street }),
      postalCode: o.postal.split(" ")[0],
      addressLocality: o.postal.split(" ").slice(1).join(" "),
      addressCountry: "NO",
    },
    ...(o.lat != null &&
      o.lng != null && {
        geo: { "@type": "GeoCoordinates", latitude: o.lat, longitude: o.lng },
      }),
    ...(o.mapsUrl && { hasMap: o.mapsUrl }),
    openingHoursSpecification: openingHours.schema,
  }));

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: "Flyd",
    inLanguage: "nb-NO",
    publisher: { "@id": orgId },
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [organization, website, ...localBusinesses],
  };

  return (
    <html lang="nb" data-scroll-behavior="smooth" className={`${poppins.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-pille focus:bg-flyd-skog focus:text-flyd-sand focus:px-4 focus:py-2"
        >
          Hopp til hovedinnhold
        </a>
        <div className="lesefremdrift" aria-hidden="true" />
        <Header tjenester={menyTjenester} />
        <main id="main">{children}</main>
        <Footer />
        <ScrollToTop />
        <Reveal />
        <PointerFx />
        <CookieConsent />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
