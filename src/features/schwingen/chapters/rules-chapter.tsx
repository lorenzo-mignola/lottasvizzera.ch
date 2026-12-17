import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Card } from "@/components/ui/card";
import { getRulesContent } from "@/content/pages/schwingen/get";
import { RulesBackContactSection } from "./rules-back-contact-section";
import { RulesBoutScoringSection } from "./rules-bout-scoring-section";

export function RulesChapter({ locale }: { locale: Locale }) {
  const content = getRulesContent(locale);

  return (
    <>
      <SectionShell surface="paper">
        <div className="grid gap-8 md:grid-cols-2">
          {content.basics.map((item, idx) => (
            <Card key={item.image} className="overflow-hidden p-0">
              <PhotoFrame
                src={item.image}
                alt={item.imageAlt}
                ratio="3/2"
                priority={idx < 2}
                sizes="(min-width: 768px) 48vw, 100vw"
              />
              <div className="flex flex-col gap-2 p-6">
                <p className="type-label text-primary">{item.label}</p>
                <h2 className="type-h3 text-foreground">{item.title}</h2>
                <p className="type-body text-foreground/90">{item.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="flex flex-col gap-12">
          <SectionHeader
            label={content.startingGrip.label}
            title={content.startingGrip.title}
          />
          <ol className="grid gap-8 md:grid-cols-3">
            {content.startingGrip.steps.map(step => (
              <li key={step.step} className="flex flex-col gap-4">
                <PhotoFrame
                  src={step.image}
                  alt={step.imageAlt}
                  ratio="4/3"
                  sizes="(min-width: 768px) 32vw, 100vw"
                />
                <div className="flex flex-col gap-2">
                  <p className="type-label text-primary tabular-nums">
                    {step.step}
                    {" · "}
                    {step.title}
                  </p>
                  <p className="type-body text-foreground/90">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SectionShell>

      <RulesBoutScoringSection
        bout={content.bout}
        scoring={content.scoring}
      />

      <RulesBackContactSection backContact={content.backContact} />
    </>
  );
}
