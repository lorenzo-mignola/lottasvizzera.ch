import type { PartnerItem } from "@/content/data/partners";
import type { Locale } from "@/types/locale";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PartnerGridProps {
  partners: PartnerItem[];
  locale: Locale;
  mainHeading: string;
  supportersHeading: string;
  visitLabel: string;
  headingAs?: "h2" | "h3";
}

const surfaceBg: Record<PartnerItem["logoSurface"], string> = {
  dark: "bg-foreground",
  white: "bg-white",
};

export function PartnerGrid({
  partners,
  locale,
  mainHeading,
  supportersHeading,
  visitLabel,
  headingAs = "h2",
}: PartnerGridProps) {
  const MainHeading = headingAs;
  const SupporterHeading = headingAs === "h2"
    ? "h3"
    : "h4";
  const mainSponsors = partners.filter(p => p.tier === "main");
  const supporters = partners.filter(p => p.tier === "supporter");

  return (
    <div className="flex flex-col gap-14">
      <div className="grid gap-6">
        {mainSponsors.map(partner => (
          <a
            key={partner.id}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="m-card-link group grid overflow-hidden border border-foreground/25 bg-card lg:grid-cols-12"
          >
            <div
              className={cn(
                "flex min-h-52 items-center justify-center border-b border-border p-10 lg:col-span-5 lg:min-h-64 lg:border-r lg:border-b-0",
                surfaceBg[partner.logoSurface],
              )}
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={partner.logoWidth}
                height={partner.logoHeight}
                priority
                unoptimized
                className="h-32 w-auto object-contain sm:h-40"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-7 sm:p-10 lg:col-span-7">
              <div>
                <Badge className="bg-primary text-primary-foreground">
                  {mainHeading}
                </Badge>
              </div>
              <MainHeading className="type-h2 text-foreground group-hover:text-primary">
                {partner.name}
              </MainHeading>
              <p className="type-lead max-w-[62ch] text-foreground">
                {partner.description[locale]}
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-base font-medium text-primary underline underline-offset-4">
                <span>{visitLabel}</span>
                <ArrowUpRight className="m-arrow size-4" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>

      <div className="flex flex-col gap-5 border-t border-border pt-10">
        <p className="type-label text-muted-foreground">{supportersHeading}</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {supporters.map(partner => (
            <a
              key={partner.id}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="m-card-link group flex flex-col gap-5 border border-border bg-card p-5 sm:flex-row sm:items-center"
            >
              <div
                className={cn(
                  "flex h-20 w-full shrink-0 items-center justify-center border border-border/60 p-2.5 sm:w-40",
                  surfaceBg[partner.logoSurface],
                )}
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.logoWidth}
                  height={partner.logoHeight}
                  unoptimized
                  className="max-h-14 w-auto object-contain"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <SupporterHeading className="font-serif text-xl leading-snug text-foreground group-hover:text-primary">
                    {partner.name}
                  </SupporterHeading>
                  <ArrowUpRight className="m-arrow size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </div>
                <p className="type-body text-foreground">
                  {partner.description[locale]}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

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
        <a
          key={partner.id}
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="m-card-link group grid overflow-hidden border border-foreground/30 bg-card lg:grid-cols-12"
        >
          <div
            className={cn(
              "flex min-h-44 items-center justify-center border-b border-border p-8 lg:col-span-4 lg:min-h-52 lg:border-r lg:border-b-0",
              surfaceBg[partner.logoSurface],
            )}
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              width={partner.logoWidth}
              height={partner.logoHeight}
              unoptimized
              className="h-28 w-auto object-contain sm:h-36"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-8 lg:col-span-8">
            <div>
              <Badge className="bg-primary text-primary-foreground">
                {mainHeading}
              </Badge>
            </div>
            <h3 className="type-h2 text-foreground group-hover:text-primary">
              {partner.name}
            </h3>
            <p className="type-body max-w-[62ch] text-foreground">
              {partner.description[locale]}
            </p>
            <span className="inline-flex items-center gap-1.5 pt-1 text-base font-medium text-primary underline underline-offset-4">
              <span>{visitLabel}</span>
              <ArrowUpRight className="m-arrow size-4" aria-hidden="true" />
            </span>
          </div>
        </a>
      ))}

      <div className="flex flex-col gap-3 pt-2">
        <p className="type-label text-muted-foreground">{supportersHeading}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {supporters.map(partner => (
            <a
              key={partner.id}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="m-card-link group flex items-center gap-4 border border-border bg-card p-3.5"
            >
              <div
                className={cn(
                  "flex h-14 w-28 shrink-0 items-center justify-center border border-border/60 p-1.5 sm:w-32",
                  surfaceBg[partner.logoSurface],
                )}
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.logoWidth}
                  height={partner.logoHeight}
                  unoptimized
                  className="max-h-10 w-auto object-contain"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg leading-snug text-foreground group-hover:text-primary">
                    {partner.name}
                  </h3>
                  <ArrowUpRight
                    className="m-arrow size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="type-small text-muted-foreground">
                  {partner.description[locale]}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
