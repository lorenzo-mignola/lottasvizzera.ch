import type { AssociationPageContent } from "@/content/pages/association/schema";
import type { Locale } from "@/types/locale";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { committeeMembers, honourMembers } from "@/content/data/committee";
import { CommitteeMemberCard } from "./committee-member-card";
import { HonourMemberCard } from "./honour-member-card";

interface AssociationMembersSectionsProps {
  content: AssociationPageContent;
  locale: Locale;
}

export function AssociationMembersSections({
  content,
  locale,
}: AssociationMembersSectionsProps) {
  return (
    <>
      <SectionShell surface="paper">
        <div className="flex flex-col gap-12">
          <SectionHeader
            title={content.committeeHeading}
            lead={content.committeeLead}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {committeeMembers.map(member => (
              <CommitteeMemberCard
                key={member.id}
                member={member}
                locale={locale}
                writeViaClubLabel={content.writeViaClub}
              />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="flex flex-col gap-8">
          <SectionHeader title={content.honourHeading} />
          <div className="grid gap-6 lg:grid-cols-2">
            {honourMembers.map(member => (
              <HonourMemberCard key={member.id} member={member} locale={locale} />
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
