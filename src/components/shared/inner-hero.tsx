import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InnerHeroProps {
  breadcrumb?: ReactNode;
  label?: string;
  title: string;
  subtitle?: string;
  lead?: string;
  actions?: ReactNode;
  surface?: "paper" | "sand";
  className?: string;
}

export function InnerHero({
  breadcrumb,
  label,
  title,
  subtitle,
  lead,
  actions,
  surface = "paper",
  className,
}: InnerHeroProps) {
  return (
    <section
      data-enter
      className={cn(
        "border-b border-border pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-18",
        surface === "sand"
          ? "bg-secondary"
          : "bg-background",
        className,
      )}
    >
      <div className="wrap">
        <div className="flex max-w-3xl flex-col gap-4">
          {breadcrumb}
          {label && (
            <p data-enter-item="1" className="type-label text-primary tabular-nums">
              {label}
            </p>
          )}
          <h1 data-enter-item="1" className="type-hero text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p data-enter-item="2" className="font-serif text-xl text-foreground/85 italic sm:text-2xl">
              {subtitle}
            </p>
          )}
          {lead && (
            <p data-enter-item="2" className="type-lead max-w-[62ch] text-foreground/90">
              {lead}
            </p>
          )}
          {actions && (
            <div data-enter-item="3" className="flex flex-wrap gap-3 pt-2">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
