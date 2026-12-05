"use client";

import type { Locale } from "@/types/locale";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { routePath } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface AssociationMenuProps {
  locale: Locale;
  label: string;
  items: {
    overview: string;
    history: string;
    partners: string;
  };
}

export function AssociationMenu({ locale, label, items }: AssociationMenuProps) {
  const pathname = usePathname() || "";
  const associationHref = routePath(locale, "association");
  const historyHref = routePath(locale, "history");
  const partnersHref = routePath(locale, "partners");

  const isActive
    = pathname === associationHref
      || pathname === historyHref
      || pathname === partnersHref;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex min-h-11 items-center gap-1 px-2.5 text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary",
          isActive ? "text-primary" : "text-foreground",
        )}
      >
        <span>{label}</span>
        <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-52">
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href={associationHref} />}>
            {items.overview}
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={historyHref} />}>
            {items.history}
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={partnersHref} />}>
            {items.partners}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
