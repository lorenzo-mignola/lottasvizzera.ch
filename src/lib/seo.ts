import type { Metadata } from "next";
import type { Locale } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { buildAlternates, SITE_URL } from "@/lib/routes";

export interface OgImageInput {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

const defaultOgAlt: Record<Locale, string> = {
  it: "Lotta svizzera in Ticino — Associazione Ticinese di Lotta Svizzera (ATLS)",
  de: "Schwingen im Tessin — Tessiner Kantonal-Schwingerverband (TKSV)",
};

const siteNameByLocale: Record<Locale, string> = {
  it: "ATLS · Associazione Ticinese di Lotta Svizzera",
  de: "TKSV · Tessiner Kantonal-Schwingerverband",
};

export function buildPageMetadata(options: {
  locale: Locale;
  title: string;
  description: string;
  itPath: string;
  dePath: string;
  image?: OgImageInput;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const {
    locale,
    title,
    description,
    itPath,
    dePath,
    image,
    type = "website",
    noIndex = false,
  } = options;

  const canonicalPath = locale === "it"
    ? itPath
    : dePath;
  const ogImage: OgImageInput = image ?? {
    url: "/images/site/og-share.jpg",
    width: 1200,
    height: 630,
    alt: defaultOgAlt[locale],
  };

  return {
    title,
    description,
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
          alternates: {
            canonical: canonicalPath,
          },
        }
      : {
          alternates: buildAlternates(locale, itPath, dePath),
        }),
    openGraph: {
      type,
      locale: locale === "it"
        ? "it_CH"
        : "de_CH",
      alternateLocale: [
        locale === "it"
          ? "de_CH"
          : "it_CH",
      ],
      siteName: siteNameByLocale[locale],
      url: `${SITE_URL}${canonicalPath}`,
      title,
      description,
      images: [
        {
          url: ogImage.url,
          ...(ogImage.width
            ? { width: ogImage.width }
            : {}),
          ...(ogImage.height
            ? { height: ogImage.height }
            : {}),
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale) {
  const isIt = locale === "it";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SportsOrganization",
        "@id": `${SITE_URL}/#organization`,
        "name": isIt
          ? "Associazione Ticinese di Lotta Svizzera (ATLS)"
          : "Tessiner Kantonal-Schwingerverband (TKSV)",
        "alternateName": isIt
          ? [
              "ATLS",
              "Tessiner Kantonal-Schwingerverband (TKSV)",
              "Tessiner Kantonaler Schwingerverband",
            ]
          : [
              "TKSV",
              "Associazione Ticinese di Lotta Svizzera (ATLS)",
              "Tessiner Kantonaler Schwingerverband",
            ],
        "description": isIt
          ? "Associazione che promuove la lotta svizzera (Schwingen) nel Canton Ticino con allenamenti gratuiti a Sigirino, eventi dimostrativi e feste cantonali."
          : "Verband zur Förderung des Schwingens im Kanton Tessin mit kostenlosem Training in Sigirino, Vorführungen und Kantonalschwingfesten.",
        "url": `${SITE_URL}/${locale}`,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/images/brand/logo.png`,
          "width": 495,
          "height": 383,
        },
        "image": `${SITE_URL}/images/site/og-share.jpg`,
        "sport": isIt ? "Lotta svizzera (Schwingen)" : "Schwingen",
        "knowsAbout": [
          "Lotta svizzera",
          "Schwingen",
          "Eidgenössischer Schwingerverband (ESV)",
          "Innerschweizer Schwingerverband (ISV)",
        ],
        "email": clubInfo.email,
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": clubInfo.email,
          "availableLanguage": ["Italian", "German"],
        },
        "foundingDate": "2012-08-13",
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": isIt ? "Canton Ticino" : "Kanton Tessin",
        },
        "sameAs": [clubInfo.instagramUrl],
        "memberOf": [
          {
            "@type": "SportsOrganization",
            "name": "Innerschweizer Schwingerverband (ISV)",
            "url": clubInfo.links.isv,
          },
          {
            "@type": "SportsOrganization",
            "name": "Eidgenössischer Schwingerverband (ESV)",
            "url": clubInfo.links.esv,
          },
        ],
        "location": {
          "@id": `${SITE_URL}/#venue`,
        },
      },
      {
        "@type": "SportsActivityLocation",
        "@id": `${SITE_URL}/#venue`,
        "name": isIt
          ? "CMFG Arena — Palestra ATLS"
          : "CMFG Arena — TKSV-Schwinghalle",
        "description": isIt
          ? "Palestra dedicata alla lotta svizzera con campo di segatura da 60 m², spogliatoi e servizi igienici."
          : "Eigene Schwinghalle mit rund 60 m² Sägemehlplatz, Umkleideräumen und sanitären Anlagen.",
        "url": `${SITE_URL}/${isIt ? "it/allenamenti" : "de/training"}`,
        "image": `${SITE_URL}/images/site/palestra.webp`,
        "hasMap": clubInfo.training.venue.googleMapsSearchUrl,
        "isAccessibleForFree": true,
        "parentOrganization": {
          "@id": `${SITE_URL}/#organization`,
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": clubInfo.training.venue.street,
          "postalCode": "6806",
          "addressLocality": "Sigirino",
          "addressRegion": "TI",
          "addressCountry": "CH",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 46.0774,
          "longitude": 8.9143,
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Thursday",
            "opens": "18:30",
            "closes": "20:00",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": siteNameByLocale[locale],
        "inLanguage": ["it-CH", "de-CH"],
        "publisher": {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": `${SITE_URL}${item.path}`,
    })),
  };
}

export const CONTENT_LAST_MODIFIED_ISO = "2026-12-06";

export function buildArticleJsonLd(options: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image: string;
  section: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const isIt = options.locale === "it";
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": options.title,
    "description": options.description,
    "url": `${SITE_URL}${options.path}`,
    "inLanguage": isIt
      ? "it-CH"
      : "de-CH",
    "articleSection": options.section,
    "about": {
      "@type": "Thing",
      "name": isIt ? "Lotta svizzera (Schwingen)" : "Schwingen",
    },
    "datePublished": options.datePublished ?? "2026-04-01",
    "dateModified": options.dateModified ?? CONTENT_LAST_MODIFIED_ISO,
    "image": `${SITE_URL}${options.image}`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}${options.path}`,
    },
    "author": {
      "@id": `${SITE_URL}/#organization`,
    },
    "publisher": {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildCollectionJsonLd(options: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  items: Array<{ name: string; description: string; path: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": options.name,
    "description": options.description,
    "url": `${SITE_URL}${options.path}`,
    "inLanguage": options.locale === "it"
      ? "it-CH"
      : "de-CH",
    "isPartOf": {
      "@id": `${SITE_URL}/#website`,
    },
    "about": {
      "@type": "Thing",
      "name": options.locale === "it"
        ? "Lotta svizzera (Schwingen)"
        : "Schwingen",
    },
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": options.items.map((item, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": item.name,
        "description": item.description,
        "url": `${SITE_URL}${item.path}`,
      })),
    },
  };
}

export function buildWebPageJsonLd(options: {
  type: "AboutPage" | "ContactPage";
  locale: Locale;
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": options.type,
    "name": options.name,
    "description": options.description,
    "url": `${SITE_URL}${options.path}`,
    "inLanguage": options.locale === "it"
      ? "it-CH"
      : "de-CH",
    "isPartOf": {
      "@id": `${SITE_URL}/#website`,
    },
    "mainEntity": {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildFaqJsonLd(
  items: Array<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };
}
