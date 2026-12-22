import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrainingHeroActionsProps {
  primaryLabel: string;
  callLabel: string;
  phone: string;
}

export function TrainingHeroActions({
  primaryLabel,
  callLabel,
  phone,
}: TrainingHeroActionsProps) {
  const telHref = phone
    ? `tel:${phone.replace(/\s+/g, "")}`
    : null;

  return (
    <>
      <Button nativeButton={false} render={<a href="#prova" />}>
        <span>{primaryLabel}</span>
        <ArrowRight className="m-arrow" data-icon="inline-end" />
      </Button>
      {telHref && (
        <Button variant="outline" nativeButton={false} render={<a href={telHref} />}>
          <Phone data-icon="inline-start" aria-hidden="true" />
          <span>{callLabel}</span>
        </Button>
      )}
    </>
  );
}
