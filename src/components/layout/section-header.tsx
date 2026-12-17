import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2" | "h3";
  inverted?: boolean;
  action?: ReactNode;
  className?: string;
}

const headingClasses = {
  h1: "type-hero",
  h2: "type-h2",
  h3: "type-h3",
} as const;

export function SectionHeader({
  label,
  title,
  lead,
  as = "h2",
  inverted = false,
  action,
  className,
}: SectionHeaderProps) {
  const Heading = as;
  const content = (
    <div className={cn("max-w-3xl flex flex-col gap-4", !action && className)}>
      {label && (
        <p
          className={cn(
            "type-label",
            inverted ? "text-primary-foreground/80" : "text-muted-foreground",
          )}
        >
          {label}
        </p>
      )}
      <Heading
        className={cn(
          headingClasses[as],
          inverted ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {title}
      </Heading>
      {lead && (
        <p
          className={cn(
            "type-lead max-w-[62ch]",
            inverted ? "text-primary-foreground/90" : "text-foreground/90",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );

  if (!action) {
    return content;
  }

  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">{content}</div>
      <div className="lg:col-span-5 lg:flex lg:justify-end">{action}</div>
    </div>
  );
}
