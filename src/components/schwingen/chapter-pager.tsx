import type { ChapterKey } from "@/lib/routes";
import type { Locale } from "@/types/locale";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { schwingenChapters } from "@/content/schwingen/chapters";
import { chapterPath, routePath } from "@/lib/routes";

interface ChapterPagerProps {
  locale: Locale;
  current: ChapterKey;
  labels: {
    previous: string;
    next: string;
    backToOverview: string;
  };
}

export function ChapterPager({ locale, current, labels }: ChapterPagerProps) {
  const index = schwingenChapters.findIndex(c => c.key === current);
  const prev = index > 0
    ? schwingenChapters[index - 1]
    : null;
  const next
    = index >= 0 && index < schwingenChapters.length - 1
      ? schwingenChapters[index + 1]
      : null;

  return (
    <div className="border-t border-border bg-background py-12">
      <div className="wrap grid gap-4 sm:grid-cols-2">
        <div>
          {prev
            ? (
                <Link
                  href={chapterPath(locale, prev.key)}
                  className="m-card-link group flex h-full flex-col justify-between gap-2 border border-border bg-card p-6"
                >
                  <span className="inline-flex items-center gap-1.5 type-label text-muted-foreground">
                    <ArrowLeft className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                    <span>{labels.previous}</span>
                  </span>
                  <span className="font-serif text-xl text-foreground group-hover:text-primary">
                    {prev.title[locale]}
                  </span>
                </Link>
              )
            : (
                <Link
                  href={routePath(locale, "schwingen")}
                  className="m-card-link group flex h-full flex-col justify-between gap-2 border border-border bg-card p-6"
                >
                  <span className="inline-flex items-center gap-1.5 type-label text-muted-foreground">
                    <ArrowLeft className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                    <span>{labels.backToOverview}</span>
                  </span>
                  <span className="font-serif text-xl text-foreground group-hover:text-primary">
                    {locale === "it"
                      ? "Guida alla lotta svizzera"
                      : "Einführung ins Schwingen"}
                  </span>
                </Link>
              )}
        </div>

        <div>
          {next
            ? (
                <Link
                  href={chapterPath(locale, next.key)}
                  className="m-card-link group flex h-full flex-col justify-between gap-2 border border-border bg-card p-6 sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 type-label text-muted-foreground">
                    <span>{labels.next}</span>
                    <ArrowRight className="m-arrow size-4" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-xl text-foreground group-hover:text-primary">
                    {next.title[locale]}
                  </span>
                </Link>
              )
            : (
                <Link
                  href={routePath(locale, "training")}
                  className="m-card-link group flex h-full flex-col justify-between gap-2 border border-border bg-card p-6 sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 type-label text-muted-foreground">
                    <span>
                      {locale === "it"
                        ? "Prova dal vivo"
                        : "Live ausprobieren"}
                    </span>
                    <ArrowRight className="m-arrow size-4" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-xl text-foreground group-hover:text-primary">
                    {locale === "it"
                      ? "Scopri gli allenamenti a Sigirino"
                      : "Trainings in Sigirino entdecken"}
                  </span>
                </Link>
              )}
        </div>
      </div>
    </div>
  );
}
