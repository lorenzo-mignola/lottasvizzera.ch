import type { TrainingPageContent } from "@/content/pages/training/schema";
import { Mail } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderFaqAnswer(answer: string, email: string, phone: string) {
  if (!answer.includes(email) && (!phone || !answer.includes(phone))) {
    return answer;
  }

  const tokens = [email, phone].filter(Boolean).map(escapeRegExp);
  const pattern = new RegExp(`(${tokens.join("|")})`, "g");

  return answer.split(pattern).map((part) => {
    if (part === email) {
      return (
        <a
          key={part}
          href={`mailto:${email}`}
          className="text-primary underline underline-offset-4 hover:text-primary-hover"
        >
          {part}
        </a>
      );
    }
    if (phone && part === phone) {
      return (
        <a
          key={part}
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="text-primary underline underline-offset-4 tabular-nums hover:text-primary-hover"
        >
          {part}
        </a>
      );
    }
    return <span key={part}>{part}</span>;
  });
}

interface TrainingFaqSectionProps {
  content: TrainingPageContent;
  trialMailto: string;
  email: string;
}

export function TrainingFaqSection({
  content,
  trialMailto,
  email,
}: TrainingFaqSectionProps) {
  return (
    <SectionShell surface="paper">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <SectionHeader
            label={content.faqLabel}
            title={content.faqHeading}
            lead={content.faqLead}
          />
          <div>
            <Button nativeButton={false} render={<a href={trialMailto} />}>
              <Mail data-icon="inline-start" />
              <span>{content.emailCta}</span>
            </Button>
          </div>
        </div>

        <dl className="divide-y divide-border border-t border-b border-border lg:col-span-8">
          {content.faqs.map(faq => (
            <div key={faq.question} className="flex flex-col gap-2 py-6">
              <dt className="font-serif text-xl text-foreground sm:text-2xl">
                {faq.question}
              </dt>
              <dd className="type-body max-w-[62ch] text-foreground">
                {renderFaqAnswer(faq.answer, email, content.technicalLeadPhone)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </SectionShell>
  );
}
