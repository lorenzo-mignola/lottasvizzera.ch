import type { Locale } from "@/types/locale";
import { SectionShell } from "@/components/layout/section-shell";
import { RegionGrid } from "@/components/schwingen/region-grid";
import { Card } from "@/components/ui/card";
import { federationContent } from "@/content/pages/schwingen/federation";
import { getSystemContent } from "@/content/shared/system";
import { localize } from "@/types/locale";

export function FederationChapter({ locale }: { locale: Locale }) {
  const content = localize(federationContent, locale);
  const { closeLabel } = getSystemContent(locale);

  return (
    <>
      <SectionShell surface="paper">
        <RegionGrid
          locale={locale}
          mapHeading={content.mapHeading}
          mapAlt={content.mapAlt}
          mapEnlargeLabel={content.mapEnlargeLabel}
          closeLabel={closeLabel}
          legendHeading={content.mapLegendHeading}
          ticinoRegionNote={content.ticinoRegionNote}
          esvFootnote={content.esvFootnote}
          regions={federationContent.regions}
        />
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            {content.structureCards.map(card => (
              <Card key={card.title} className="space-y-3 p-6">
                <h2 className="type-h3 text-foreground">{card.title}</h2>
                <p className="type-body text-foreground/90">{card.body}</p>
              </Card>
            ))}
          </div>

          <div className="space-y-5 border-t border-border pt-10">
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
        </div>
      </SectionShell>
    </>
  );
}
