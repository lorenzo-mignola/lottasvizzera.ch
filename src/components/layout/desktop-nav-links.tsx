"use client";

import type { NavigationContent } from "@/content/shared/navigation";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { routePath } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { AssociationMenu } from "./association-menu";

interface DesktopNavLinksProps {
  locale: Locale;
  nav: NavigationContent;
}

export function DesktopNavLinks({ locale, nav }: DesktopNavLinksProps) {
  const pathname = usePathname() || "";

  const homeHref = routePath(locale, "home");
  const schwingenHref = routePath(locale, "schwingen");
  const trainingHref = routePath(locale, "training");
  const eventsHref = routePath(locale, "events");
  const documentsHref = routePath(locale, "documents");
  const contactsHref = routePath(locale, "contacts");

  const isHomeActive = pathname === homeHref || pathname === `${homeHref}/`;
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (active: boolean) =>
    cn(
      "relative inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[0.9375rem] font-medium transition-colors hover:text-primary xl:px-2.5",
      active
        ? "text-primary after:absolute after:inset-x-2 after:bottom-1.5 after:h-[2px] after:bg-primary xl:after:inset-x-2.5"
        : "text-foreground",
    );

  return (
    <nav
      aria-label={nav.mainNavLabel}
      className="hidden items-center gap-0.5 xl:flex 2xl:gap-1"
    >
      <Link
        href={homeHref}
        aria-current={isHomeActive
          ? "page"
          : undefined}
        className={linkClass(isHomeActive)}
      >
        {nav.home}
      </Link>
      <Link
        href={schwingenHref}
        aria-current={isActive(schwingenHref)
          ? "page"
          : undefined}
        className={linkClass(isActive(schwingenHref))}
      >
        {nav.schwingen}
      </Link>
      <Link
        href={trainingHref}
        aria-current={isActive(trainingHref)
          ? "page"
          : undefined}
        className={linkClass(isActive(trainingHref))}
      >
        {nav.training}
      </Link>
      <AssociationMenu
        locale={locale}
        label={nav.association}
        items={{
          overview: nav.associationOverview,
          history: nav.history,
          partners: nav.partners,
          membership: nav.joinCta,
        }}
      />
      <Link
        href={eventsHref}
        aria-current={isActive(eventsHref)
          ? "page"
          : undefined}
        className={linkClass(isActive(eventsHref))}
      >
        {nav.events}
      </Link>
      <Link
        href={documentsHref}
        aria-current={isActive(documentsHref)
          ? "page"
          : undefined}
        className={linkClass(isActive(documentsHref))}
      >
        {nav.documents}
      </Link>
      <Link
        href={contactsHref}
        aria-current={isActive(contactsHref)
          ? "page"
          : undefined}
        className={linkClass(isActive(contactsHref))}
      >
        {nav.contacts}
      </Link>
    </nav>
  );
}
