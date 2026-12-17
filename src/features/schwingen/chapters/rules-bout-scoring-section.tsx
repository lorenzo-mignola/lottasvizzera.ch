import type { RulesContent } from "@/content/pages/schwingen/types";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { ScoreTable } from "../score-table";

interface RulesBoutScoringSectionProps {
  bout: RulesContent["bout"];
  scoring: RulesContent["scoring"];
}

export function RulesBoutScoringSection({
  bout,
  scoring,
}: RulesBoutScoringSectionProps) {
  return (
    <SectionShell surface="paper">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <SectionHeader
            label={bout.label}
            title={bout.title}
            lead={bout.intro}
          />
          <ul className="flex flex-col gap-3 type-body text-foreground/90">
            {bout.stopReasons.map(reason => (
              <li key={reason} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-primary" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <p className="border-l-2 border-primary pl-4 type-body text-foreground">
            {bout.closingNote}
          </p>
        </div>

        <div className="min-w-0 flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <p className="type-label text-muted-foreground">
              {scoring.label}
            </p>
            <h2 className="type-h2 text-foreground">
              {scoring.title}
            </h2>
            <p className="type-body max-w-[62ch] text-foreground/90">
              {scoring.legend}
            </p>
          </div>
          <ScoreTable rows={scoring.rows} columns={scoring.columns} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 border border-border bg-secondary p-5">
              <p className="font-serif text-xl text-foreground">
                {scoring.notenblattTitle}
              </p>
              <p className="type-body text-foreground/90">
                {scoring.notenblattBody}
              </p>
            </div>
            <div className="flex flex-col gap-2 border border-border bg-secondary p-5">
              <p className="font-serif text-xl text-foreground">
                {scoring.penaltyTitle}
              </p>
              <p className="type-body text-foreground/90">
                {scoring.penaltyBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
