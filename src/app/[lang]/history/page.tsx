import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { TimelineList } from "@/components/editorial/timeline-list";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { historyMilestones } from "@/content/history";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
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
  return buildPageMetadata({
    locale: lang,
    title: dict.meta.historyTitle,
    description: dict.meta.historyDescription,
    itPath: routePath("it", "history"),
    dePath: routePath("de", "history"),
    image: {
      url: "/images/history/storia-tappa-7.webp",
      alt:
        lang === "it"
          ? "Seconda Festa cantonale ticinese di lotta svizzera a Biasca nel 2025"
          : "Zweites Tessiner Kantonalschwingfest in Biasca 2025",
    },
  });
}

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { history } = dict;

  const rows = historyMilestones.map(m => ({
    id: m.id,
    year: m.period[lang],
    title: m.title[lang],
    paragraphs: [m.body[lang]],
    image: m.image,
    imageAlt: m.alt[lang],
  }));

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: dict.nav.history,
      path: routePath(lang, "history"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={history.label}
        title={history.title}
        lead={history.lead}
        actions={(
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={routePath(lang, "schwingen")} />}
          >
            <span>{history.schwingenCta}</span>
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
