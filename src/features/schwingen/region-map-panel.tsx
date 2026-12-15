import type { RegionalFederation } from "@/content/pages/schwingen/types";
import { LightboxImage } from "@/components/shared/lightbox-image";

interface RegionMapPanelProps {
  mapHeading: string;
  mapAlt: string;
  mapEnlargeLabel: string;
  closeLabel: string;
  legendHeading: string;
  ticinoRegionNote: string;
  esvFootnote: string;
  regions: RegionalFederation[];
  colors: Record<string, string>;
}

export function RegionMapPanel({
  mapHeading,
  mapAlt,
  mapEnlargeLabel,
  closeLabel,
  legendHeading,
  ticinoRegionNote,
  esvFootnote,
  regions,
  colors,
}: RegionMapPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="type-h2 text-foreground">{mapHeading}</h2>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-8">
          <LightboxImage
            src="/images/schwingen/mappa-svizzera.svg"
            alt={mapAlt}
            title={mapHeading}
            enlargeLabel={mapEnlargeLabel}
            closeLabel={closeLabel}
            aspectClass="aspect-[3/2]"
            priority
            unoptimized
          />
        </div>

        <div className="flex flex-col justify-between gap-6 border border-border bg-card p-6 lg:col-span-4">
          <div className="flex flex-col gap-4">
            <p className="type-label text-muted-foreground">
              {legendHeading}
            </p>
            <ul className="flex flex-col divide-y divide-border border-t border-b border-border">
              {regions.map(region => (
                <li
                  key={region.code}
                  className="flex items-start gap-3 py-3"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-3.5 shrink-0"
                    style={{ backgroundColor: colors[region.code] }}
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-base font-medium text-foreground">
                      {region.code}
                      {" · "}
                      {region.name}
                    </span>
                    {region.isTicinoRegion && (
                      <span className="type-small text-primary">
                        {ticinoRegionNote}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="type-small text-muted-foreground">
            {esvFootnote}
          </p>
        </div>
      </div>
    </div>
  );
}
