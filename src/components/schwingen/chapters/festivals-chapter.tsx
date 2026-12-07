import type { Locale } from "@/types/locale";
import { ArrowUpRight } from "lucide-react";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/data/club";
import { festivalsContent } from "@/content/pages/schwingen/festivals";
import { localize } from "@/types/locale";

export function FestivalsChapter({ locale }: { locale: Locale }) {
  const content = localize(festivalsContent, locale);
  const { liveSeason } = content.federal;

  return (
    <>
      <SectionShell surface="paper">
        <div className="space-y-10">
          <SectionHeader
            label={content.dayFlow.label}
            title={content.dayFlow.title}
            lead={content.dayFlow.intro}
          />

          <div className="grid gap-6 md:grid-cols-3">
            {content.dayFlow.phases.map(phase => (
              <Card key={phase.title} className="space-y-2 p-6">
                <h3 className="font-serif text-xl text-foreground">
                  {phase.title}
                </h3>
                <p className="type-body text-foreground/90">{phase.body}</p>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <p className="border-l-2 border-primary pl-4 type-body text-foreground/90">
              {content.dayFlow.finalNote}
            </p>
            <div className="border border-border bg-secondary p-5">
              <p className="font-serif text-xl text-foreground">
                {content.dayFlow.categoriesTitle}
              </p>
              <p className="mt-1 type-body text-foreground/90">
                {content.dayFlow.categoriesBody}
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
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
                <div className="space-y-2 p-6">
                  <h3 className="type-h3 text-foreground">{item.title}</h3>
                  <p className="type-body text-foreground/90">{item.body}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-10">
          <SectionHeader title={content.levelsHeading} />
          <div className="grid gap-8 md:grid-cols-2">
            {content.levels.map(level => (
              <Card key={level.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={level.image}
                  alt={level.imageAlt}
                  ratio="3/2"
                />
                <div className="space-y-2 p-6">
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

      <SectionShell surface="sand">
        <div className="space-y-12">
          <SectionHeader
            label={content.federal.label}
            title={content.federal.title}
          />

          <div className="divide-y divide-border border-t border-b border-border">
            {content.federal.items.map(item => (
              <article
                key={item.image}
                className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-3 lg:col-span-6">
                  <p className="type-label text-primary">{item.label}</p>
                  <h3 className="type-h2 text-foreground">{item.title}</h3>
                  {item.body.map(paragraph => (
                    <p key={paragraph} className="type-body text-foreground/90">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="lg:col-span-6">
                  <PhotoFrame
                    src={item.image}
                    alt={item.imageAlt}
                    ratio="3/2"
                  />
                </div>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border border-border bg-card p-6">
              <p className="type-label text-primary">
                {content.federal.recordTitle}
              </p>
              <p className="mt-2 font-serif text-xl text-foreground">
                {content.federal.recordBody}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 border border-border bg-card p-6">
              <div className="space-y-1.5">
                <p className="type-label text-primary">{liveSeason.label}</p>
                <p className="type-body text-foreground/90">{liveSeason.body}</p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
                <a
                  href={clubInfo.links.esv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>{liveSeason.esvCalendarLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={clubInfo.links.isv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>{liveSeason.isvFestivalsLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={clubInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  <span>
                    Instagram
                    {" "}
                    {clubInfo.acronym[locale]}
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
