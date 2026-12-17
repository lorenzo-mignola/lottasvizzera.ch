import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/shared/json-ld";
import { getFooterContent } from "@/content/shared/footer/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { requireLocale } from "@/lib/page-helpers";
import { baseMetadata, baseViewport, rootFontVariables } from "@/lib/root-config";
import { allLocaleStaticParams } from "@/lib/routes/helpers";
import { buildOrganizationJsonLd } from "@/lib/seo/organization-json-ld";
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
  const lang = await requireLocale(params);
  const nav = getNavigationContent(lang);
  const footer = getFooterContent(lang);
  const htmlLang = lang === "de"
    ? "de-CH"
    : "it-CH";

  return (
    <html lang={htmlLang} data-scroll-behavior="smooth" className={rootFontVariables}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <JsonLd data={buildOrganizationJsonLd(lang)} />
        <SiteHeader locale={lang} nav={nav} />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={lang} nav={nav} footer={footer} />
      </body>
    </html>
  );
}
