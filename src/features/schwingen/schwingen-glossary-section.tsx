import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { getGlossaryContent } from "@/content/pages/schwingen/get";

export function SchwingenGlossarySection({ locale }: { locale: Locale }) {
  const content = getGlossaryContent(locale);

  return (
    <SectionShell id="glossario" surface="paper">
      <div className="flex flex-col gap-12">
        <SectionHeader title={content.title} lead={content.intro} />

        <div className="flex flex-col gap-12">
          {content.groups.map(group => (
            <div key={group.heading} className="flex flex-col gap-4">
              <h3 className="type-h3 text-foreground">{group.heading}</h3>
              <dl className="divide-y divide-border border-t border-b border-border">
                {group.items.map(item => (
                  <div
                    key={item.term}
                    className="grid gap-2 py-5 lg:grid-cols-12 lg:gap-8"
                  >
                    <dt className="flex flex-col gap-1 lg:col-span-4">
                      <span className="font-serif text-xl text-foreground">
                        {item.term}
                      </span>
                      {item.translation && (
                        <span className="type-label text-primary">
                          {item.translation}
                        </span>
                      )}
                    </dt>
                    <dd className="type-body max-w-[62ch] text-foreground lg:col-span-8">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
