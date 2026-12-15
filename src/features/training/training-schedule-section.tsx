import type { TrainingPageContent } from "@/content/pages/training/schema";
import { SectionShell } from "@/components/layout/section-shell";
import { FactList } from "@/components/shared/fact-list";
import { PhotoFrame } from "@/components/shared/photo-composition";

interface TrainingScheduleSectionProps {
  content: TrainingPageContent;
}

export function TrainingScheduleSection({
  content,
}: TrainingScheduleSectionProps) {
  return (
    <SectionShell surface="sand">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <h2 className="type-h2 text-foreground">{content.scheduleHeading}</h2>

          <FactList items={content.detailsRows} />

          <p className="border-l-2 border-primary pl-4 type-body text-foreground">
            {content.freeNote}
          </p>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7">
          <PhotoFrame
            src={content.gallery.featured.src}
            alt={content.gallery.featured.alt}
            ratio="3/2"
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {content.gallery.thumbnails.map(image => (
              <PhotoFrame
                key={image.src}
                src={image.src}
                alt={image.alt}
                ratio="4/3"
                sizes="(min-width: 1024px) 19vw, (min-width: 640px) 32vw, 100vw"
              />
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
