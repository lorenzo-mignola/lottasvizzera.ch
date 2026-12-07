import type { Locale } from "@/types/locale";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Card } from "@/components/ui/card";
import { valuesContent } from "@/content/pages/schwingen/values";
import { localize } from "@/types/locale";

export function ValuesChapter({ locale }: { locale: Locale }) {
  const content = localize(valuesContent, locale);

  return (
    <>
      <SectionShell surface="paper">
        <div className="space-y-12">
          <SectionHeader
            label={content.coreGesture.label}
            title={content.coreGesture.title}
            lead={content.coreGesture.body}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {content.coreGesture.images.map(image => (
              <PhotoFrame
                key={image.src}
                src={image.src}
                alt={image.alt}
                ratio="3/2"
              />
            ))}
          </div>

          <dl className="grid gap-6 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {content.fiveValues.map(item => (
              <div key={item.title} className="space-y-2">
                <dt className="font-serif text-xl text-primary">{item.title}</dt>
                <dd className="text-base leading-relaxed text-foreground/90">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="type-h2 text-foreground">
              {content.community.title}
            </h2>
            <p className="type-body text-foreground/90">
              {content.community.body}
            </p>
          </div>
          <div className="lg:col-span-7">
            <PhotoFrame
              src={content.community.image}
              alt={content.community.imageAlt}
              ratio="3/2"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="type-h2 text-foreground">
                {content.gabentempel.title}
              </h2>
              <p className="type-body text-foreground/90">
                {content.gabentempel.body}
              </p>
            </div>
            <div className="border-l-2 border-primary pl-5 lg:col-span-5">
              <h3 className="font-serif text-xl text-foreground">
                {content.gabentempel.gratitudeTitle}
              </h3>
              <p className="mt-2 type-body text-foreground/90">
                {content.gabentempel.gratitudeBody}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {content.gabentempel.images.map(image => (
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
              src={content.neutrality.image}
              alt={content.neutrality.imageAlt}
              ratio="3/2"
            />
            <div className="space-y-3 p-6">
              <h2 className="type-h3 text-foreground">
                {content.neutrality.title}
              </h2>
              <p className="type-body text-foreground/90">
                {content.neutrality.body}
              </p>
            </div>
          </Card>

          <Card className="overflow-hidden p-0">
            <PhotoFrame
              src={content.crown.image}
              alt={content.crown.imageAlt}
              ratio="3/2"
            />
            <div className="space-y-3 p-6">
              <h2 className="type-h3 text-foreground">{content.crown.title}</h2>
              <p className="type-body text-foreground/90">
                {content.crown.body}
              </p>
            </div>
          </Card>
        </div>
      </SectionShell>
    </>
  );
}
