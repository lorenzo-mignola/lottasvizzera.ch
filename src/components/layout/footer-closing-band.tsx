"use client";

import type { FooterContent } from "@/content/shared/footer/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { routePath } from "@/lib/routes/helpers";
import { isRouteActive } from "./nav-utils";

interface FooterClosingBandProps {
  locale: Locale;
  footer: FooterContent;
}

export function FooterClosingBand({ locale, footer }: FooterClosingBandProps) {
  const pathname = usePathname() || "";
  const membershipHref = routePath(locale, "membership");
  const contactsHref = routePath(locale, "contacts");

  if (
    isRouteActive(pathname, membershipHref)
    || isRouteActive(pathname, contactsHref)
  ) {
    return null;
  }

  return (
    <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
      <div className="flex flex-col gap-3 lg:col-span-7">
        <h2 className="type-h3 max-w-xl text-foreground">{footer.closingTitle}</h2>
        <p className="type-body max-w-[62ch] text-foreground">{footer.closingBody}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
        <Button
          nativeButton={false}
          render={<Link href={membershipHref} />}
        >
          {footer.closingCta}
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={contactsHref} />}
        >
          {footer.closingSecondary}
        </Button>
      </div>
    </div>
  );
}
