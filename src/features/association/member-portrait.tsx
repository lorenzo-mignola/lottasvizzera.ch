import Image from "next/image";
import { cn } from "@/lib/utils";

interface MemberPortraitProps {
  photo?: string;
  name: string;
  initials: string;
  sizes: string;
  className: string;
  initialsClassName: string;
}

export function MemberPortrait({
  photo,
  name,
  initials,
  sizes,
  className,
  initialsClassName,
}: MemberPortraitProps) {
  return (
    <div
      className={cn(
        "m-zoom relative flex aspect-[3/4] shrink-0 items-center justify-center overflow-hidden border-border bg-secondary",
        className,
      )}
    >
      {photo
        ? (
            <Image
              src={photo}
              alt={name}
              fill
              sizes={sizes}
              className="object-cover object-top"
            />
          )
        : (
            <span
              aria-hidden="true"
              className={cn(
                "font-serif font-normal tracking-tight text-muted-foreground",
                initialsClassName,
              )}
            >
              {initials}
            </span>
          )}
    </div>
  );
}
