import type { RulesContent } from "@/content/pages/schwingen/types";
import Image from "next/image";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Card } from "@/components/ui/card";

interface RulesBackContactSectionProps {
  backContact: RulesContent["backContact"];
}

export function RulesBackContactSection({
  backContact,
}: RulesBackContactSectionProps) {
  return (
    <SectionShell surface="sand">
      <div className="flex flex-col gap-12">
        <SectionHeader
          label={backContact.label}
          title={backContact.title}
          lead={backContact.body}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {backContact.items.map(item => (
            <Card key={item.image} className="overflow-hidden p-0">
              <div className="relative aspect-square w-full bg-white">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  className="object-contain p-3"
                />
              </div>
              <p className="border-t border-border px-4 py-3 text-base font-medium text-foreground">
                {item.label}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
