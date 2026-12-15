import type { PartnerItem } from "@/content/data/partners";
import type { Locale } from "@/types/locale";
import { MainSponsorCard, SupporterCard } from "./partner-card";

interface PartnerGridProps {
  partners: PartnerItem[];
  locale: Locale;
  mainHeading: string;
  supportersHeading: string;
  visitLabel: string;
  headingAs?: "h2" | "h3";
}

export function PartnerGrid({
  partners,
  locale,
  mainHeading,
  supportersHeading,
  visitLabel,
  headingAs = "h2",
}: PartnerGridProps) {
  const supporterHeading = headingAs === "h2"
    ? "h3"
    : "h4";
  const mainSponsors = partners.filter(p => p.tier === "main");
  const supporters = partners.filter(p => p.tier === "supporter");

  return (
    <div className="flex flex-col gap-14">
      <div className="grid gap-6">
        {mainSponsors.map(partner => (
          <MainSponsorCard
            key={partner.id}
            partner={partner}
            locale={locale}
            badgeLabel={mainHeading}
            visitLabel={visitLabel}
            variant="full"
            headingAs={headingAs}
          />
        ))}
      </div>

      <div className="flex flex-col gap-5 border-t border-border pt-10">
        <p className="type-label text-muted-foreground">{supportersHeading}</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {supporters.map(partner => (
            <SupporterCard
              key={partner.id}
              partner={partner}
              locale={locale}
              variant="full"
              headingAs={supporterHeading}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
