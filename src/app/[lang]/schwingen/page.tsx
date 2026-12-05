import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionShell } from "@/components/layout/section-shell";
import { ChapterNav } from "@/components/schwingen/chapter-nav";
import { Button } from "@/components/ui/button";
import { schwingenChapters } from "@/content/schwingen/chapters";
import { getDictionary } from "@/content/ui";
import { buildAlternates, chapterPath, routePath } from "@/lib/routes";
import { isLocale } from "@/types/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  const dict = getDictionary(lang);
  return {
    title: dict.meta.schwingenTitle,
    description: dict.meta.schwingenDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "schwingen"),
      routePath("de", "schwingen"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.schwingenTitle,
      description: dict.meta.schwingenDescription,
    },
  };
}

export default async function SchwingenOverviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { schwingen } = dict;

  return (
    <>
      <InnerHero
        label={schwingen.coverLabel}
        title={schwingen.coverTitle}
        lead={schwingen.coverLead}
        actions={(
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={routePath(lang, "history")} />}
          >
            <span>{schwingen.ticinoLink}</span>
            <ArrowRight data-icon="inline-end" />
          </Button>
        )}
      />

      <ChapterNav
        locale={lang}
        ariaLabel={schwingen.chaptersNavLabel}
        overviewLabel={schwingen.backToOverview}
      />

      <SectionShell surface="paper" spacing="compact">
        <PhotoFrame
          src="/images/site/mani-segatura.webp"
          alt={
            lang === "it"
              ? "Mani nella segatura prima di un incontro di lotta svizzera"
              : "Hände im Sägemehl vor einem Schwinggang"
          }
          ratio="16/9"
          priority
          sizes="(min-width: 1024px) 1152px, 100vw"
        />
      </SectionShell>

      <SectionShell surface="sand">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {schwingenChapters.map(chapter => (
            <Link
              key={chapter.key}
              href={chapterPath(lang, chapter.key)}
              className="m-card-link group flex flex-col border border-border bg-card"
            >
              <PhotoFrame
                src={chapter.coverImage}
                alt={chapter.coverAlt[lang]}
                ratio="3/2"
                zoomable
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
              />
              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <p className="type-label text-primary tabular-nums">
                    {String(chapter.order).padStart(2, "0")}
                    {" / 06"}
                  </p>
                  <h2 className="type-h3 text-foreground group-hover:text-primary">
                    {chapter.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {chapter.summary[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  <span>{schwingen.openChapter}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
