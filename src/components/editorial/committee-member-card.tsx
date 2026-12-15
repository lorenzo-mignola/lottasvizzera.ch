import type { CommitteeMember, HonourMember } from "@/content/data/committee";
import type { Locale } from "@/types/locale";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { getCommitteeMailtoHref } from "@/content/data/committee";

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
  const clubMailto = getCommitteeMailtoHref(member, locale);

  return (
    <Card className="flex-row items-stretch gap-0 p-0">
      <div className="m-zoom relative flex aspect-[3/4] w-32 shrink-0 items-center justify-center overflow-hidden border-r border-border bg-secondary sm:w-36 lg:w-40 xl:w-44">
        {member.photo
          ? (
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="(min-width: 1280px) 176px, (min-width: 1024px) 160px, (min-width: 640px) 144px, 128px"
                className="object-cover object-top"
              />
            )
          : (
              <span
                aria-hidden="true"
                className="font-serif text-3xl font-normal tracking-tight text-muted-foreground"
              >
                {member.initials}
              </span>
            )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-5 sm:p-6">
        <p className="type-label text-muted-foreground">{member.role[locale]}</p>
        <h3 className="font-serif text-xl leading-snug text-foreground sm:text-2xl">
          {member.name}
        </h3>
        <div className="flex flex-col gap-1 pt-1.5 text-base">
          {member.email
            ? (
                <a
                  href={`mailto:${member.email}`}
                  title={member.email}
                  className="w-fit max-w-full truncate text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {member.email}
                </a>
              )
            : (
                <a
                  href={clubMailto}
                  className="w-fit text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {writeViaClubLabel}
                </a>
              )}
          {member.phone && (
            <a
              href={`tel:${member.phone.replace(/\s+/g, "")}`}
              className="w-fit text-foreground tabular-nums hover:text-primary"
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
    <Card className="flex-col items-stretch gap-0 p-0 sm:flex-row">
      <div className="m-zoom relative flex aspect-[3/4] w-full shrink-0 items-center justify-center overflow-hidden border-b border-border bg-secondary sm:w-48 sm:border-r sm:border-b-0 lg:w-44 xl:w-52">
        {member.photo
          ? (
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="(min-width: 1280px) 208px, (min-width: 1024px) 176px, (min-width: 640px) 192px, 100vw"
                className="object-cover object-top"
              />
            )
          : (
              <span
                aria-hidden="true"
                className="font-serif text-4xl font-normal tracking-tight text-muted-foreground"
              >
                {member.initials}
              </span>
            )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-6">
        <p className="type-label text-muted-foreground">{member.since[locale]}</p>
        <h3 className="type-h3 text-foreground">{member.name}</h3>
        <p className="type-body max-w-[62ch] text-foreground">{member.bio[locale]}</p>
      </div>
    </Card>
  );
}
