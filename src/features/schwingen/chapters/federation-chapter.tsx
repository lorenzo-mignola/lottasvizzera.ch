import type { Locale } from "@/types/locale";
import { SectionShell } from "@/components/layout/section-shell";
import { Card } from "@/components/ui/card";
import { getFederationContent } from "@/content/pages/schwingen/get";
import { getSystemContent } from "@/content/shared/system/get";
import { RegionGrid } from "../region-grid";

export function FederationChapter({ locale }: { locale: Locale }) {
  const content = getFederationContent(locale);
  const { closeLabel } = getSystemContent(locale);

  return (
    <>
      <SectionShell surface="paper">
        <RegionGrid
          mapHeading={content.mapHeading}
          mapAlt={content.mapAlt}
          mapEnlargeLabel={content.mapEnlargeLabel}
          closeLabel={closeLabel}
          legendHeading={content.mapLegendHeading}
          ticinoRegionNote={content.ticinoRegionNote}
          esvFootnote={content.esvFootnote}
          regions={content.regions}
        />
      </SectionShell>

      <SectionShell surface="sand">
        <div className="flex flex-col gap-12">
          <div className="grid gap-6 md:grid-cols-2">
            {content.structureCards.map(card => (
              <Card key={card.title} className="gap-3 p-6">
                <h2 className="type-h3 text-foreground">{card.title}</h2>
                <p className="type-body text-foreground/90">{card.body}</p>
              </Card>
            ))}
          </div>

          <div className="flex flex-col gap-6 border-t border-border pt-10">
            <p className="type-label text-muted-foreground">
              {content.statsHeading}
            </p>
            <dl className="grid gap-6 sm:grid-cols-3">
              {content.stats.map(stat => (
                <div
                  key={stat.label}
                  className="border border-border bg-card p-6"
                >
                  <dt className="type-label text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 type-stat text-primary">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-2 border border-border bg-card p-6">
            <h2 className="type-h3 text-foreground">{content.womenNote.title}</h2>
            <p className="type-body max-w-[68ch] text-foreground/90">
              {content.womenNote.body}
            </p>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
