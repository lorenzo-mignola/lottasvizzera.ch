import type { ContactsPageContent } from "@/content/pages/contacts/schema";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ExternalLink } from "@/components/shared/external-link";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/data/club";

interface ContactsInfoColumnProps {
  image: ContactsPageContent["image"];
  venueHeading: string;
  venueCta: string;
  trainingHref: string;
  socialHeading: string;
  instagramCta: string;
}

export function ContactsInfoColumn({
  image,
  venueHeading,
  venueCta,
  trainingHref,
  socialHeading,
  instagramCta,
}: ContactsInfoColumnProps) {
  const { venue } = clubInfo.training;

  return (
    <div className="flex flex-col gap-6 lg:col-span-6">
      <PhotoFrame
        src={image.src}
        alt={image.alt}
        ratio="3/2"
        priority
        sizes="(min-width: 1024px) 48vw, 100vw"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="flex flex-col justify-between gap-4 p-6">
          <div className="flex flex-col gap-2">
            <p className="type-label text-muted-foreground">{venueHeading}</p>
            <p className="font-serif text-xl text-foreground">{venue.name}</p>
            <p className="text-base text-foreground/90">
              {venue.street}
              <br />
              {venue.city}
            </p>
          </div>
          <Link
            href={trainingHref}
            className="inline-flex min-h-11 w-fit items-center gap-1.5 text-base font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            <span>{venueCta}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Card>

        <Card className="flex flex-col justify-between gap-4 p-6">
          <div className="flex flex-col gap-2">
            <p className="type-label text-muted-foreground">{socialHeading}</p>
            <p className="font-serif text-xl text-foreground">
              {clubInfo.instagramHandle}
            </p>
          </div>
          <ExternalLink
            href={clubInfo.instagramUrl}
            className="inline-flex min-h-11 w-fit items-center text-base font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            <span>{instagramCta}</span>
          </ExternalLink>
        </Card>
      </div>
    </div>
  );
}
