import type { Locale } from "@/types/locale";
import Image from "next/image";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { ScoreTable } from "@/components/schwingen/score-table";
import { Card } from "@/components/ui/card";
import { rulesContent } from "@/content/pages/schwingen/rules";
import { localize } from "@/types/locale";

export function RulesChapter({ locale }: { locale: Locale }) {
  const content = localize(rulesContent, locale);

  return (
    <>
      <SectionShell surface="paper">
        <div className="grid gap-8 md:grid-cols-2">
          {content.basics.map((item, idx) => (
            <Card key={item.image} className="overflow-hidden p-0">
              <PhotoFrame
                src={item.image}
                alt={item.imageAlt}
                ratio="3/2"
                priority={idx < 2}
                sizes="(min-width: 768px) 48vw, 100vw"
              />
              <div className="space-y-2 p-6">
                <p className="type-label text-primary">{item.label}</p>
                <h2 className="type-h3 text-foreground">{item.title}</h2>
                <p className="type-body text-foreground/90">{item.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={content.startingGrip.label}
            title={content.startingGrip.title}
          />
          <ol className="grid gap-8 md:grid-cols-3">
            {content.startingGrip.steps.map(step => (
              <li key={step.step} className="space-y-4">
                <PhotoFrame
                  src={step.image}
                  alt={step.imageAlt}
                  ratio="4/3"
                  sizes="(min-width: 768px) 32vw, 100vw"
                />
                <div className="space-y-1.5">
                  <p className="type-label text-primary tabular-nums">
                    {step.step}
                    {" · "}
                    {step.title}
                  </p>
                  <p className="type-body text-foreground/90">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              label={content.bout.label}
              title={content.bout.title}
              lead={content.bout.intro}
            />
            <ul className="space-y-3 type-body text-foreground/90">
              {content.bout.stopReasons.map(reason => (
                <li key={reason} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-primary" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-primary pl-4 type-body text-foreground">
              {content.bout.closingNote}
            </p>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="type-label text-muted-foreground">
                {content.scoring.label}
              </p>
              <h2 className="type-h2 text-foreground">
                {content.scoring.title}
              </h2>
              <p className="type-body max-w-[62ch] text-foreground/90">
                {content.scoring.legend}
              </p>
            </div>
            <ScoreTable
              rows={rulesContent.scoring.rows}
              locale={locale}
              columns={content.scoring.columns}
            />
            <div className="border border-border bg-secondary p-5">
              <p className="font-serif text-xl text-foreground">
                {content.scoring.penaltyTitle}
              </p>
              <p className="mt-1.5 type-body text-foreground/90">
                {content.scoring.penaltyBody}
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={content.backContact.label}
            title={content.backContact.title}
            lead={content.backContact.body}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.backContact.items.map(item => (
              <Card key={item.image} className="overflow-hidden p-0">
                <div className="relative aspect-square w-full bg-white">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-contain p-3"
                  />
                </div>
                <p className="border-t border-border px-4 py-3 text-base font-medium text-foreground">
                  {item.label}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
