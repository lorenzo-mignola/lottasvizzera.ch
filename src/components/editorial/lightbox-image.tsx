"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface LightboxImageProps {
  src: string;
  alt: string;
  title: string;
  enlargeLabel: string;
  aspectClass?: string;
  unoptimized?: boolean;
  className?: string;
}

export function LightboxImage({
  src,
  alt,
  title,
  enlargeLabel,
  aspectClass = "aspect-[16/10]",
  unoptimized = false,
  className,
}: LightboxImageProps) {
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "m-card-link group relative block w-full cursor-zoom-in overflow-hidden border border-border bg-card text-left focus-visible:outline-2 focus-visible:outline-primary",
          className,
        )}
        aria-label={enlargeLabel}
      >
        <div className={cn("relative w-full", aspectClass)}>
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized={unoptimized}
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="object-contain p-3 sm:p-4"
          />
        </div>
        <div className="flex items-center justify-between border-t border-border bg-card px-4 py-3 text-sm text-muted-foreground group-hover:text-primary">
          <span>{enlargeLabel}</span>
          <Maximize2 className="size-4 shrink-0" aria-hidden="true" />
        </div>
      </DialogTrigger>

      <DialogContent className="max-w-5xl p-4 sm:p-6">
        <DialogHeader className="pr-10">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="relative max-h-[75vh] w-full overflow-auto border border-border bg-background p-2">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1100}
            unoptimized={unoptimized}
            className="h-auto w-full object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
