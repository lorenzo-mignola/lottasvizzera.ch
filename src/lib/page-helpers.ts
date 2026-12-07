import type { Locale } from "@/types/locale";
import { notFound } from "next/navigation";
import { getNavigationContent } from "@/content/shared/navigation";
import { routePath } from "@/lib/routes";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { isLocale } from "@/types/locale";

export async function resolveLocale(
  params: Promise<{ lang: string }>,
): Promise<Locale | null> {
  const { lang } = await params;
  return isLocale(lang)
    ? lang
    : null;
}

export async function requireLocale(
  params: Promise<{ lang: string }>,
): Promise<Locale> {
  const locale = await resolveLocale(params);
  if (!locale) {
    notFound();
  }
  return locale;
}

export function buildHomeBreadcrumbs(
  locale: Locale,
  trail: Array<{ name: string; path: string }>,
) {
  const { home } = getNavigationContent(locale);
  return buildBreadcrumbJsonLd([
    {
      name: home,
      path: routePath(locale, "home"),
    },
    ...trail,
  ]);
}
