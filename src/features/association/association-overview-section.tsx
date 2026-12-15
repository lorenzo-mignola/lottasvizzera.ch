import type { AssociationPageContent } from "@/content/pages/association/schema";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";

interface AssociationOverviewSectionProps {
  content: AssociationPageContent;
}

export function AssociationOverviewSection({
  content,
}: AssociationOverviewSectionProps) {
  return (
    <SectionShell surface="paper">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-6 lg:col-span-6">
          {content.bodyParagraphs.map(paragraph => (
            <p
              key={paragraph}
              className="type-body max-w-[62ch] text-foreground/90"
            >
              {paragraph}
            </p>
          ))}

          <p className="type-body max-w-[62ch] text-foreground/90">
            {content.milestonesSummary}
          </p>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-b border-border py-6 sm:grid-cols-4">
            {content.clubNumbers.map(item => (
              <div key={item.label} className="flex flex-col gap-1">
                <dd className="type-stat text-primary">{item.value}</dd>
                <dt className="type-label text-muted-foreground">
                  {item.label}
                </dt>
              </div>
            ))}
          </dl>

          <div>
            <h2 className="type-h3 text-foreground">{content.teamHeading}</h2>
            <p className="mt-2 type-body max-w-[62ch] text-foreground/90">
              {content.teamBody}
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <PhotoFrame
            src={content.images.flag.src}
            alt={content.images.flag.alt}
            ratio="3/2"
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
          <PhotoFrame
            src={content.images.team.src}
            alt={content.images.team.alt}
            ratio="4/3"
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
        </div>
      </div>
    </SectionShell>
  );
}
