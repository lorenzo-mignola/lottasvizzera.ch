import type { EventsPageContent } from "@/content/pages/events/schema";
import type { Locale } from "@/types/locale";
import { SectionShell } from "@/components/layout/section-shell";
import { FactList } from "@/components/shared/fact-list";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { clubInfo } from "@/content/data/club";

interface EventsOfferSectionProps {
  content: EventsPageContent;
  locale: Locale;
}

export function EventsOfferSection({
  content,
  locale,
}: EventsOfferSectionProps) {
  const specs = clubInfo.matSpecs.map(spec => ({
    label: spec.label[locale],
    value: spec.value[locale],
  }));

  return (
    <SectionShell surface="sand">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <h2 className="type-h2 text-foreground">
            {content.whatWeOfferHeading}
          </h2>
          <p className="type-body max-w-[62ch] text-foreground">
            {content.whatWeOfferBody}
          </p>

          <ul className="flex flex-col gap-3 border-t border-border pt-6 type-body text-foreground">
            {content.points.map(point => (
              <li key={point} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 bg-primary"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <PhotoFrame
            src={content.image.src}
            alt={content.image.alt}
            ratio="3/2"
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
          />

          <div className="border border-border bg-card p-6">
            <p className="type-label mb-4 text-muted-foreground">
              {content.specsHeading}
            </p>
            <FactList items={specs} bordered={false} density="compact" />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
