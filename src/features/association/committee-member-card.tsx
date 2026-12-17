import type { CommitteeMember } from "@/content/data/committee";
import type { Locale } from "@/types/locale";
import { Card } from "@/components/ui/card";
import { getCommitteeMailtoHref } from "@/content/data/committee";
import { MemberPortrait } from "./member-portrait";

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
      <MemberPortrait
        photo={member.photo}
        name={member.name}
        initials={member.initials}
        sizes="(min-width: 1280px) 176px, (min-width: 1024px) 160px, (min-width: 640px) 144px, 128px"
        className="w-32 border-r sm:w-36 lg:w-40 xl:w-44"
        initialsClassName="text-3xl"
      />

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-5 sm:p-6">
        <p className="type-label text-muted-foreground">{member.role[locale]}</p>
        <h3 className="font-serif text-xl leading-snug text-foreground sm:text-2xl">
          {member.name}
        </h3>
        <div className="flex flex-col pt-1 text-base">
          {member.email
            ? (
                <a
                  href={`mailto:${member.email}`}
                  title={member.email}
                  className="inline-flex min-h-11 w-fit max-w-full items-center truncate text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {member.email}
                </a>
              )
            : (
                <a
                  href={clubMailto}
                  className="inline-flex min-h-11 w-fit items-center text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {writeViaClubLabel}
                </a>
              )}
          {member.phone && (
            <a
              href={`tel:${member.phone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-11 w-fit items-center text-foreground tabular-nums hover:text-primary"
            >
              {member.phone}
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
