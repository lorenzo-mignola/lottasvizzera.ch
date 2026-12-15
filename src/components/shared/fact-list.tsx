import { cn } from "@/lib/utils";

export interface FactItem {
  label: string;
  value: string;
}

interface FactListProps {
  items: FactItem[];
  bordered?: boolean;
  density?: "default" | "compact";
  className?: string;
}

export function FactList({
  items,
  bordered = true,
  density = "default",
  className,
}: FactListProps) {
  const rowPadding = density === "compact"
    ? "py-3"
    : "py-4";

  return (
    <dl
      className={cn(
        "divide-y divide-border",
        bordered && "border-t border-b border-border",
        className,
      )}
    >
      {items.map(item => (
        <div
          key={item.label}
          className={cn(
            "flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4",
            rowPadding,
          )}
        >
          <dt className="text-[0.9375rem] font-medium text-muted-foreground">
            {item.label}
          </dt>
          <dd className="type-body font-medium text-foreground sm:text-right">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
