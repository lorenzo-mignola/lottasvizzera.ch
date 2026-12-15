"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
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
  closeLabel?: string;
  aspectClass?: string;
  unoptimized?: boolean;
  priority?: boolean;
  className?: string;
}

export function LightboxImage({
  src,
  alt,
  title,
  enlargeLabel,
  closeLabel = "Chiudi",
  aspectClass = "aspect-[16/10]",
  unoptimized = false,
  priority = false,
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
            priority={priority}
            unoptimized={unoptimized}
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="object-contain p-3 sm:p-4"
          />
        </div>
        <div className="flex items-center justify-between border-t border-border bg-card px-4 py-3 text-[0.9375rem] text-foreground/85 group-hover:text-primary">
          <span>{enlargeLabel}</span>
          <Maximize2 className="size-4 shrink-0" aria-hidden="true" />
        </div>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="inset-0 top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 border-0 bg-background p-0 sm:max-w-none"
      >
        <DialogHeader className="flex shrink-0 flex-row items-center justify-between gap-4 border-b border-border bg-card px-4 py-3 sm:px-6">
          <DialogTitle className="truncate">{title}</DialogTitle>
          <DialogClose
            render={(
              <Button
                variant="outline"
                size="icon"
                aria-label={closeLabel}
              />
            )}
          >
            <X />
          </DialogClose>
        </DialogHeader>
        <div className="flex min-h-0 flex-1 items-center justify-center p-3 sm:p-6 lg:p-8">
          <div className="relative h-full w-full">
            <Image
              src={src}
              alt={alt}
              fill
              unoptimized={unoptimized}
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
