import type { HomePageContent } from "@/content/pages/home/schema";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Button } from "@/components/ui/button";

interface HomeEventsSectionProps {
  events: HomePageContent["events"];
  eventsHref: string;
}

export function HomeEventsSection({
  events,
  eventsHref,
}: HomeEventsSectionProps) {
  return (
    <SectionShell surface="sand">
      <div className="flex flex-col gap-8">
        <SectionHeader
          label={events.label}
          title={events.title}
          lead={events.lead}
          action={(
            <Button nativeButton={false} render={<Link href={eventsHref} />}>
              <span>{events.cta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          )}
        />

        <PhotoFrame
          src={events.image.src}
          alt={events.image.alt}
          ratio="16/9"
          sizes="(min-width: 1024px) 1280px, 100vw"
        />
      </div>
    </SectionShell>
  );
}
