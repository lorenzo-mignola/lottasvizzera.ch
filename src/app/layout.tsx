import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/routes";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ATLS · La lotta svizzera in Ticino",
    template: "%s",
  },
  description:
    "Associazione Ticinese di Lotta Svizzera: scopri la lotta svizzera, gli allenamenti gratuiti a Sigirino, gli eventi sul territorio e la nostra associazione.",
  openGraph: {
    type: "website",
    siteName: "ATLS · Associazione Ticinese di Lotta Svizzera",
    images: [
      {
        url: "/images/site/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Lotta svizzera — Associazione Ticinese di Lotta Svizzera",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  "name": "Associazione Ticinese di Lotta Svizzera (ATLS)",
  "alternateName": "Tessiner Kantonaler Schwingerverband (TKSV)",
  "url": SITE_URL,
  "logo": `${SITE_URL}/images/brand/logo.png`,
  "sport": "Swiss Wrestling (Schwingen)",
  "email": "info@lottasvizzera.ch",
  "foundingDate": "2012-08-13",
  "sameAs": ["https://www.instagram.com/lottasvizzeraticino/"],
  "location": {
    "@type": "SportsActivityLocation",
    "name": "CMFG Arena — Palestra ATLS",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Via Ciossa 5",
      "postalCode": "6806",
      "addressLocality": "Sigirino",
      "addressRegion": "TI",
      "addressCountry": "CH",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="it"
      suppressHydrationWarning
      className={`${newsreader.variable} ${schibsted.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
