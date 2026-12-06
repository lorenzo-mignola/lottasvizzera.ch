import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HomeHeroProps {
  label: string;
  motto?: string;
  title: string;
  lead: string;
  fact: { text: string; href?: string };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: { src: string; alt: string };
}

export function HomeHero({
  label,
  motto,
  title,
  lead,
  fact,
  primaryCta,
  secondaryCta,
  image,
}: HomeHeroProps) {
  return (
    <section
      data-enter
      className="flex flex-col justify-center bg-background pt-24 pb-12 lg:min-h-[100svh] lg:pt-28 lg:pb-14"
    >
      <div className="wrap">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
            <div data-enter-item="1" className="flex flex-col gap-1">
              <p className="type-label text-primary">{label}</p>
              {motto && (
                <p className="font-serif text-lg text-muted-foreground italic">
                  {motto}
                </p>
              )}
            </div>
            <h1 data-enter-item="1" className="type-hero text-foreground">
              {title}
            </h1>
            <p data-enter-item="2" className="type-lead max-w-[62ch] text-foreground/90">
              {lead}
            </p>
            <div data-enter-item="3" className="flex flex-wrap gap-3 pt-1">
              <Button
                nativeButton={false}
                render={<Link href={primaryCta.href} />}
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={secondaryCta.href} />}
              >
                {secondaryCta.label}
              </Button>
            </div>
            <p
              data-enter-item="3"
              className="border-t border-border pt-4 type-small text-foreground"
            >
              {fact.href
                ? (
                    <Link
                      href={fact.href}
                      className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                    >
                      {fact.text}
                    </Link>
                  )
                : fact.text}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-secondary">
              <Image
                data-enter-media
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface InnerHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  lead?: string;
  actions?: ReactNode;
  surface?: "paper" | "sand";
  className?: string;
}

export function InnerHero({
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
        <div className="max-w-3xl space-y-4">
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
