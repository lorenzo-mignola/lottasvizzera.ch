import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/section-shell";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { clubInfo } from "@/content/data/club";
import { getMembershipPageContent } from "@/content/pages/membership/get";
import { getFormsContent } from "@/content/shared/forms/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { MembershipForm } from "@/features/forms/membership-form";
import { MembershipInfoColumn } from "@/features/forms/membership-info-column";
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
  const content = getMembershipPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "membership"),
    dePath: routePath("de", "membership"),
    image: content.meta.ogImage,
  });
}

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getMembershipPageContent(lang);
  const nav = getNavigationContent(lang);
  const formsCopy = getFormsContent(lang);
  const membershipPath = routePath(lang, "membership");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.joinCta, path: membershipPath },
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
              { label: nav.joinCta },
            ]}
          />
        )}
        title={content.title}
        lead={content.lead}
      />

      <SectionShell surface="sand">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <MembershipInfoColumn content={content} />

          <div className="lg:col-span-7">
            <MembershipForm
              locale={lang}
              copy={formsCopy}
              clubEmail={clubInfo.email}
            />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
