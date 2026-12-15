import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { getAssociationPageContent } from "@/content/pages/association/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { AssociationMembersSections } from "@/features/association/association-members-sections";
import { AssociationOverviewSection } from "@/features/association/association-overview-section";
import { buildHomeBreadcrumbs, requireLocale, resolveLocale } from "@/lib/page-helpers";
import { routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/page-json-ld";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const { meta } = getAssociationPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: meta.title,
    description: meta.description,
    itPath: routePath("it", "association"),
    dePath: routePath("de", "association"),
    image: meta.ogImage,
  });
}

export default async function AssociationPage({ params }: PageProps) {
  const lang = await requireLocale(params);
  const content = getAssociationPageContent(lang);
  const nav = getNavigationContent(lang);
  const associationPath = routePath(lang, "association");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.associationOverview, path: associationPath },
  ]);
  const aboutPageLd = buildWebPageJsonLd({
    type: "AboutPage",
    locale: lang,
    name: content.meta.title,
    description: content.meta.description,
    path: associationPath,
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={aboutPageLd} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
        actions={(
          <>
            <Button nativeButton={false} render={<Link href={routePath(lang, "membership")} />}>
              {nav.joinCta}
            </Button>
            <Button variant="outline" nativeButton={false} render={<Link href={routePath(lang, "history")} />}>
              <span>{content.historyCta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </>
        )}
      />
      <AssociationOverviewSection content={content} />
      <AssociationMembersSections content={content} locale={lang} />
    </>
  );
}
