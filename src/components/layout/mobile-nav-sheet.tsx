"use client";

import type { NavigationContent } from "@/content/shared/navigation";
import type { Locale } from "@/types/locale";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LANG_COOKIE_NAME, writeClientCookie } from "@/lib/consent";
import { routePath, switchLocalePath } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { localeLabels, locales } from "@/types/locale";

interface MobileNavSheetProps {
  locale: Locale;
  nav: NavigationContent;
}

export function MobileNavSheet({ locale, nav }: MobileNavSheetProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  const homeHref = routePath(locale, "home");

  const primaryLinks = [
    {
      label: nav.home,
      href: homeHref,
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
  ];

  const associationLinks = [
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
  ];

  const secondaryLinks = [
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
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={(
          <Button
            variant="outline"
            size="icon"
            aria-label={nav.menuButton}
            className="xl:hidden"
          />
        )}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="sr-only">{nav.menuTitle}</SheetTitle>
          <Link
            href={homeHref}
            onClick={() => setOpen(false)}
            aria-label={nav.homeAriaLabel}
            className="inline-flex w-fit items-center focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Image
              src="/images/brand/logo.png"
              alt={nav.homeAriaLabel}
              width={495}
              height={383}
              sizes="68px"
              className="h-13 w-auto object-contain"
            />
          </Link>
        </SheetHeader>

        <nav aria-label={nav.mainNavLabel} className="flex flex-1 flex-col px-6 pb-8">
          <ul className="flex flex-col">
            {primaryLinks.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center font-serif text-2xl font-normal transition-colors hover:text-primary",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Separator className="my-5" />

          <p className="type-label mb-2 text-muted-foreground">{nav.association}</p>
          <ul className="flex flex-col">
            {associationLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center text-base font-medium transition-colors hover:text-primary",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Separator className="my-5" />

          <ul className="flex flex-col">
            {secondaryLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center text-base font-medium transition-colors hover:text-primary",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Separator className="my-5" />

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              {locales.map((target) => {
                const href = switchLocalePath(pathname, target);
                const active = target === locale;
                return (
                  <Button
                    key={target}
                    variant={active ? "secondary" : "outline"}
                    size="sm"
                    nativeButton={false}
                    className={cn(
                      active && "border-primary text-primary",
                    )}
                    render={(
                      <Link
                        href={href}
                        hrefLang={target === "it"
                          ? "it-CH"
                          : "de-CH"}
                        aria-current={active ? "true" : undefined}
                        onClick={() => {
                          writeClientCookie(LANG_COOKIE_NAME, target);
                          setOpen(false);
                        }}
                      />
                    )}
                  >
                    {localeLabels[target]}
                  </Button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5">
              <Button
                className="w-full"
                nativeButton={false}
                render={(
                  <Link
                    href={routePath(locale, "training")}
                    onClick={() => setOpen(false)}
                  />
                )}
              >
                {nav.tryCta}
              </Button>
              <Button
                variant="outline"
                className="w-full"
                nativeButton={false}
                render={(
                  <Link
                    href={routePath(locale, "membership")}
                    onClick={() => setOpen(false)}
                  />
                )}
              >
                {nav.joinCta}
              </Button>
            </div>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
