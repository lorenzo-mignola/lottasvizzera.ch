import Image from "next/image";

export interface TimelineRow {
  id: string;
  year: string;
  title: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  isLogo?: boolean;
}

interface TimelineListProps {
  items: TimelineRow[];
}

export function TimelineList({ items }: TimelineListProps) {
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
                ? "space-y-3 lg:col-span-6"
                : "space-y-3 lg:col-span-10"
            }
          >
            <h3 className="type-h3 text-foreground">{item.title}</h3>
            {item.paragraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-2xl text-foreground/90">
                {paragraph}
              </p>
            ))}
          </div>

          {item.image && (
            <div className="lg:col-span-4">
              {item.isLogo
                ? (
                    <div className="flex aspect-[3/2] w-full items-center justify-center border border-border bg-card p-8">
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        width={160}
                        height={160}
                        className="max-h-36 w-auto object-contain"
                      />
                    </div>
                  )
                : (
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-secondary">
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fill
                        sizes="(min-width: 1024px) 30vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
