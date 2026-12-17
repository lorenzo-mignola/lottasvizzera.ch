"use client";

import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { routePath } from "@/lib/routes/helpers";
import { MobileNavFooter } from "./mobile-nav-footer";
import { MobileNavLinks } from "./mobile-nav-links";

interface MobileNavSheetProps {
  locale: Locale;
  nav: NavigationContent;
}

export function MobileNavSheet({ locale, nav }: MobileNavSheetProps) {
  const [open, setOpen] = useState(false);
  const navigatingRef = useRef(false);
  const pathname = usePathname() || `/${locale}`;
  const homeHref = routePath(locale, "home");

  function handleNavigate() {
    navigatingRef.current = true;
    setOpen(false);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      navigatingRef.current = false;
    }
    setOpen(nextOpen);
  }

  function handleOpenChangeComplete(isOpen: boolean) {
    if (isOpen || !navigatingRef.current) {
      return;
    }
    navigatingRef.current = false;
    const hash = window.location.hash.slice(1);
    if (hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange} onOpenChangeComplete={handleOpenChangeComplete}>
      <SheetTrigger
        render={<Button variant="outline" size="icon" aria-label={nav.menuButton} className="lg:hidden" />}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="right" finalFocus={() => !navigatingRef.current} className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="sr-only">{nav.menuTitle}</SheetTitle>
          <Link
            href={homeHref}
            onClick={handleNavigate}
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
          <MobileNavLinks locale={locale} nav={nav} pathname={pathname} onNavigate={handleNavigate} />
          <Separator className="my-5" />
          <MobileNavFooter locale={locale} nav={nav} pathname={pathname} onNavigate={handleNavigate} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
