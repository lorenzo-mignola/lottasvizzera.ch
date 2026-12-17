import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Card } from "@/components/ui/card";
import { getFestivalsContent } from "@/content/pages/schwingen/get";
import { FestivalsDayFlow } from "./festivals-day-flow";
import { FestivalsFederalSection } from "./festivals-federal-section";

export function FestivalsChapter({ locale }: { locale: Locale }) {
  const content = getFestivalsContent(locale);

  return (
    <>
      <FestivalsDayFlow dayFlow={content.dayFlow} />

      <SectionShell surface="sand">
        <div className="flex flex-col gap-12">
          <SectionHeader
            label={content.awards.label}
            title={content.awards.title}
          />
          <div className="grid gap-8 md:grid-cols-2">
            {content.awards.items.map(item => (
              <Card key={item.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={item.image}
                  alt={item.imageAlt}
                  ratio="3/2"
                />
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="type-h3 text-foreground">{item.title}</h3>
                  <p className="type-body text-foreground/90">{item.body}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="flex flex-col gap-6 border-t border-border pt-10">
            <h3 className="type-h3 text-foreground">{content.awards.titlesHeading}</h3>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {content.awards.titles.map(entry => (
                <div key={entry.term} className="flex flex-col gap-2 border border-border bg-card p-5">
                  <dt className="font-serif text-xl text-foreground">{entry.term}</dt>
                  <dd className="type-body text-foreground/90">{entry.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="flex flex-col gap-12">
          <SectionHeader title={content.levelsHeading} />
          <div className="grid gap-8 md:grid-cols-2">
            {content.levels.map(level => (
              <Card key={level.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={level.image}
                  alt={level.imageAlt}
                  ratio="3/2"
                />
                <div className="flex flex-col gap-2 p-6">
                  <p className="type-label text-primary">{level.label}</p>
                  <h3 className="type-h3 text-foreground">{level.title}</h3>
                  {level.body.map(paragraph => (
                    <p key={paragraph} className="type-body text-foreground/90">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>

      <FestivalsFederalSection locale={locale} federal={content.federal} />
    </>
  );
}
