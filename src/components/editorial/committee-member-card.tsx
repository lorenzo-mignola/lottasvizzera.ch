import type { CommitteeMember, HonourMember } from "@/content/committee";
import type { Locale } from "@/types/locale";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/club";

interface CommitteeMemberCardProps {
  member: CommitteeMember;
  locale: Locale;
  writeViaClubLabel: string;
}

export function CommitteeMemberCard({
  member,
  locale,
  writeViaClubLabel,
}: CommitteeMemberCardProps) {
  const clubMailto = member.mailtoSubject
    ? `mailto:${clubInfo.email}?subject=${encodeURIComponent(member.mailtoSubject[locale])}`
    : `mailto:${clubInfo.email}`;

  return (
    <Card className="flex-row items-center gap-5 p-5">
      <Avatar className="size-20 shrink-0 rounded-none border border-border after:rounded-none">
        {member.photo && (
          <AvatarImage
            src={member.photo}
            alt={member.name}
            className="rounded-none object-cover object-top"
          />
        )}
        <AvatarFallback className="rounded-none bg-secondary font-serif text-xl font-normal text-foreground">
          {member.initials}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 space-y-1">
        <p className="type-label text-muted-foreground">{member.role[locale]}</p>
        <h3 className="font-serif text-xl leading-snug text-foreground">
          {member.name}
        </h3>
        <div className="flex flex-col gap-0.5 pt-1 text-base">
          {member.email
            ? (
                <a
                  href={`mailto:${member.email}`}
                  className="truncate text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {member.email}
                </a>
              )
            : (
                <a
                  href={clubMailto}
                  className="text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {writeViaClubLabel}
                </a>
              )}
          {member.phone && (
            <a
              href={`tel:${member.phone.replace(/\s+/g, "")}`}
              className="text-foreground/85 tabular-nums hover:text-foreground"
            >
              {member.phone}
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

interface HonourMemberCardProps {
  member: HonourMember;
  locale: Locale;
}

export function HonourMemberCard({ member, locale }: HonourMemberCardProps) {
  return (
    <Card className="grid gap-6 p-6 sm:grid-cols-12 sm:items-center">
      <div className="relative aspect-square w-full max-w-44 overflow-hidden bg-secondary sm:col-span-4">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(min-width: 640px) 180px, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="space-y-2 sm:col-span-8">
        <p className="type-label text-muted-foreground">{member.since[locale]}</p>
        <h3 className="type-h3 text-foreground">{member.name}</h3>
        <p className="type-body max-w-[62ch] text-foreground/90">{member.bio[locale]}</p>
      </div>
    </Card>
  );
}
