import type { Locale } from "@/types/locale";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { TimelineList } from "@/components/editorial/timeline-list";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Card } from "@/components/ui/card";
import { originsContent } from "@/content/pages/schwingen/origins";
import { localize } from "@/types/locale";

export function OriginsChapter({ locale }: { locale: Locale }) {
  const content = localize(originsContent, locale);
  const rows = content.milestones.map((milestone, idx) => ({
    id: `origin-${idx}`,
    year: milestone.year,
    title: milestone.title,
    paragraphs: milestone.body,
    image: milestone.image,
    imageAlt: milestone.imageAlt,
  }));

  return (
    <>
      <SectionShell surface="paper">
        <TimelineList items={rows} />
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={content.otherSports.label}
            title={content.otherSports.title}
          />
          <div className="grid gap-8 md:grid-cols-2">
            {content.otherSports.items.map(item => (
              <Card key={item.image} className="overflow-hidden p-0">
                <PhotoFrame
                  src={item.image}
                  alt={item.imageAlt}
                  ratio="3/2"
                  sizes="(min-width: 768px) 48vw, 100vw"
                />
                <div className="space-y-2 p-6">
                  <h3 className="type-h3 text-foreground">{item.title}</h3>
                  <p className="type-body text-foreground/90">{item.body}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
