import type { HomePageContent } from "@/content/pages/home/schema";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FactList } from "@/components/shared/fact-list";
import { PhotoFrame } from "@/components/shared/photo-composition";
import { Button } from "@/components/ui/button";

interface HomeTrainingSectionProps {
  training: HomePageContent["training"];
  trainingHref: string;
  trialMailto: string;
}

export function HomeTrainingSection({
  training,
  trainingHref,
  trialMailto,
}: HomeTrainingSectionProps) {
  return (
    <SectionShell surface="paper">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-7 lg:order-2 lg:col-span-5">
          <SectionHeader
            label={training.label}
            title={training.title}
            lead={training.lead}
          />

          <FactList items={training.facts} />

          <div className="flex flex-wrap gap-3">
            <Button nativeButton={false} render={<Link href={trainingHref} />}>
              <span>{training.cta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={trialMailto} />}
            >
              <Mail data-icon="inline-start" />
              <span>{training.emailCta}</span>
            </Button>
          </div>
        </div>

        <div className="lg:order-1 lg:col-span-7">
          <PhotoFrame
            src={training.image.src}
            alt={training.image.alt}
            ratio="3/2"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
      </div>
    </SectionShell>
  );
}
