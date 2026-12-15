import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/section-shell";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { clubInfo } from "@/content/data/club";
import { getContactsPageContent } from "@/content/pages/contacts/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { ContactsInfoColumn } from "@/features/contacts/contacts-info-column";
import { ContactsReferentsColumn } from "@/features/contacts/contacts-referents-column";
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
  const { meta } = getContactsPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: meta.title,
    description: meta.description,
    itPath: routePath("it", "contacts"),
    dePath: routePath("de", "contacts"),
    image: meta.ogImage,
  });
}

export default async function ContactsPage({ params }: PageProps) {
  const lang = await requireLocale(params);
  const content = getContactsPageContent(lang);
  const nav = getNavigationContent(lang);
  const contactsPath = routePath(lang, "contacts");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.contacts, path: contactsPath },
  ]);
  const contactPageLd = buildWebPageJsonLd({
    type: "ContactPage",
    locale: lang,
    name: content.meta.title,
    description: content.meta.description,
    path: contactsPath,
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={contactPageLd} />
      <InnerHero label={content.label} title={content.title} lead={content.lead} />
      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <ContactsReferentsColumn
            directEmailLabel={content.directEmailLabel}
            clubEmail={clubInfo.email}
            referentsHeading={content.referentsHeading}
            referents={content.referents}
            allCommitteeCta={content.allCommitteeCta}
            associationHref={routePath(lang, "association")}
          />
          <ContactsInfoColumn
            image={content.image}
            venueHeading={content.venueHeading}
            venueCta={content.venueCta}
            trainingHref={routePath(lang, "training")}
            socialHeading={content.socialHeading}
            instagramCta={content.instagramCta}
          />
        </div>
      </SectionShell>
    </>
  );
}
