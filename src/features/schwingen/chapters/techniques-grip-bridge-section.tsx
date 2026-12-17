import type { TechniquesContent } from "@/content/pages/schwingen/types";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface TechniquesGripBridgeSectionProps {
  gripChange: TechniquesContent["gripChange"];
  bridge: TechniquesContent["bridge"];
  safetyNote: string;
}

export function TechniquesGripBridgeSection({
  gripChange,
  bridge,
  safetyNote,
}: TechniquesGripBridgeSectionProps) {
  return (
    <SectionShell surface="paper">
      <div className="flex flex-col gap-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="type-h2 text-foreground">
              {gripChange.title}
            </h2>
            {gripChange.paragraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6">
            <PhotoFrame
              src={gripChange.image}
              alt={gripChange.imageAlt}
              ratio="3/2"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-border pt-12">
          <SectionHeader
            label={bridge.label}
            title={bridge.title}
            lead={bridge.body}
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {bridge.images.map(image => (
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
            {safetyNote}
          </AlertDescription>
        </Alert>
      </div>
    </SectionShell>
  );
}
