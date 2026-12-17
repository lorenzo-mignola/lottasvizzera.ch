import type { DocumentYear } from "@/content/data/documents";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { documentYears } from "@/content/data/documents";
import { documentYearPath } from "@/lib/routes/helpers";
import { cn } from "@/lib/utils";

interface DocumentArchiveNavProps {
  locale: Locale;
  heading: string;
  activeYear?: DocumentYear;
  othersLink?: { href: string; label: string };
}

export function DocumentArchiveNav({
  locale,
  heading,
  activeYear,
  othersLink,
}: DocumentArchiveNavProps) {
  return (
    <nav aria-label={heading} className="flex flex-col gap-3 border-t border-border pt-8">
      <p className="type-label text-muted-foreground">{heading}</p>
      <div className="flex flex-wrap gap-2">
        {documentYears.map((y) => {
          const active = y === activeYear;
          return (
            <Link
              key={y}
              href={documentYearPath(locale, y)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center border px-4 text-[0.9375rem] font-medium tabular-nums transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-foreground hover:text-primary",
              )}
            >
              {y}
            </Link>
          );
        })}
        {othersLink && (
          <Link
            href={othersLink.href}
            className="inline-flex min-h-11 items-center border border-border bg-secondary px-4 text-[0.9375rem] font-medium text-foreground transition-colors hover:border-foreground hover:text-primary"
          >
            {othersLink.label}
          </Link>
        )}
      </div>
    </nav>
  );
}
