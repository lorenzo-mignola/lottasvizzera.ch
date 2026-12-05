import type { PartnerItem } from "@/content/partners";
import type { Locale } from "@/types/locale";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface PartnerGridProps {
  partners: PartnerItem[];
  locale: Locale;
  mainHeading: string;
  supportersHeading: string;
  visitLabel: string;
}

export function PartnerGrid({
  partners,
  locale,
  mainHeading,
  supportersHeading,
  visitLabel,
}: PartnerGridProps) {
  const mainSponsors = partners.filter(p => p.tier === "main");
  const supporters = partners.filter(p => p.tier === "supporter");

  return (
    <div className="space-y-14">
      <div className="space-y-5">
        <p className="type-label text-muted-foreground">{mainHeading}</p>
        <div className="grid gap-6">
          {mainSponsors.map(partner => (
            <a
              key={partner.id}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="m-card-link group grid gap-8 border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="flex items-center justify-center bg-white p-6 lg:col-span-4">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={260}
                  height={110}
                  className="max-h-24 w-auto object-contain"
                />
              </div>
              <div className="space-y-3 lg:col-span-8">
                <h3 className="type-h3 text-foreground group-hover:text-primary">
                  {partner.name}
                </h3>
                <p className="type-body max-w-2xl text-muted-foreground">
                  {partner.description[locale]}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4">
                  <span>{visitLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <p className="type-label text-muted-foreground">{supportersHeading}</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {supporters.map(partner => (
            <a
              key={partner.id}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="m-card-link group flex flex-col justify-between gap-6 border border-border bg-card p-6"
            >
              <div className="flex h-28 items-center justify-center bg-white p-4">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={220}
                  height={90}
                  className="max-h-20 w-auto object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl text-foreground group-hover:text-primary">
                    {partner.name}
                  </h3>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </div>
                <p className="text-sm text-muted-foreground">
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
