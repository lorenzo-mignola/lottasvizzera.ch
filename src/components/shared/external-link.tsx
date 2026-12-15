import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  iconClassName?: string;
}

export function ExternalLink({
  href,
  children,
  className,
  iconClassName,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      {children}
      <ArrowUpRight
        className={cn("size-4 shrink-0", iconClassName)}
        aria-hidden="true"
      />
    </a>
  );
}
