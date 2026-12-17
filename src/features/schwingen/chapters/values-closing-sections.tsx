import type { ValuesContent } from "@/content/pages/schwingen/types";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Card } from "@/components/ui/card";

interface ValuesClosingSectionsProps {
  gabentempel: ValuesContent["gabentempel"];
  neutrality: ValuesContent["neutrality"];
  crown: ValuesContent["crown"];
}

export function ValuesClosingSections({
  gabentempel,
  neutrality,
  crown,
}: ValuesClosingSectionsProps) {
  return (
    <>
      <SectionShell surface="paper">
        <div className="flex flex-col gap-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <h2 className="type-h2 text-foreground">
                {gabentempel.title}
              </h2>
              <p className="type-body text-foreground/90">
                {gabentempel.body}
              </p>
            </div>
            <div className="border-l-2 border-primary pl-5 lg:col-span-5">
              <h3 className="font-serif text-xl text-foreground">
                {gabentempel.gratitudeTitle}
              </h3>
              <p className="mt-2 type-body text-foreground/90">
                {gabentempel.gratitudeBody}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {gabentempel.images.map(image => (
              <PhotoFrame
                key={image.src}
                src={image.src}
                alt={image.alt}
                ratio="3/2"
              />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="grid gap-10 md:grid-cols-2">
          <Card className="overflow-hidden p-0">
            <PhotoFrame
              src={neutrality.image}
              alt={neutrality.imageAlt}
              ratio="3/2"
            />
            <div className="flex flex-col gap-3 p-6">
              <h2 className="type-h3 text-foreground">
                {neutrality.title}
              </h2>
              <p className="type-body text-foreground/90">
                {neutrality.body}
              </p>
            </div>
          </Card>

          <Card className="overflow-hidden p-0">
            <PhotoFrame
              src={crown.image}
              alt={crown.imageAlt}
              ratio="3/2"
            />
            <div className="flex flex-col gap-3 p-6">
              <h2 className="type-h3 text-foreground">{crown.title}</h2>
              <p className="type-body text-foreground/90">
                {crown.body}
              </p>
            </div>
          </Card>
        </div>
      </SectionShell>
    </>
  );
}
