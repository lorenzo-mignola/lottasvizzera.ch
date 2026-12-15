import type { RegionalFederation } from "@/content/pages/schwingen/types";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { RegionMapPanel } from "./region-map-panel";

interface RegionGridProps {
  mapHeading: string;
  mapAlt: string;
  mapEnlargeLabel: string;
  closeLabel: string;
  legendHeading: string;
  ticinoRegionNote: string;
  esvFootnote: string;
  regions: RegionalFederation[];
}

const regionMapColor: Record<string, string> = {
  NWSV: "#4E78A8",
  NOSV: "#3F8C82",
  BKSV: "#D39A32",
  SWSV: "#8666A8",
  ISV: "#A94B58",
};

const legendOrder = ["ISV", "BKSV", "NOSV", "NWSV", "SWSV"] as const;

export function RegionGrid({ regions, ...mapProps }: RegionGridProps) {
  const orderedForLegend = legendOrder
    .map(code => regions.find(r => r.code === code))
    .filter((r): r is RegionalFederation => Boolean(r));

  const orderedForCards = [
    ...regions.filter(r => r.isTicinoRegion),
    ...regions.filter(r => !r.isTicinoRegion),
  ];

  return (
    <div className="flex flex-col gap-12">
      <RegionMapPanel
        {...mapProps}
        regions={orderedForLegend}
        colors={regionMapColor}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {orderedForCards.map(region => (
          <div
            key={region.code}
            className={cn(
              "flex flex-col gap-4 border bg-card p-6",
              region.isTicinoRegion
                ? "border-primary sm:col-span-2 lg:col-span-2"
                : "border-border",
            )}
          >
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center border border-border/60 bg-white p-2">
                <Image
                  src={region.logo}
                  alt={region.code}
                  width={48}
                  height={48}
                  className="max-h-11 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="inline-flex items-center gap-2 type-label text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block size-2.5 shrink-0"
                    style={{ backgroundColor: regionMapColor[region.code] }}
                  />
                  <span>{region.code}</span>
                </p>
                <h3 className="font-serif text-xl text-foreground">
                  {region.name}
                </h3>
              </div>
            </div>
            <p className="text-base leading-relaxed text-foreground">
              {region.cantons}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
