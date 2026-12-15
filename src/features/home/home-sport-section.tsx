import type { HomePageContent } from "@/content/pages/home/schema";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HomeSportSectionProps {
  sport: HomePageContent["sport"];
  schwingenHref: string;
}

export function HomeSportSection({
  sport,
  schwingenHref,
}: HomeSportSectionProps) {
  return (
    <SectionShell surface="sand">
      <div className="flex flex-col gap-10">
        <SectionHeader
          label={sport.label}
          title={sport.title}
          lead={sport.lead}
          action={(
            <Button nativeButton={false} render={<Link href={schwingenHref} />}>
              <span>{sport.cta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          )}
        />

        <div className="grid gap-3 sm:gap-6 md:grid-cols-2">
          {sport.images.map(image => (
            <PhotoFrame
              key={image.src}
              src={image.src}
              alt={image.alt}
              ratio="3/2"
              sizes="(min-width: 1024px) 48vw, 50vw"
            />
          ))}
        </div>

        <dl className="grid border-t border-b border-border lg:grid-cols-3 lg:gap-10">
          {sport.highlights.map((item, idx) => (
            <div
              key={item.title}
              className={cn(
                "flex flex-col gap-1.5 py-6",
                idx < sport.highlights.length - 1
                && "border-b border-border lg:border-b-0",
              )}
            >
              <dt className="font-serif text-xl text-foreground">
                {item.title}
              </dt>
              <dd className="type-body text-foreground/90">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </SectionShell>
  );
}
