import type { ChapterKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { schwingenChapters } from "@/content/pages/schwingen/chapters";
import { chapterPath, routePath } from "@/lib/routes/helpers";
import { cn } from "@/lib/utils";

interface ChapterPagerProps {
  locale: Locale;
  current: ChapterKey;
  labels: {
    previous: string;
    next: string;
    backToOverview: string;
    guideTitle: string;
    tryLiveLabel: string;
    tryLiveTitle: string;
  };
}

function PagerCard(props: { href: string; label: string; title: string; direction: "prev" | "next" }) {
  const isNext = props.direction === "next";
  return (
    <Link
      href={props.href}
      className={cn(
        "m-card-link group flex h-full flex-col justify-between gap-2 border border-border bg-card p-6",
        isNext && "sm:items-end sm:text-right",
      )}
    >
      <span className="inline-flex items-center gap-1.5 type-label text-muted-foreground">
        {!isNext && <ArrowLeft className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />}
        <span>{props.label}</span>
        {isNext && <ArrowRight className="m-arrow size-4" aria-hidden="true" />}
      </span>
      <span className="font-serif text-xl text-foreground group-hover:text-primary">{props.title}</span>
    </Link>
  );
}

export function ChapterPager({ locale, current, labels }: ChapterPagerProps) {
  const index = schwingenChapters.findIndex(c => c.key === current);
  const prev = index > 0
    ? schwingenChapters[index - 1]
    : undefined;
  const next = index >= 0
    ? schwingenChapters[index + 1]
    : undefined;
  const prevHref = prev
    ? chapterPath(locale, prev.key)
    : routePath(locale, "schwingen");
  const nextHref = next
    ? chapterPath(locale, next.key)
    : routePath(locale, "training");

  return (
    <div className="border-t border-border bg-background py-12">
      <div className="wrap grid gap-4 sm:grid-cols-2">
        <div>
          <PagerCard
            direction="prev"
            href={prevHref}
            label={prev ? labels.previous : labels.backToOverview}
            title={prev ? prev.title[locale] : labels.guideTitle}
          />
        </div>
        <div>
          <PagerCard
            direction="next"
            href={nextHref}
            label={next ? labels.next : labels.tryLiveLabel}
            title={next ? next.title[locale] : labels.tryLiveTitle}
          />
        </div>
      </div>
    </div>
  );
}
