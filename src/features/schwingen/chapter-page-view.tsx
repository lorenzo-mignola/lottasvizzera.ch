import type { ChapterMeta, SchwingenPageContent } from "@/content/pages/schwingen/types";
import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BrandCtaBand } from "@/components/shared/brand-cta-band";
import { InnerHero } from "@/components/shared/inner-hero";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Button } from "@/components/ui/button";
import { routePath } from "@/lib/routes/helpers";
import { ChapterNav } from "./chapter-nav";
import { ChapterPager } from "./chapter-pager";
import { chapterComponents, getChapterIntro } from "./chapters";

interface ChapterPageViewProps {
  locale: Locale;
  meta: ChapterMeta;
  content: SchwingenPageContent;
}

export function ChapterPageView({ locale, meta, content }: ChapterPageViewProps) {
  const ChapterContent = chapterComponents[meta.key];

  return (
    <>
      <InnerHero
        breadcrumb={(
          <PageBreadcrumb
            items={[
              {
                label: content.coverLabel,
                href: routePath(locale, "schwingen"),
              },
              { label: meta.title[locale] },
            ]}
          />
        )}
        title={meta.title[locale]}
        subtitle={meta.subtitle[locale]}
        lead={getChapterIntro(meta.key, locale)}
      />

      <ChapterNav
        locale={locale}
        current={meta.key}
        ariaLabel={content.chaptersNavLabel}
        overviewLabel={content.pager.backToOverview}
      />

      <ChapterContent locale={locale} />

      <BrandCtaBand
        title={content.chapterCtaTitle}
        lead={content.chapterCtaBody}
        spacing="compact"
        actions={(
          <Button
            nativeButton={false}
            className="bg-card text-foreground hover:bg-secondary"
            render={<Link href={routePath(locale, "training")} />}
          >
            <span>{content.chapterCtaAction}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        )}
      />

      <ChapterPager locale={locale} current={meta.key} labels={content.pager} />
    </>
  );
}
