import type { Metadata } from "next";
import { Fraunces, Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/features/common/components/site-header";
import { SiteFooter } from "@/features/common/components/site-footer";
import {
  ScrollProgressRule,
  TitleBlock,
  TitleBlockProvider,
} from "@/features/common/components/title-block";
import { aggregate, firm } from "@/content/projects";

/* Display — warmth. Low weight, tight leading, the SOFT and WONK axes loaded
   so the optical-size setting in globals.css has something to move. */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
});

/* Body — neutral and generous. */
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

/* Utility — precision. Dimensions, areas, years, sheet numbers, form hints. */
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(firm.siteUrl),
  title: {
    default: "BKJ Solutions — interiors, renovation and turnkey fit-out",
    template: "%s — BKJ Solutions",
  },
  description:
    "Interior design, renovation and turnkey fit-out across Sydney and regional NSW. We measure the site before we quote, so the estimate does not move.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: firm.name,
    url: firm.siteUrl,
    title: "BKJ Solutions — interiors, renovation and turnkey fit-out",
    description:
      "Interior design, renovation and turnkey fit-out across Sydney and regional NSW.",
  },
  alternates: { canonical: "/" },
};

/** LocalBusiness and AggregateRating, both built from the real project data. */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${firm.siteUrl}/#business`,
    name: firm.name,
    legalName: firm.legalName,
    url: firm.siteUrl,
    telephone: firm.phone,
    email: firm.email,
    foundingDate: String(firm.founded),
    address: {
      "@type": "PostalAddress",
      addressLocality: firm.address.locality,
      addressRegion: firm.address.region,
      addressCountry: firm.address.country,
    },
    areaServed: ["Wollongong", "Illawarra", "Sydney", "New South Wales"],
    knowsAbout: [
      "Residential interiors",
      "Commercial and retail fit-out",
      "Renovation and remodelling",
      "Turnkey project management",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: aggregate.overall,
      reviewCount: aggregate.count,
      bestRating: 5,
      worstRating: 1,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${fraunces.variable} ${geist.variable} ${plexMono.variable}`}
    >
      <body className="min-h-dvh">
        <JsonLd />
        <a
          href="#main"
          className="type-mono-xs sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:border focus:border-brass focus:bg-ink focus:px-4 focus:py-3 focus:text-on-ink"
        >
          Skip to content
        </a>
        <TitleBlockProvider>
          <ScrollProgressRule />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <TitleBlock />
        </TitleBlockProvider>
      </body>
    </html>
  );
}
