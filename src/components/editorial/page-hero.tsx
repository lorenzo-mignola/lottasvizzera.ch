import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HomeHeroProps {
  label: string;
  title: string;
  lead: string;
  facts: Array<{ label: string; value: string }>;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: { src: string; alt: string };
}

export function HomeHero({
  label,
  title,
  lead,
  facts,
  primaryCta,
  secondaryCta,
  image,
}: HomeHeroProps) {
  return (
    <section
      data-enter
      className="flex min-h-[100svh] flex-col justify-center bg-background pt-20 pb-10 lg:pt-24 lg:pb-12"
    >
      <div className="wrap flex flex-col gap-10 lg:gap-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-5">
            <p data-enter-item="1" className="type-label text-muted-foreground">
              {label}
            </p>
            <h1 data-enter-item="1" className="type-hero text-foreground">
              {title}
            </h1>
            <p data-enter-item="2" className="type-lead max-w-xl text-muted-foreground">
              {lead}
            </p>
            <div data-enter-item="3" className="flex flex-wrap gap-3 pt-1">
              <Button
                nativeButton={false}
                render={<Link href={primaryCta.href} />}
              >
                {primaryCta.label}
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={secondaryCta.href} />}
              >
                {secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-secondary lg:aspect-auto lg:h-[min(64svh,600px)]">
              <Image
                data-enter-media
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <dl
          data-enter-item="3"
          className="grid gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-8"
        >
          {facts.map(fact => (
            <div key={fact.label} className="space-y-1">
              <dt className="type-label text-muted-foreground">{fact.label}</dt>
              <dd className="text-base font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

interface InnerHeroProps {
  label?: string;
  title: string;
  lead?: string;
  actions?: ReactNode;
  surface?: "paper" | "sand";
  className?: string;
}

export function InnerHero({
  label,
  title,
  lead,
  actions,
  surface = "paper",
  className,
}: InnerHeroProps) {
  return (
    <section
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
            <p className="type-label text-muted-foreground">{label}</p>
          )}
          <h1 className="type-hero text-foreground">{title}</h1>
          {lead && (
            <p className="type-lead max-w-2xl text-muted-foreground">{lead}</p>
          )}
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
