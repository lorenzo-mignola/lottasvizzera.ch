import type { ChapterKey } from "@/lib/routes";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { schwingenChapters } from "@/content/schwingen/chapters";
import { chapterPath, routePath } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface ChapterNavProps {
  locale: Locale;
  current?: ChapterKey;
  ariaLabel: string;
  overviewLabel: string;
}

export function ChapterNav({
  locale,
  current,
  ariaLabel,
  overviewLabel,
}: ChapterNavProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="border-b border-border bg-secondary/70"
    >
      <div className="wrap overflow-x-auto">
        <ul className="flex min-w-max items-center gap-1 py-2">
          <li>
            <Link
              href={routePath(locale, "schwingen")}
              aria-current={current ? undefined : "page"}
              className={cn(
                "inline-flex min-h-11 items-center px-3 text-sm font-medium transition-colors",
                !current
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {overviewLabel}
            </Link>
          </li>
          {schwingenChapters.map((chapter) => {
            const isActive = current === chapter.key;
            return (
              <li key={chapter.key}>
                <Link
                  href={chapterPath(locale, chapter.key)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 px-3 text-sm font-medium transition-colors",
                    isActive
                      ? "border-b-2 border-primary text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="tabular-nums opacity-60">
                    {String(chapter.order).padStart(2, "0")}
                  </span>
                  <span>{chapter.shortTitle[locale]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
