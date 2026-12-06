import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getDictionary } from "@/content/ui";
import { baseMetadata, baseViewport, rootFontVariables } from "@/lib/root-config";
import { allLocaleStaticParams } from "@/lib/routes";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { isLocale } from "@/types/locale";
import "../globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = baseViewport;

export function generateStaticParams() {
  return allLocaleStaticParams();
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const htmlLang = lang === "de"
    ? "de-CH"
    : "it-CH";

  return (
    <html lang={htmlLang} className={rootFontVariables}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <JsonLd data={buildOrganizationJsonLd(lang)} />
        <SiteHeader locale={lang} nav={dict.nav} />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={lang} dict={dict} />
      </body>
    </html>
  );
}
