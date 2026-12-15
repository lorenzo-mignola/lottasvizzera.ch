import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routePath } from "@/lib/routes/helpers";
import { DesktopNavLinks } from "./desktop-nav-links";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNavSheet } from "./mobile-nav-sheet";

interface SiteHeaderProps {
  locale: Locale;
  nav: NavigationContent;
}

export function SiteHeader({ locale, nav }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-base focus:font-medium focus:text-primary-foreground"
      >
        {nav.skipToContent}
      </a>

      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link
          href={routePath(locale, "home")}
          aria-label={nav.homeAriaLabel}
          title={nav.homeAriaLabel}
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Image
            src="/images/brand/logo.png"
            alt={nav.homeAriaLabel}
            width={495}
            height={383}
            sizes="(min-width: 1024px) 84px, 64px"
            className="h-12 w-auto object-contain lg:h-16"
            priority
          />
        </Link>

        <DesktopNavLinks locale={locale} nav={nav} />

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 xl:flex">
            <LanguageSwitcher locale={locale} ariaLabel={nav.languageLabel} />
            <Button
              nativeButton={false}
              render={<Link href={routePath(locale, "training")} />}
            >
              {nav.tryCta}
            </Button>
          </div>
          <MobileNavSheet locale={locale} nav={nav} />
        </div>
      </div>
    </header>
  );
}
