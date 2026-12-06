import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2" | "h3";
  inverted?: boolean;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  lead,
  as = "h2",
  inverted = false,
  className,
}: SectionHeaderProps) {
  const Heading = as;
  const headingClass
    = as === "h1"
      ? "type-hero"
      : as === "h2"
        ? "type-h2"
        : "type-h3";

  return (
    <div className={cn("max-w-3xl space-y-4", className)}>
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
          headingClass,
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
}
