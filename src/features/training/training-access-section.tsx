import type { TrainingPageContent } from "@/content/pages/training/schema";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { LightboxImage } from "@/components/shared/lightbox-image";

interface TrainingAccessSectionProps {
  content: TrainingPageContent;
  closeLabel: string;
}

export function TrainingAccessSection({
  content,
  closeLabel,
}: TrainingAccessSectionProps) {
  return (
    <SectionShell surface="paper">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <SectionHeader
            title={content.accessHeading}
            lead={content.accessBody}
          />
          <p className="border-l-2 border-primary pl-4 type-body text-foreground">
            {content.parkingNote}
          </p>
        </div>
        <div className="lg:col-span-7">
          <LightboxImage
            src={content.accessImage.src}
            alt={content.accessImage.alt}
            title={content.accessHeading}
            enlargeLabel={content.accessEnlargeLabel}
            closeLabel={closeLabel}
          />
        </div>
      </div>
    </SectionShell>
  );
}
