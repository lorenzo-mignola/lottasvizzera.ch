import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";
import { getTrainingPageContent } from "@/content/pages/training/get";
import { getEmbedsContent } from "@/content/shared/embeds/get";
import { getFormsContent } from "@/content/shared/forms/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { getSystemContent } from "@/content/shared/system/get";
import { TrialRequestForm } from "@/features/forms/trial-request-form";
import { TrainingAccessSection } from "@/features/training/training-access-section";
import { TrainingFaqSection } from "@/features/training/training-faq-section";
import { TrainingScheduleSection } from "@/features/training/training-schedule-section";
import { TrainingTrialSection } from "@/features/training/training-trial-section";
import { TrainingVenueSection } from "@/features/training/training-venue-section";
import { buildHomeBreadcrumbs, requireLocale, resolveLocale } from "@/lib/page-helpers";
import { routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildFaqJsonLd } from "@/lib/seo/page-json-ld";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getTrainingPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "training"),
    dePath: routePath("de", "training"),
    image: content.meta.ogImage,
  });
}

export default async function TrainingPage({ params }: PageProps) {
  const lang = await requireLocale(params);
  const content = getTrainingPageContent(lang);
  const nav = getNavigationContent(lang);
  const embeds = getEmbedsContent(lang);
  const formsCopy = getFormsContent(lang);
  const { closeLabel } = getSystemContent(lang);
  const trainingPath = routePath(lang, "training");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.training, path: trainingPath },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={buildFaqJsonLd(content.faqs)} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
        actions={(
          <>
            <Button nativeButton={false} render={<a href="#prova" />}>
              <span>{content.emailCta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(lang, "contacts")} />}
            >
              <span>{content.technicalContactLink}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </>
        )}
      />
      <TrainingScheduleSection content={content} />
      <TrainingVenueSection content={content} embeds={embeds} />
      <TrainingAccessSection content={content} closeLabel={closeLabel} />
      <TrainingFaqSection content={content} email={clubInfo.email} />
      <TrainingTrialSection
        content={content}
        clubEmail={clubInfo.email}
        form={<TrialRequestForm locale={lang} copy={formsCopy} clubEmail={clubInfo.email} />}
      />
    </>
  );
}
