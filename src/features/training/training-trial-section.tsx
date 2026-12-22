import type { ReactNode } from "react";
import type { TrainingPageContent } from "@/content/pages/training/schema";
import { Mail, Phone } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";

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
  const telHref = content.technicalLeadPhone
    ? `tel:${content.technicalLeadPhone.replace(/\s+/g, "")}`
    : null;
  const mailHref = `mailto:${clubEmail}?subject=${encodeURIComponent(content.emailSubject)}`;

  return (
    <SectionShell id="prova" surface="sand">
      <div className="flex flex-col gap-10">
        <SectionHeader
          title={content.trialFormHeading}
          lead={content.trialFormLead}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-8 border border-border bg-card p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-col gap-8">
              {telHref && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <p className="type-label text-primary">{content.trialPhoneEyebrow}</p>
                    <h3 className="type-h3 text-foreground">{content.trialPhoneHeading}</h3>
                  </div>
                  <p className="type-body max-w-[46ch] text-foreground">
                    {content.trialPhoneBody}
                  </p>
                  <div className="pt-1">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-primary text-primary tabular-nums hover:border-primary hover:bg-primary hover:text-primary-foreground sm:w-fit"
                      nativeButton={false}
                      render={<a href={telHref} />}
                    >
                      <Phone data-icon="inline-start" aria-hidden="true" />
                      <span>{content.technicalLeadPhone}</span>
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-4 border-t border-border pt-8">
                <div className="flex flex-col gap-1.5">
                  <p className="type-label text-primary">{content.trialEmailEyebrow}</p>
                  <h3 className="type-h3 text-foreground">{content.trialEmailHeading}</h3>
                </div>
                <p className="type-body max-w-[46ch] text-foreground">
                  {content.trialEmailBody}
                </p>
                <div className="pt-1">
                  <Button
                    variant="outline"
                    className="w-full justify-start sm:w-fit"
                    nativeButton={false}
                    render={<a href={mailHref} />}
                  >
                    <Mail data-icon="inline-start" aria-hidden="true" />
                    <span>{clubEmail}</span>
                  </Button>
                </div>
              </div>
            </div>

            <p className="border-t border-border pt-5 type-small text-muted-foreground tabular-nums">
              {content.trialScheduleFoot}
            </p>
          </div>

          <div className="lg:col-span-6">
            {form}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
