import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ConsentProvider } from "@/components/embeds/consent-provider";
import { LocaleHtmlLang } from "@/components/layout/locale-html-lang";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDictionary } from "@/content/ui";
import { allLocaleStaticParams } from "@/lib/routes";
import { isLocale } from "@/types/locale";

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

  return (
    <ConsentProvider>
      <LocaleHtmlLang locale={lang} />
      <SiteHeader locale={lang} nav={dict.nav} />
      <main id="contenuto" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={lang} dict={dict} />
    </ConsentProvider>
  );
}
