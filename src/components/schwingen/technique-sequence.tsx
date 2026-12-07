import type { TechniqueSequence as TechniqueSequenceData } from "@/content/pages/schwingen/types";
import type { Locale } from "@/types/locale";
import Image from "next/image";

interface TechniqueSequenceProps {
  sequence: TechniqueSequenceData;
  locale: Locale;
}

export function TechniqueSequence({
  sequence,
  locale,
}: TechniqueSequenceProps) {
  const colsClass
    = sequence.steps.length === 3
      ? "sm:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <article className="space-y-6 border-t border-border pt-10 first:border-t-0 first:pt-0">
      <div className="max-w-2xl space-y-2">
        <h3 className="type-h3 text-foreground">{sequence.title[locale]}</h3>
        <p className="type-body max-w-[62ch] text-foreground/90">{sequence.lead[locale]}</p>
      </div>

      <ol className={`grid gap-6 ${colsClass}`}>
        {sequence.steps.map(item => (
          <li key={item.step} className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-secondary">
              <Image
                src={item.image}
                alt={item.imageAlt[locale]}
                fill
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="shrink-0 font-serif text-xl text-primary tabular-nums">
                {item.step}
                .
              </span>
              <p className="text-base leading-relaxed text-foreground/90">
                {item.text[locale]}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
