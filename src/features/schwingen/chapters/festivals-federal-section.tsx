import type { FestivalsContent } from "@/content/pages/schwingen/types";
import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { ExternalLink } from "@/components/shared/external-link";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { clubInfo } from "@/content/data/club";

interface FestivalsFederalSectionProps {
  locale: Locale;
  federal: FestivalsContent["federal"];
}

export function FestivalsFederalSection({
  locale,
  federal,
}: FestivalsFederalSectionProps) {
  const { liveSeason } = federal;

  return (
    <SectionShell surface="sand">
      <div className="flex flex-col gap-12">
        <SectionHeader label={federal.label} title={federal.title} />

        <div className="divide-y divide-border border-t border-b border-border">
          {federal.items.map(item => (
            <article
              key={item.image}
              className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="flex flex-col gap-3 lg:col-span-6">
                <p className="type-label text-primary">{item.label}</p>
                <h3 className="type-h2 text-foreground">{item.title}</h3>
                {item.body.map(paragraph => (
                  <p key={paragraph} className="type-body text-foreground/90">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-6">
                <PhotoFrame src={item.image} alt={item.imageAlt} ratio="3/2" />
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="border border-border bg-card p-6">
            <p className="type-label text-primary">{federal.recordTitle}</p>
            <p className="mt-2 font-serif text-xl text-foreground">
              {federal.recordBody}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 border border-border bg-card p-6">
            <div className="flex flex-col gap-2">
              <p className="type-label text-primary">{liveSeason.label}</p>
              <p className="type-body text-foreground/90">{liveSeason.body}</p>
              <p className="type-body text-foreground">{liveSeason.rhythm}</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
              <ExternalLink
                href={clubInfo.links.esv}
                className="gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
              >
                <span>{liveSeason.esvCalendarLabel}</span>
              </ExternalLink>
              <ExternalLink
                href={clubInfo.links.isv}
                className="gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
              >
                <span>{liveSeason.isvFestivalsLabel}</span>
              </ExternalLink>
              <ExternalLink
                href={clubInfo.instagramUrl}
                className="gap-1 text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                <span>
                  Instagram
                  {" "}
                  {clubInfo.acronym[locale]}
                </span>
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
