import type { MembershipPageContent } from "@/content/pages/membership/schema";
import { ExternalLink } from "@/components/shared/external-link";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/data/club";

interface MembershipInfoColumnProps {
  content: MembershipPageContent;
}

export function MembershipInfoColumn({ content }: MembershipInfoColumnProps) {
  return (
    <div className="flex flex-col gap-6 lg:col-span-5">
      <PhotoFrame
        src={content.image.src}
        alt={content.image.alt}
        ratio="3/2"
        objectPosition="object-top"
        priority
        sizes="(min-width: 1024px) 40vw, 100vw"
      />

      <Card className="gap-4 p-6">
        <h2 className="type-h3 text-foreground">{content.valueHeading}</h2>
        <p className="type-body text-foreground/90">{content.valueBody1}</p>
        <p className="type-body text-foreground/90">{content.valueBody2}</p>

        <div className="border-t border-border pt-4 text-base">
          <p className="type-label text-muted-foreground">
            {content.contactLabel}
          </p>
          <p className="mt-1 font-medium text-foreground">
            {content.contactRole}
          </p>
          <a
            href={`mailto:${clubInfo.email}`}
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            {clubInfo.email}
          </a>
        </div>

        <p className="border-t border-border pt-4 text-base text-foreground">
          {content.pdfHintPrefix}
          <ExternalLink
            href={clubInfo.membership.pdfUrl}
            className="text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            {content.pdfLinkLabel}
          </ExternalLink>
          {content.pdfHintSuffix}
        </p>
      </Card>
    </div>
  );
}
