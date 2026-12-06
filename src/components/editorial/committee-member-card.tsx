import type { CommitteeMember, HonourMember } from "@/content/committee";
import type { Locale } from "@/types/locale";
import Image from "next/image";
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
      <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden border border-border bg-secondary">
        {member.photo
          ? (
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            )
          : (
              <span
                aria-hidden="true"
                className="font-serif text-xl font-normal text-foreground"
              >
                {member.initials}
              </span>
            )}
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <p className="type-label text-muted-foreground">{member.role[locale]}</p>
        <h3 className="font-serif text-xl leading-snug text-foreground">
          {member.name}
        </h3>
        <div className="flex flex-col gap-0.5 pt-1 text-base">
          {member.email
            ? (
                <a
                  href={`mailto:${member.email}`}
                  title={member.email}
                  className="truncate text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {member.email}
                </a>
              )
            : (
                <a
                  href={clubMailto}
                  className="text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {writeViaClubLabel}
                </a>
              )}
          {member.phone && (
            <a
              href={`tel:${member.phone.replace(/\s+/g, "")}`}
              className="text-foreground tabular-nums hover:text-primary"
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
      <div className="relative flex aspect-square w-full max-w-44 items-center justify-center overflow-hidden border border-border bg-secondary sm:col-span-4">
        {member.photo
          ? (
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="(min-width: 640px) 180px, 100vw"
                className="object-cover object-top"
              />
            )
          : (
              <span
                aria-hidden="true"
                className="font-serif text-4xl font-normal text-primary"
              >
                {member.initials}
              </span>
            )}
      </div>
      <div className="flex flex-col gap-2 sm:col-span-8">
        <p className="type-label text-muted-foreground">{member.since[locale]}</p>
        <h3 className="type-h3 text-foreground">{member.name}</h3>
        <p className="type-body max-w-[62ch] text-foreground">{member.bio[locale]}</p>
      </div>
    </Card>
  );
}
