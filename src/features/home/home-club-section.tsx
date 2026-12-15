import type { HomePageContent } from "@/content/pages/home/schema";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BrandCtaBand } from "@/components/shared/brand-cta-band";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Button } from "@/components/ui/button";

interface HomeClubSectionProps {
  club: HomePageContent["club"];
  associationHref: string;
  historyHref: string;
}

export function HomeClubSection({
  club,
  associationHref,
  historyHref,
}: HomeClubSectionProps) {
  return (
    <BrandCtaBand
      spacing="compact"
      label={club.label}
      title={club.title}
      lead={club.lead}
      actions={(
        <>
          <Button
            nativeButton={false}
            className="bg-card text-foreground hover:bg-secondary"
            render={<Link href={associationHref} />}
          >
            {club.associationLink}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10"
            render={<Link href={historyHref} />}
          >
            <span>{club.historyLink}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        </>
      )}
      side={(
        <PhotoFrame
          src={club.image.src}
          alt={club.image.alt}
          ratio="4/3"
          sizes="(min-width: 1024px) 42vw, 100vw"
        />
      )}
    />
  );
}
