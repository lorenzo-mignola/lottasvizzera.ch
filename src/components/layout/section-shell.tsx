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
  default: "py-14 sm:py-18 lg:py-20",
  compact: "py-10 sm:py-14 lg:py-16",
  hero: "pt-22 pb-12 sm:pt-26 sm:pb-16 lg:pt-28 lg:pb-18",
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
      data-surface={surface}
      className={cn(surfaceClasses[surface], spacingClasses[spacing], className)}
    >
      <div className={cn("wrap", innerClassName)}>{children}</div>
    </section>
  );
}
