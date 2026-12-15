import type { ReactNode } from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";

interface PrimaryCta {
  label: string;
  href: string;
  external?: boolean;
}

interface BrandCtaBandProps {
  label?: string;
  title: string;
  lead?: string;
  primaryCta?: PrimaryCta;
  actions?: ReactNode;
  side?: ReactNode;
  spacing?: "default" | "compact";
  className?: string;
}

function renderPrimaryCta(cta: PrimaryCta) {
  const linkElement = cta.external
    ? <a href={cta.href} target="_blank" rel="noopener noreferrer" />
    : <Link href={cta.href} />;

  return (
    <Button
      nativeButton={false}
      className="bg-card text-foreground hover:bg-secondary"
      render={linkElement}
    >
      {cta.label}
    </Button>
  );
}

export function BrandCtaBand({
  label,
  title,
  lead,
  primaryCta,
  actions,
  side,
  spacing = "default",
  className,
}: BrandCtaBandProps) {
  const resolvedActions = actions ?? (primaryCta
    ? renderPrimaryCta(primaryCta)
    : null);

  return (
    <SectionShell surface="brand" spacing={spacing} className={className}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <SectionHeader label={label} title={title} lead={lead} inverted />
          {resolvedActions && (
            <div className="flex flex-wrap gap-3">{resolvedActions}</div>
          )}
        </div>
        {side && <div className="lg:col-span-5">{side}</div>}
      </div>
    </SectionShell>
  );
}
