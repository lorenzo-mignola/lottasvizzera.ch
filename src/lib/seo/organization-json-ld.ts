import type { Locale } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { SITE_URL } from "@/lib/routes/definitions";
import { siteNameByLocale } from "@/lib/seo/metadata";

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
