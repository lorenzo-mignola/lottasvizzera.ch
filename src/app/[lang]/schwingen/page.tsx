import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionShell } from "@/components/layout/section-shell";
import { ChapterNav } from "@/components/schwingen/chapter-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getSchwingenPageContent } from "@/content/pages/schwingen";
import { schwingenChapters } from "@/content/pages/schwingen/chapters";
import { getNavigationContent } from "@/content/shared/navigation";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { chapterPath, routePath } from "@/lib/routes";
import { buildCollectionJsonLd, buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getSchwingenPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "schwingen"),
    dePath: routePath("de", "schwingen"),
    image: content.meta.ogImage,
  });
}

export default async function SchwingenOverviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getSchwingenPageContent(lang);
  const nav = getNavigationContent(lang);

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.schwingen,
      path: routePath(lang, "schwingen"),
    },
  ]);

  const collectionLd = buildCollectionJsonLd({
    locale: lang,
    name: content.coverTitle,
    description: content.meta.description,
    path: routePath(lang, "schwingen"),
    items: schwingenChapters.map(chapter => ({
      name: chapter.title[lang],
      description: chapter.summary[lang],
      path: chapterPath(lang, chapter.key),
    })),
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={collectionLd} />

      <InnerHero
        label={content.coverLabel}
        title={content.coverTitle}
        lead={content.coverLead}
        actions={(
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={routePath(lang, "history")} />}
          >
            <span>{content.ticinoLink}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        )}
      />

      <ChapterNav
        locale={lang}
        ariaLabel={content.chaptersNavLabel}
        overviewLabel={content.pager.backToOverview}
      />

      <SectionShell surface="paper" spacing="compact">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {schwingenChapters.map((chapter, idx) => (
            <Link
              key={chapter.key}
              href={chapterPath(lang, chapter.key)}
              className="m-card-link group flex flex-col border border-border bg-card"
            >
              <PhotoFrame
                src={chapter.coverImage}
                alt={chapter.coverAlt[lang]}
                ratio="3/2"
                priority={idx < 3}
                zoomable
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
              />
              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <h2 className="type-h3 text-foreground group-hover:text-primary">
                    {chapter.title[lang]}
                  </h2>
                  <p className="type-body text-foreground/90">
                    {chapter.summary[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-base font-medium text-primary">
                  <span>{content.openChapter}</span>
                  <ArrowRight className="m-arrow size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
