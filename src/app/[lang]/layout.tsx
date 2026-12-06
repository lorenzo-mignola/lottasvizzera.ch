import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LocaleHtmlLang } from "@/components/layout/locale-html-lang";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getDictionary } from "@/content/ui";
import { allLocaleStaticParams } from "@/lib/routes";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { isLocale } from "@/types/locale";

export function generateStaticParams() {
  return allLocaleStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  return {
    other: {
      "content-language": lang === "it"
        ? "it-CH"
        : "de-CH",
    },
  };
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
    <div lang={htmlLang} className="flex min-h-screen flex-1 flex-col">
      <JsonLd data={buildOrganizationJsonLd(lang)} />
      <LocaleHtmlLang locale={lang} />
      <SiteHeader locale={lang} nav={dict.nav} />
      <main id="contenuto" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={lang} dict={dict} />
    </div>
  );
}
