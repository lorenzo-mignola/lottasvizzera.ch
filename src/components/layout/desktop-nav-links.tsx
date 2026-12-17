"use client";

import type { NavLinkItem } from "./nav-utils";
import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AssociationMenu } from "./association-menu";
import { getNavGroups, isRouteActive } from "./nav-utils";

interface DesktopNavLinksProps {
  locale: Locale;
  nav: NavigationContent;
}

function DesktopNavLink({ item, pathname }: { item: NavLinkItem; pathname: string }) {
  const active = isRouteActive(pathname, item.href, item.exact);
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[0.9375rem] font-medium transition-colors hover:text-primary xl:px-2.5",
        active
          ? "text-primary after:absolute after:inset-x-2 after:bottom-1.5 after:h-[2px] after:bg-primary xl:after:inset-x-2.5"
          : "text-foreground",
      )}
    >
      {item.label}
    </Link>
  );
}

export function DesktopNavLinks({ locale, nav }: DesktopNavLinksProps) {
  const pathname = usePathname() || "";
  const { primary, secondary } = getNavGroups(locale, nav);

  return (
    <nav
      aria-label={nav.mainNavLabel}
      className="hidden items-center gap-0.5 lg:flex xl:gap-1"
    >
      {primary.map(item => (
        <DesktopNavLink key={item.href} item={item} pathname={pathname} />
      ))}
      <AssociationMenu
        locale={locale}
        label={nav.association}
        items={{
          overview: nav.associationOverview,
          history: nav.history,
          partners: nav.partners,
          documents: nav.documents,
          membership: nav.joinCta,
        }}
      />
      {secondary.map(item => (
        <DesktopNavLink key={item.href} item={item} pathname={pathname} />
      ))}
    </nav>
  );
}
