import Image from "next/image";
import { cn } from "@/lib/utils";

interface PhotoFrameProps {
  src: string;
  alt: string;
  ratio?: "3/2" | "4/3" | "16/9" | "1/1" | "4/5";
  sizes?: string;
  priority?: boolean;
  zoomable?: boolean;
  objectPosition?: string;
  className?: string;
}

const ratioClasses = {
  "3/2": "aspect-[3/2]",
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
};

export function PhotoFrame({
  src,
  alt,
  ratio = "3/2",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  zoomable = false,
  objectPosition = "object-center",
  className,
}: PhotoFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-secondary",
        ratioClasses[ratio],
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover",
          objectPosition,
          zoomable && "m-zoom",
        )}
      />
    </div>
  );
}
