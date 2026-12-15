import type { Metadata } from "next";
import type { Locale } from "@/types/locale";
import { SITE_URL } from "@/lib/routes/definitions";
import { buildAlternates } from "@/lib/routes/helpers";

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

export const siteNameByLocale: Record<Locale, string> = {
  it: "ATLS · Associazione Ticinese di Lotta Svizzera",
  de: "TKSV · Tessiner Kantonal-Schwingerverband",
};

function resolveOgImage(locale: Locale, image?: OgImageInput): OgImageInput {
  if (image) {
    return image;
  }
  return {
    url: "/images/site/og-share.jpg",
    width: 1200,
    height: 630,
    alt: defaultOgAlt[locale],
  };
}

function buildOgImageEntry(ogImage: OgImageInput) {
  return {
    url: ogImage.url,
    ...(ogImage.width
      ? { width: ogImage.width }
      : {}),
    ...(ogImage.height
      ? { height: ogImage.height }
      : {}),
    alt: ogImage.alt,
  };
}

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

  const isIt = locale === "it";
  const canonicalPath = isIt ? itPath : dePath;
  const ogImage = resolveOgImage(locale, image);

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
      locale: isIt ? "it_CH" : "de_CH",
      alternateLocale: [
        isIt ? "de_CH" : "it_CH",
      ],
      siteName: siteNameByLocale[locale],
      url: `${SITE_URL}${canonicalPath}`,
      title,
      description,
      images: [
        buildOgImageEntry(ogImage),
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
