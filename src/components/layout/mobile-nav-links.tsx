"use client";

import type { NavLinkItem } from "./nav-utils";
import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { getNavGroups, isRouteActive } from "./nav-utils";

interface MobileNavLinksProps {
  locale: Locale;
  nav: NavigationContent;
  pathname: string;
  onNavigate: () => void;
}

function NavList({
  items,
  pathname,
  onNavigate,
  itemClassName,
}: {
  items: NavLinkItem[];
  pathname: string;
  onNavigate: () => void;
  itemClassName: string;
}) {
  return (
    <ul className="flex flex-col">
      {items.map((item) => {
        const active = isRouteActive(pathname, item.href, item.exact);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                itemClassName,
                active
                  ? "border-l-2 border-primary pl-3 text-primary"
                  : "text-foreground",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileNavLinks({
  locale,
  nav,
  pathname,
  onNavigate,
}: MobileNavLinksProps) {
  const { primary, association, secondary } = getNavGroups(locale, nav);
  const subLinkClass
    = "flex min-h-11 items-center text-base font-medium transition-colors hover:text-primary";

  return (
    <>
      <NavList
        items={primary}
        pathname={pathname}
        onNavigate={onNavigate}
        itemClassName="flex min-h-12 items-center font-serif text-2xl font-normal transition-colors hover:text-primary"
      />
      <Separator className="my-5" />
      <p className="type-label mb-2 text-muted-foreground">{nav.association}</p>
      <NavList
        items={association}
        pathname={pathname}
        onNavigate={onNavigate}
        itemClassName={subLinkClass}
      />
      <Separator className="my-5" />
      <NavList
        items={secondary}
        pathname={pathname}
        onNavigate={onNavigate}
        itemClassName={subLinkClass}
      />
    </>
  );
}
