"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useExternalConsent } from "./consent-context";

interface ConsentResetControlProps {
  title: string;
  activeText: string;
  inactiveText: string;
  revokeLabel: string;
  enableLabel: string;
}

export function ConsentResetControl({
  title,
  activeText,
  inactiveText,
  revokeLabel,
  enableLabel,
}: ConsentResetControlProps) {
  const { hasConsent, grantConsent, revokeConsent } = useExternalConsent();

  return (
    <Card className="p-6 sm:p-8">
      <div className="space-y-4">
        <h2 className="type-h3 text-foreground">{title}</h2>
        <p className="type-body text-muted-foreground">
          {hasConsent ? activeText : inactiveText}
        </p>
        <div>
          {hasConsent
            ? (
                <Button type="button" variant="outline" onClick={revokeConsent}>
                  {revokeLabel}
                </Button>
              )
            : (
                <Button type="button" onClick={grantConsent}>
                  {enableLabel}
                </Button>
              )}
        </div>
      </div>
    </Card>
  );
}
