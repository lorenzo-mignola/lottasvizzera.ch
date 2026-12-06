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
    default: "Lotta svizzera in Ticino (Schwingen) · ATLS",
    template: "%s",
  },
  description:
    "Scopri la lotta svizzera (Schwingen) in Ticino: guida illustrata a regole e prese, allenamenti gratuiti ogni giovedì a Sigirino, eventi sul territorio e ATLS.",
  openGraph: {
    type: "website",
    siteName: "ATLS · Associazione Ticinese di Lotta Svizzera",
    images: [
      {
        url: "/images/site/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Lotta svizzera in Ticino — Associazione Ticinese di Lotta Svizzera (ATLS)",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="it-CH"
      suppressHydrationWarning
      className={`${newsreader.variable} ${schibsted.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
