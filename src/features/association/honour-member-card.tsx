import type { HonourMember } from "@/content/data/committee";
import type { Locale } from "@/types/locale";
import { Card } from "@/components/ui/card";
import { MemberPortrait } from "./member-portrait";

interface HonourMemberCardProps {
  member: HonourMember;
  locale: Locale;
}

export function HonourMemberCard({ member, locale }: HonourMemberCardProps) {
  return (
    <Card className="flex-col items-stretch gap-0 p-0 sm:flex-row">
      <MemberPortrait
        photo={member.photo}
        name={member.name}
        initials={member.initials}
        sizes="(min-width: 1280px) 208px, (min-width: 1024px) 176px, (min-width: 640px) 192px, 100vw"
        className="w-full border-b sm:w-48 sm:border-r sm:border-b-0 lg:w-44 xl:w-52"
        initialsClassName="text-4xl"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-6">
        <p className="type-label text-muted-foreground">{member.since[locale]}</p>
        <h3 className="type-h3 text-foreground">{member.name}</h3>
        <p className="type-body max-w-[62ch] text-foreground">{member.bio[locale]}</p>
      </div>
    </Card>
  );
}
