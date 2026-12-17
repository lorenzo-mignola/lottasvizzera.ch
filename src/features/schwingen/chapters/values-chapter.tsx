import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { getValuesContent } from "@/content/pages/schwingen/get";
import { ValuesClosingSections } from "./values-closing-sections";

export function ValuesChapter({ locale }: { locale: Locale }) {
  const content = getValuesContent(locale);

  return (
    <>
      <SectionShell surface="paper">
        <div className="flex flex-col gap-12">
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
              <div key={item.title} className="flex flex-col gap-2">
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
          <div className="flex flex-col gap-4 lg:col-span-5">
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
              ratio="4/3"
            />
          </div>
        </div>
      </SectionShell>

      <ValuesClosingSections
        gabentempel={content.gabentempel}
        neutrality={content.neutrality}
        crown={content.crown}
      />
    </>
  );
}
