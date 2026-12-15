import type { TrainingPageContent } from "@/content/pages/training/schema";
import type { EmbedsContent } from "@/content/shared/embeds/schema";
import { SectionShell } from "@/components/layout/section-shell";
import { ExternalFrame } from "@/components/shared/external-frame";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { clubInfo } from "@/content/data/club";

interface TrainingVenueSectionProps {
  content: TrainingPageContent;
  embeds: EmbedsContent;
}

export function TrainingVenueSection({
  content,
  embeds,
}: TrainingVenueSectionProps) {
  const { venue } = clubInfo.training;

  return (
    <SectionShell surface="paper">
      <div className="flex flex-col gap-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <p className="type-label text-muted-foreground">
              {content.venueLabel}
            </p>
            <h2 className="type-display-moment text-foreground">
              {venue.shortHeadline}
            </h2>
            <h3 className="type-h3 text-foreground">{content.venueHeading}</h3>
            <p className="type-body max-w-[62ch] text-foreground">
              {content.venueBody}
            </p>
          </div>
          <div className="lg:col-span-5">
            <PhotoFrame
              src={content.venueImage.src}
              alt={content.venueImage.alt}
              ratio="3/2"
            />
          </div>
        </div>

        <ExternalFrame
          iframeSrc={venue.googleMapsEmbedUrl}
          iframeTitle={venue.name}
          externalUrl={venue.googleMapsSearchUrl}
          externalLabel={embeds.mapsExternal}
          loadingLabel={embeds.mapsLoading}
          heightClass="h-[440px]"
        />
      </div>
    </SectionShell>
  );
}
