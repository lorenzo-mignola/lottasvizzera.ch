import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import { LANG_COOKIE_NAME, writeClientCookie } from "@/lib/consent";
import { routePath } from "@/lib/routes/helpers";

export interface NavLinkItem {
  label: string;
  href: string;
  exact?: boolean;
}

export function isRouteActive(pathname: string, href: string, exact = false): boolean {
  if (exact) {
    return pathname === href || pathname === `${href}/`;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function persistLocaleCookie(locale: Locale): void {
  writeClientCookie(LANG_COOKIE_NAME, locale);
}

export function getHrefLang(locale: Locale): string {
  return locale === "it"
    ? "it-CH"
    : "de-CH";
}

export function getNavGroups(locale: Locale, nav: NavigationContent) {
  return {
    primary: [
      {
        label: nav.home,
        href: routePath(locale, "home"),
        exact: true,
      },
      {
        label: nav.schwingen,
        href: routePath(locale, "schwingen"),
        exact: false,
      },
      {
        label: nav.training,
        href: routePath(locale, "training"),
        exact: false,
      },
    ] satisfies NavLinkItem[],
    association: [
      {
        label: nav.associationOverview,
        href: routePath(locale, "association"),
      },
      {
        label: nav.history,
        href: routePath(locale, "history"),
      },
      {
        label: nav.partners,
        href: routePath(locale, "partners"),
      },
      {
        label: nav.joinCta,
        href: routePath(locale, "membership"),
      },
    ] satisfies NavLinkItem[],
    secondary: [
      {
        label: nav.events,
        href: routePath(locale, "events"),
      },
      {
        label: nav.documents,
        href: routePath(locale, "documents"),
      },
      {
        label: nav.contacts,
        href: routePath(locale, "contacts"),
      },
    ] satisfies NavLinkItem[],
  };
}
