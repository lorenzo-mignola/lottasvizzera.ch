import type { ReactNode } from "react";
import type { TrainingPageContent } from "@/content/pages/training/schema";
import { Mail, Phone } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";

interface TrainingTrialSectionProps {
  content: TrainingPageContent;
  clubEmail: string;
  form: ReactNode;
}

export function TrainingTrialSection({
  content,
  clubEmail,
  form,
}: TrainingTrialSectionProps) {
  return (
    <SectionShell id="prova" surface="sand">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <SectionHeader
            title={content.trialFormHeading}
            lead={content.trialFormLead}
          />

          <div className="flex flex-col gap-3 border-t border-border pt-6">
            <h3 className="type-h3 text-foreground">{content.trialDirectHeading}</h3>
            <p className="type-body max-w-[46ch] text-foreground">
              {content.trialDirectBody}
            </p>
            <div className="flex flex-col gap-1 pt-1">
              <a
                href={`mailto:${clubEmail}?subject=${encodeURIComponent(content.emailSubject)}`}
                className="m-link inline-flex min-h-11 w-fit items-center gap-2 text-base font-medium text-primary"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>{clubEmail}</span>
              </a>
              {content.technicalLeadPhone && (
                <a
                  href={`tel:${content.technicalLeadPhone.replace(/\s+/g, "")}`}
                  className="m-link inline-flex min-h-11 w-fit items-center gap-2 text-base font-medium text-primary tabular-nums"
                >
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  <span>{content.technicalLeadPhone}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {form}
        </div>
      </div>
    </SectionShell>
  );
}
