import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/editorial/page-hero";
import { TimelineList } from "@/components/editorial/timeline-list";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { historyMilestones } from "@/content/data/history";
import { getHistoryPageContent } from "@/content/pages/history";
import { getNavigationContent } from "@/content/shared/navigation";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";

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
        label={content.label}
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

      <SectionShell surface="paper">
        <TimelineList items={rows} />
      </SectionShell>
    </>
  );
}
