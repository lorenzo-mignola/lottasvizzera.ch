import type { ChapterKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { schwingenChapters } from "@/content/pages/schwingen/chapters";
import { getGlossaryContent } from "@/content/pages/schwingen/get";
import { chapterPath, routePath } from "@/lib/routes/helpers";
import { cn } from "@/lib/utils";

interface ChapterNavProps {
  locale: Locale;
  current?: ChapterKey | "glossary";
  ariaLabel: string;
  overviewLabel: string;
}

export function ChapterNav({
  locale,
  current,
  ariaLabel,
  overviewLabel,
}: ChapterNavProps) {
  const glossary = getGlossaryContent(locale);
  const isGlossaryActive = current === "glossary";
  return (
    <nav
      aria-label={ariaLabel}
      className="border-b border-border bg-secondary"
    >
      <div className="wrap overflow-x-auto">
        <ul className="flex min-w-max items-center gap-1 py-2">
          <li>
            <Link
              href={routePath(locale, "schwingen")}
              aria-current={current ? undefined : "page"}
              className={cn(
                "inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors",
                !current
                  ? "border-b-2 border-primary text-primary"
                  : "text-foreground/85 hover:text-foreground",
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
                    "inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors",
                    isActive
                      ? "border-b-2 border-primary text-primary"
                      : "text-foreground/85 hover:text-foreground",
                  )}
                >
                  <span>{chapter.shortTitle[locale]}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href={routePath(locale, "schwingenGlossary")}
              aria-current={isGlossaryActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors",
                isGlossaryActive
                  ? "border-b-2 border-primary text-primary"
                  : "text-foreground/85 hover:text-foreground",
              )}
            >
              <span>{glossary.shortTitle}</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
