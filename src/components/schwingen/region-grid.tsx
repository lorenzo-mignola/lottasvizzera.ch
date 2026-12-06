import type { RegionalFederation } from "@/content/schwingen/types";
import type { Locale } from "@/types/locale";
import Image from "next/image";
import { LightboxImage } from "@/components/editorial/lightbox-image";
import { cn } from "@/lib/utils";

interface RegionGridProps {
  locale: Locale;
  mapHeading: string;
  mapAlt: string;
  mapEnlargeLabel: string;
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

export function RegionGrid({
  locale,
  mapHeading,
  mapAlt,
  mapEnlargeLabel,
  regions,
}: RegionGridProps) {
  const orderedForLegend = legendOrder
    .map(code => regions.find(r => r.code === code))
    .filter((r): r is RegionalFederation => Boolean(r));

  const orderedForCards = [
    ...regions.filter(r => r.isTicinoRegion),
    ...regions.filter(r => !r.isTicinoRegion),
  ];

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <h2 className="type-h2 text-foreground">{mapHeading}</h2>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8">
            <LightboxImage
              src="/images/schwingen/mappa-svizzera.svg"
              alt={mapAlt}
              title={mapHeading}
              enlargeLabel={mapEnlargeLabel}
              closeLabel={locale === "it"
                ? "Chiudi"
                : "Schliessen"}
              aspectClass="aspect-[3/2]"
              priority
              unoptimized
            />
          </div>

          <div className="flex flex-col justify-between gap-6 border border-border bg-card p-6 lg:col-span-4">
            <div className="flex flex-col gap-4">
              <p className="type-label text-muted-foreground">
                {locale === "it"
                  ? "Legenda · 5 associazioni regionali"
                  : "Legende · 5 Teilverbände"}
              </p>
              <ul className="flex flex-col divide-y divide-border border-t border-b border-border">
                {orderedForLegend.map(region => (
                  <li
                    key={region.code}
                    className="flex items-start gap-3 py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-3.5 shrink-0"
                      style={{ backgroundColor: regionMapColor[region.code] }}
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-base font-medium text-foreground">
                        {region.code}
                        {" · "}
                        {region.name[locale]}
                      </span>
                      {region.isTicinoRegion && (
                        <span className="type-small text-primary">
                          {locale === "it"
                            ? "Include il Canton Ticino (ATLS)"
                            : "Inklusive Kanton Tessin (TKSV)"}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="type-small text-muted-foreground">
              {locale === "it"
                ? "Tutte le cinque associazioni regionali fanno capo all’Eidgenössischer Schwingerverband (ESV)."
                : "Alle fünf Teilverbände sind unter dem Dach des Eidgenössischen Schwingerverbands (ESV) vereint."}
            </p>
          </div>
        </div>
      </div>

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
                  {region.name[locale]}
                </h3>
              </div>
            </div>
            <p className="text-base leading-relaxed text-foreground">
              {region.cantons[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
