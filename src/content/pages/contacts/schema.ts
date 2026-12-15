import type { CommitteeMemberId } from "@/content/data/committee";
import type { Locale } from "@/types/locale";
import {
  getCommitteeEmailDisplay,
  getCommitteeMailtoHref,
  getCommitteeMember,
} from "@/content/data/committee";

export const contactsMedia = {
  handshake: "/images/site/stretta-di-mano.webp",
} as const;

export const contactReferentOrder = [
  "robin",
  "caterina",
  "boris",
  "loris",
] as const satisfies readonly CommitteeMemberId[];

export type ContactReferentMemberId = (typeof contactReferentOrder)[number];

export interface ContactReferent {
  topic: string;
  person: string;
  role: string;
  email: string;
  emailHref: string;
  phone?: string;
}

export interface ContactsPageContent {
  meta: {
    title: string;
    description: string;
    ogImage: {
      url: string;
      alt: string;
    };
  };
  label: string;
  title: string;
  lead: string;
  directEmailLabel: string;
  referentsHeading: string;
  allCommitteeCta: string;
  image: {
    src: string;
    alt: string;
  };
  venueHeading: string;
  venueCta: string;
  socialHeading: string;
  instagramCta: string;
  referents: ContactReferent[];
}

export function buildContactReferents(
  locale: Locale,
  topics: Record<ContactReferentMemberId, string>,
): ContactReferent[] {
  return contactReferentOrder.map((memberId) => {
    const member = getCommitteeMember(memberId);
    return {
      topic: topics[memberId],
      person: member.name,
      role: member.role[locale],
      email: getCommitteeEmailDisplay(member),
      emailHref: getCommitteeMailtoHref(member, locale),
      phone: member.phone,
    };
  });
}
