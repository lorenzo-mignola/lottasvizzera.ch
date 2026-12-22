import Image from "next/image";

export interface TimelineRow {
  id: string;
  year: string;
  title: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
}

interface TimelineListProps {
  items: TimelineRow[];
  headingAs?: "h2" | "h3";
}

export function TimelineList({ items, headingAs = "h2" }: TimelineListProps) {
  const Heading = headingAs;
  return (
    <ol className="divide-y divide-border border-t border-b border-border">
      {items.map(item => (
        <li
          key={item.id}
          className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-2">
            <p className="font-serif text-2xl text-primary tabular-nums sm:text-3xl">
              {item.year}
            </p>
          </div>

          <div
            className={
              item.image
                ? "flex flex-col gap-3 lg:col-span-6"
                : "flex flex-col gap-3 lg:col-span-10"
            }
          >
            <Heading className="type-h3 text-foreground">{item.title}</Heading>
            {item.paragraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                {paragraph}
              </p>
            ))}
          </div>

          {item.image && (
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-secondary">
                <Image
                  src={item.image}
                  alt={item.imageAlt || item.title}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
