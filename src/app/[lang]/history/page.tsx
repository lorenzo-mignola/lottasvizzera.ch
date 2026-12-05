import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { TimelineList } from "@/components/editorial/timeline-list";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { historyMilestones } from "@/content/history";
import { getDictionary } from "@/content/ui";
import { buildAlternates, routePath } from "@/lib/routes";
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
    title: dict.meta.historyTitle,
    description: dict.meta.historyDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "history"),
      routePath("de", "history"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.historyTitle,
      description: dict.meta.historyDescription,
    },
  };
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
    isLogo: m.isLogo,
  }));

  return (
    <>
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
            <ArrowRight data-icon="inline-end" />
          </Button>
        )}
      />

      <SectionShell surface="paper">
        <TimelineList items={rows} />
      </SectionShell>
    </>
  );
}
