import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import {
  getSchwingenPageContent,
  getTechniquesContent,
} from "@/content/pages/schwingen/get";
import { TechniqueSequence } from "../technique-sequence";
import { TechniquesGripBridgeSection } from "./techniques-grip-bridge-section";
import { TechniquesVideoArchive } from "./techniques-video-archive";

export function TechniquesChapter({ locale }: { locale: Locale }) {
  const content = getTechniquesContent(locale);
  const { techniquesHeading } = getSchwingenPageContent(locale);

  return (
    <>
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="type-h2 text-foreground">
              {content.overviewHeading}
            </h2>
            {content.overviewParagraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="divide-y divide-border border-t border-b border-border lg:col-span-5">
            {content.pillars.map(pillar => (
              <div key={pillar.label} className="flex flex-col gap-1 py-5">
                <dt className="type-label text-primary">{pillar.label}</dt>
                <dd className="font-serif text-xl text-foreground">
                  {pillar.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="flex flex-col gap-12">
          <SectionHeader title={techniquesHeading} />
          {content.sequences.map(sequence => (
            <TechniqueSequence
              key={sequence.id}
              sequence={sequence}
            />
          ))}
        </div>
      </SectionShell>

      <TechniquesGripBridgeSection
        gripChange={content.gripChange}
        bridge={content.bridge}
        safetyNote={content.safetyNote}
      />

      <TechniquesVideoArchive videoArchive={content.videoArchive} />
    </>
  );
}
