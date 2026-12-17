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
import { routePath } from "@/lib/routes/helpers";
import { cn } from "@/lib/utils";
import { isRouteActive } from "./nav-utils";

interface AssociationMenuProps {
  locale: Locale;
  label: string;
  items: {
    overview: string;
    history: string;
    partners: string;
    documents: string;
    membership: string;
  };
}

export function AssociationMenu({ locale, label, items }: AssociationMenuProps) {
  const pathname = usePathname() || "";
  const associationHref = routePath(locale, "association");
  const historyHref = routePath(locale, "history");
  const partnersHref = routePath(locale, "partners");
  const documentsHref = routePath(locale, "documents");
  const membershipHref = routePath(locale, "membership");

  const isActive
    = isRouteActive(pathname, associationHref)
      || isRouteActive(pathname, historyHref)
      || isRouteActive(pathname, partnersHref)
      || isRouteActive(pathname, documentsHref)
      || isRouteActive(pathname, membershipHref);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap px-2 text-[0.9375rem] font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary xl:px-2.5",
          isActive
            ? "text-primary after:absolute after:inset-x-2 after:bottom-1.5 after:h-[2px] after:bg-primary xl:after:inset-x-2.5"
            : "text-foreground",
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
          <DropdownMenuItem render={<Link href={documentsHref} />}>
            {items.documents}
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={membershipHref} />}>
            {items.membership}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
