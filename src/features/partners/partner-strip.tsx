import type { PartnerItem } from "@/content/data/partners";
import type { Locale } from "@/types/locale";
import { MainSponsorCard, SupporterCard } from "./partner-card";

interface PartnerStripProps {
  partners: PartnerItem[];
  locale: Locale;
  mainHeading: string;
  supportersHeading: string;
  visitLabel: string;
}

export function PartnerStrip({
  partners,
  locale,
  mainHeading,
  supportersHeading,
  visitLabel,
}: PartnerStripProps) {
  const mainSponsors = partners.filter(p => p.tier === "main");
  const supporters = partners.filter(p => p.tier === "supporter");

  return (
    <div className="flex flex-col gap-6">
      {mainSponsors.map(partner => (
        <MainSponsorCard
          key={partner.id}
          partner={partner}
          locale={locale}
          badgeLabel={mainHeading}
          visitLabel={visitLabel}
          variant="compact"
          headingAs="h3"
        />
      ))}

      <div className="flex flex-col gap-3 pt-2">
        <p className="type-label text-muted-foreground">{supportersHeading}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {supporters.map(partner => (
            <SupporterCard
              key={partner.id}
              partner={partner}
              locale={locale}
              variant="compact"
              headingAs="h3"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
