"use client";

import type { NavigationContent } from "@/content/shared/navigation/get";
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
import { routePath } from "@/lib/routes/helpers";
import { MobileNavFooter } from "./mobile-nav-footer";
import { MobileNavLinks } from "./mobile-nav-links";

interface MobileNavSheetProps {
  locale: Locale;
  nav: NavigationContent;
}

export function MobileNavSheet({ locale, nav }: MobileNavSheetProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const homeHref = routePath(locale, "home");
  const close = () => setOpen(false);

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
            onClick={close}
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
          <MobileNavLinks locale={locale} nav={nav} pathname={pathname} onNavigate={close} />
          <Separator className="my-5" />
          <MobileNavFooter locale={locale} nav={nav} pathname={pathname} onNavigate={close} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
