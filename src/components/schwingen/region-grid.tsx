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

export function RegionGrid({
  locale,
  mapHeading,
  mapAlt,
  mapEnlargeLabel,
  regions,
}: RegionGridProps) {
  const mapSrc
    = locale === "de"
      ? "/images/schwingen/mappa-de.svg"
      : "/images/schwingen/mappa-it.svg";

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h2 className="type-h2 text-foreground">{mapHeading}</h2>
        <LightboxImage
          src={mapSrc}
          alt={mapAlt}
          title={mapHeading}
          enlargeLabel={mapEnlargeLabel}
          closeLabel={locale === "it"
            ? "Chiudi"
            : "Schliessen"}
          aspectClass="aspect-[16/10]"
          className="max-w-4xl"
          unoptimized
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map(region => (
          <div
            key={region.code}
            className={cn(
              "flex flex-col gap-4 border bg-card p-6",
              region.isTicinoRegion
                ? "border-primary"
                : "border-border",
            )}
          >
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center bg-white p-2">
                <Image
                  src={region.logo}
                  alt={region.code}
                  width={48}
                  height={48}
                  className="max-h-11 w-auto object-contain"
                />
              </div>
              <div>
                <p className="type-label text-primary">{region.code}</p>
                <h3 className="font-serif text-xl text-foreground">
                  {region.name[locale]}
                </h3>
              </div>
            </div>
            <p className="text-base leading-relaxed text-foreground/90">
              {region.cantons[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
