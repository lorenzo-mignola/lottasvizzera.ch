import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { getGlossaryContent } from "@/content/pages/schwingen/get";
import { routePath } from "@/lib/routes/helpers";

export function SchwingenGlossaryCallout({ locale }: { locale: Locale }) {
  const content = getGlossaryContent(locale);

  return (
    <SectionShell surface="paper" spacing="compact">
      <div className="grid gap-6 border-t border-b border-border py-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="flex flex-col gap-3 lg:col-span-8">
          <h2 className="type-h3 text-foreground">{content.title}</h2>
          <p className="type-body max-w-[62ch] text-foreground">
            {content.intro}
          </p>
          <p className="type-small text-muted-foreground">
            {content.calloutPreview.join(" · ")}
          </p>
        </div>

        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={routePath(locale, "schwingenGlossary")} />}
          >
            <span>{content.calloutAction}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
