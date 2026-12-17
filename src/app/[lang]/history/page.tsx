import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { TimelineList } from "@/components/shared/timeline-list";
import { Button } from "@/components/ui/button";
import { historyMilestones } from "@/content/data/history";
import { getHistoryPageContent } from "@/content/pages/history/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getHistoryPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "history"),
    dePath: routePath("de", "history"),
    image: content.meta.ogImage,
  });
}

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getHistoryPageContent(lang);
  const nav = getNavigationContent(lang);

  const rows = historyMilestones.map(milestone => ({
    id: milestone.id,
    year: milestone.period[lang],
    title: milestone.title[lang],
    paragraphs: [milestone.body[lang]],
    image: milestone.image,
    imageAlt: milestone.alt[lang],
  }));

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.history,
      path: routePath(lang, "history"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        breadcrumb={(
          <PageBreadcrumb
            items={[
              {
                label: nav.association,
                href: routePath(lang, "association"),
              },
              { label: nav.history },
            ]}
          />
        )}
        title={content.title}
        lead={content.lead}
        actions={(
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={routePath(lang, "schwingen")} />}
          >
            <span>{content.schwingenCta}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        )}
      />

      <SectionShell surface="sand">
        <TimelineList items={rows} />
      </SectionShell>
    </>
  );
}
