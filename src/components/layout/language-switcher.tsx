"use client";

import type { Locale } from "@/types/locale";
import { Check, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANG_COOKIE_NAME, writeClientCookie } from "@/lib/consent";
import { switchLocalePath } from "@/lib/routes/helpers";
import { localeLabels, locales } from "@/types/locale";

interface LanguageSwitcherProps {
  locale: Locale;
  ariaLabel: string;
}

export function LanguageSwitcher({ locale, ariaLabel }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={(
          <Button
            variant="outline"
            size="sm"
            aria-label={ariaLabel}
            className="gap-1.5 px-3 text-[0.9375rem] text-foreground"
          />
        )}
      >
        <Globe data-icon="inline-start" />
        <span>{locale.toUpperCase()}</span>
        <ChevronDown data-icon="inline-end" className="opacity-70" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        <DropdownMenuGroup>
          {locales.map((target) => {
            const href = switchLocalePath(pathname, target);
            const active = target === locale;
            return (
              <DropdownMenuItem
                key={target}
                render={(
                  <Link
                    href={href}
                    hrefLang={target === "it"
                      ? "it-CH"
                      : "de-CH"}
                    onClick={() => writeClientCookie(LANG_COOKIE_NAME, target)}
                  />
                )}
              >
                <span className="flex-1">{localeLabels[target]}</span>
                {active && <Check className="size-4 text-primary" />}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
