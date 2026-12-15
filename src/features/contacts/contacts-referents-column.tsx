import type { ContactReferent } from "@/content/pages/contacts/schema";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ContactsReferentsColumnProps {
  directEmailLabel: string;
  clubEmail: string;
  referentsHeading: string;
  referents: ContactReferent[];
  allCommitteeCta: string;
  associationHref: string;
}

export function ContactsReferentsColumn({
  directEmailLabel,
  clubEmail,
  referentsHeading,
  referents,
  allCommitteeCta,
  associationHref,
}: ContactsReferentsColumnProps) {
  return (
    <div className="space-y-8 lg:col-span-6">
      <Card className="space-y-2 p-6 sm:p-8">
        <p className="type-label text-muted-foreground">{directEmailLabel}</p>
        <a
          href={`mailto:${clubEmail}`}
          className="inline-block font-serif text-2xl text-primary underline underline-offset-4 hover:text-primary/80 sm:text-3xl"
        >
          {clubEmail}
        </a>
      </Card>

      <div className="space-y-4">
        <h2 className="type-h2 text-foreground">{referentsHeading}</h2>

        <dl className="divide-y divide-border border-t border-b border-border">
          {referents.map(ref => (
            <div key={ref.topic} className="flex flex-col gap-1.5 py-4">
              <dt className="type-label text-muted-foreground">{ref.topic}</dt>
              <dd className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-serif text-xl text-foreground">
                    {ref.person}
                  </span>
                  <span className="type-small text-muted-foreground">
                    {ref.role}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:justify-end">
                  <a
                    href={ref.emailHref}
                    className="text-base font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                  >
                    {ref.email}
                  </a>
                  {ref.phone && (
                    <a
                      href={`tel:${ref.phone.replace(/\s+/g, "")}`}
                      className="text-base text-foreground underline decoration-foreground/30 underline-offset-4 tabular-nums hover:text-primary hover:decoration-primary"
                    >
                      {ref.phone}
                    </a>
                  )}
                </div>
              </dd>
            </div>
          ))}
        </dl>

        <div>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={associationHref} />}
          >
            <span>{allCommitteeCta}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </div>
  );
}
