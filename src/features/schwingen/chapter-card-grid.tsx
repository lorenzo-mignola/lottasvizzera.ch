import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { schwingenChapters } from "@/content/pages/schwingen/chapters";
import { chapterPath } from "@/lib/routes/helpers";

interface ChapterCardGridProps {
  locale: Locale;
  openChapterLabel: string;
}

export function ChapterCardGrid({ locale, openChapterLabel }: ChapterCardGridProps) {
  return (
    <SectionShell surface="paper" spacing="compact">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {schwingenChapters.map((chapter, idx) => (
          <Link
            key={chapter.key}
            href={chapterPath(locale, chapter.key)}
            className="m-card-link group flex flex-col border border-border bg-card"
          >
            <PhotoFrame
              src={chapter.coverImage}
              alt={chapter.coverAlt[locale]}
              ratio="3/2"
              priority={idx < 3}
              zoomable
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
            />
            <div className="flex flex-1 flex-col justify-between gap-4 p-6">
              <div className="flex flex-col gap-2">
                <h2 className="type-h3 text-foreground group-hover:text-primary">
                  {chapter.title[locale]}
                </h2>
                <p className="type-body text-foreground/90">
                  {chapter.summary[locale]}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-base font-medium text-primary">
                <span>{openChapterLabel}</span>
                <ArrowRight className="m-arrow size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
