import type { SiteDictionary } from "@/content/ui/types";
import type { Locale } from "@/types/locale";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routePath } from "@/lib/routes";
import { AssociationMenu } from "./association-menu";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNavSheet } from "./mobile-nav-sheet";

interface SiteHeaderProps {
  locale: Locale;
  nav: SiteDictionary["nav"];
}

export function SiteHeader({ locale, nav }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        {nav.skipToContent}
      </a>

      <div className="wrap flex h-14 items-center justify-between gap-4 lg:h-18">
        <Link
          href={routePath(locale, "home")}
          aria-label={nav.homeAriaLabel}
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Image
            src="/images/brand/logo.png"
            alt={nav.homeAriaLabel}
            width={64}
            height={50}
            className="h-10 w-auto object-contain lg:h-12"
            priority
          />
        </Link>

        <nav
          aria-label={nav.mainNavLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href={routePath(locale, "schwingen")}
            className="inline-flex min-h-11 items-center px-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {nav.schwingen}
          </Link>
          <Link
            href={routePath(locale, "training")}
            className="inline-flex min-h-11 items-center px-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {nav.training}
          </Link>
          <Link
            href={routePath(locale, "events")}
            className="inline-flex min-h-11 items-center px-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {nav.events}
          </Link>
          <AssociationMenu
            locale={locale}
            label={nav.association}
            items={{
              overview: nav.associationOverview,
              history: nav.history,
              partners: nav.partners,
            }}
          />
          <Link
            href={routePath(locale, "documents")}
            className="inline-flex min-h-11 items-center px-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {nav.documents}
          </Link>
          <Link
            href={routePath(locale, "contacts")}
            className="inline-flex min-h-11 items-center px-2.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {nav.contacts}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher locale={locale} ariaLabel={nav.languageLabel} />
            <Button
              size="sm"
              nativeButton={false}
              render={<Link href={routePath(locale, "membership")} />}
            >
              {nav.joinCta}
            </Button>
          </div>
          <MobileNavSheet locale={locale} nav={nav} />
        </div>
      </div>
    </header>
  );
}
