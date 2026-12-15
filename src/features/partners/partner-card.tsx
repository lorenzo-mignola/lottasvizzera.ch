import type { PartnerVariant } from "./partner-card-styles";
import type { PartnerItem } from "@/content/data/partners";
import type { Locale } from "@/types/locale";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { mainStyles, supporterStyles, surfaceBg } from "./partner-card-styles";

export function MainSponsorCard({
  partner,
  locale,
  badgeLabel,
  visitLabel,
  variant,
  headingAs = "h2",
}: {
  partner: PartnerItem;
  locale: Locale;
  badgeLabel: string;
  visitLabel: string;
  variant: PartnerVariant;
  headingAs?: "h2" | "h3";
}) {
  const Heading = headingAs;
  const s = mainStyles[variant];
  return (
    <a href={partner.url} target="_blank" rel="noopener noreferrer" className={s.card}>
      <div className={cn(s.logoBox, surfaceBg[partner.logoSurface])}>
        <Image src={partner.logo} alt={partner.name} width={partner.logoWidth} height={partner.logoHeight} priority={variant === "full"} unoptimized className={s.logo} />
      </div>
      <div className={s.body}>
        <div><Badge className="bg-primary text-primary-foreground">{badgeLabel}</Badge></div>
        <Heading className="type-h2 text-foreground group-hover:text-primary">{partner.name}</Heading>
        <p className={s.desc}>{partner.description[locale]}</p>
        <span className="inline-flex items-center gap-1.5 pt-1 text-base font-medium text-primary underline underline-offset-4">
          <span>{visitLabel}</span>
          <ArrowUpRight className="m-arrow size-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

export function SupporterCard({
  partner,
  locale,
  variant,
  headingAs = "h3",
}: {
  partner: PartnerItem;
  locale: Locale;
  variant: PartnerVariant;
  headingAs?: "h3" | "h4";
}) {
  const Heading = headingAs;
  const s = supporterStyles[variant];
  return (
    <a href={partner.url} target="_blank" rel="noopener noreferrer" className={s.card}>
      <div className={cn(s.logoBox, surfaceBg[partner.logoSurface])}>
        <Image src={partner.logo} alt={partner.name} width={partner.logoWidth} height={partner.logoHeight} unoptimized className={s.logo} />
      </div>
      <div className={s.body}>
        <div className="flex items-center justify-between gap-2">
          <Heading className={s.title}>{partner.name}</Heading>
          <ArrowUpRight className="m-arrow size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
        </div>
        <p className={s.desc}>{partner.description[locale]}</p>
      </div>
    </a>
  );
}
