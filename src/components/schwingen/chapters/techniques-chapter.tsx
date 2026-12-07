import type { Locale } from "@/types/locale";
import { ArrowUpRight } from "lucide-react";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { TechniqueSequence } from "@/components/schwingen/technique-sequence";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";
import { getSchwingenPageContent } from "@/content/pages/schwingen";
import { techniquesContent } from "@/content/pages/schwingen/techniques";
import { localize } from "@/types/locale";

export function TechniquesChapter({ locale }: { locale: Locale }) {
  const content = localize(techniquesContent, locale);
  const { techniquesHeading } = getSchwingenPageContent(locale);

  return (
    <>
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="type-h2 text-foreground">
              {content.overviewHeading}
            </h2>
            {content.overviewParagraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="divide-y divide-border border-t border-b border-border lg:col-span-5">
            {content.pillars.map(pillar => (
              <div key={pillar.label} className="space-y-1 py-5">
                <dt className="type-label text-primary">{pillar.label}</dt>
                <dd className="font-serif text-xl text-foreground">
                  {pillar.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-12">
          <SectionHeader title={techniquesHeading} />
          {techniquesContent.sequences.map(sequence => (
            <TechniqueSequence
              key={sequence.id}
              sequence={sequence}
              locale={locale}
            />
          ))}
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="type-h2 text-foreground">
                {content.gripChange.title}
              </h2>
              {content.gripChange.paragraphs.map(paragraph => (
                <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6">
              <PhotoFrame
                src={content.gripChange.image}
                alt={content.gripChange.imageAlt}
                ratio="3/2"
              />
            </div>
          </div>

          <div className="space-y-6 border-t border-border pt-12">
            <SectionHeader
              label={content.bridge.label}
              title={content.bridge.title}
              lead={content.bridge.body}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              {content.bridge.images.map(image => (
                <PhotoFrame
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  ratio="3/2"
                />
              ))}
            </div>
          </div>

          <Alert className="border-border bg-secondary">
            <AlertDescription className="text-base text-foreground">
              {content.safetyNote}
            </AlertDescription>
          </Alert>
        </div>
      </SectionShell>

      <SectionShell surface="sand" spacing="compact">
        <div className="flex flex-col gap-6 border border-border bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="type-label text-primary">
              {content.videoArchive.label}
            </p>
            <h2 className="type-h3 text-foreground">
              {content.videoArchive.title}
            </h2>
            <p className="type-body max-w-[62ch] text-foreground/90">
              {content.videoArchive.body}
            </p>
          </div>
          <div className="shrink-0">
            <Button
              variant="outline"
              nativeButton={false}
              render={(
                <a
                  href={clubInfo.links.esvVideos}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              )}
            >
              <span>{content.videoArchive.cta}</span>
              <ArrowUpRight className="m-arrow" data-icon="inline-end" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
