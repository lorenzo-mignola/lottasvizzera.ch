import type { Locale } from "@/types/locale";
import { SITE_URL } from "@/lib/routes/definitions";

export const CONTENT_LAST_MODIFIED_ISO = "2026-12-06";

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
    "inLanguage": isIt ? "it-CH" : "de-CH",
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
  const isIt = options.locale === "it";
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": options.name,
    "description": options.description,
    "url": `${SITE_URL}${options.path}`,
    "inLanguage": isIt ? "it-CH" : "de-CH",
    "isPartOf": {
      "@id": `${SITE_URL}/#website`,
    },
    "about": {
      "@type": "Thing",
      "name": isIt ? "Lotta svizzera (Schwingen)" : "Schwingen",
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
