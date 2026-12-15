"use client";

import type { NavigationContent } from "@/content/shared/navigation/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routePath, switchLocalePath } from "@/lib/routes/helpers";
import { cn } from "@/lib/utils";
import { localeLabels, locales } from "@/types/locale";
import { getHrefLang, persistLocaleCookie } from "./nav-utils";

interface MobileNavFooterProps {
  locale: Locale;
  nav: NavigationContent;
  pathname: string;
  onNavigate: () => void;
}

export function MobileNavFooter({
  locale,
  nav,
  pathname,
  onNavigate,
}: MobileNavFooterProps) {
  return (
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
              className={cn(active && "border-primary text-primary")}
              render={(
                <Link
                  href={href}
                  hrefLang={getHrefLang(target)}
                  aria-current={active ? "true" : undefined}
                  onClick={() => {
                    persistLocaleCookie(target);
                    onNavigate();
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
          render={<Link href={routePath(locale, "training")} onClick={onNavigate} />}
        >
          {nav.tryCta}
        </Button>
        <Button
          variant="outline"
          className="w-full"
          nativeButton={false}
          render={<Link href={routePath(locale, "membership")} onClick={onNavigate} />}
        >
          {nav.joinCta}
        </Button>
      </div>
    </div>
  );
}
