import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SectionSurface = "paper" | "sand" | "brand";

interface SectionShellProps {
  id?: string;
  surface?: SectionSurface;
  spacing?: "default" | "compact" | "hero";
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

const surfaceClasses: Record<SectionSurface, string> = {
  paper: "bg-background text-foreground",
  sand: "bg-secondary text-foreground",
  brand: "bg-primary text-primary-foreground",
};

const spacingClasses = {
  default: "py-16 sm:py-24 lg:py-28",
  compact: "py-12 sm:py-16 lg:py-20",
  hero: "pt-22 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24",
};

export function SectionShell({
  id,
  surface = "paper",
  spacing = "default",
  className,
  innerClassName,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(surfaceClasses[surface], spacingClasses[spacing], className)}
    >
      <div className={cn("wrap", innerClassName)}>{children}</div>
    </section>
  );
}
