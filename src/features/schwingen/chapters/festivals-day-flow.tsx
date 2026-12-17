import type { FestivalsContent } from "@/content/pages/schwingen/types";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Card } from "@/components/ui/card";

interface FestivalsDayFlowProps {
  dayFlow: FestivalsContent["dayFlow"];
}

export function FestivalsDayFlow({ dayFlow }: FestivalsDayFlowProps) {
  return (
    <SectionShell surface="paper">
      <div className="flex flex-col gap-12">
        <SectionHeader
          label={dayFlow.label}
          title={dayFlow.title}
          lead={dayFlow.intro}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {dayFlow.phases.map(phase => (
            <Card key={phase.title} className="gap-2 p-6">
              <h3 className="font-serif text-xl text-foreground">
                {phase.title}
              </h3>
              <p className="type-body text-foreground/90">{phase.body}</p>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <p className="border-l-2 border-primary pl-4 type-body text-foreground/90">
            {dayFlow.finalNote}
          </p>
          <div className="border border-border bg-secondary p-5">
            <p className="font-serif text-xl text-foreground">
              {dayFlow.categoriesTitle}
            </p>
            <p className="mt-1 type-body text-foreground/90">
              {dayFlow.categoriesBody}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
