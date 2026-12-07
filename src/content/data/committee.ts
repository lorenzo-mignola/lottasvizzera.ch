import type { Locale, LocalizedText } from "@/types/locale";
import { clubInfo } from "./club";

export type CommitteeMemberId
  = | "loris"
    | "paolo"
    | "caterina"
    | "diego"
    | "robin"
    | "boris"
    | "georges";

export interface CommitteeMember {
  id: CommitteeMemberId;
  name: string;
  initials: string;
  role: LocalizedText;
  photo?: string;
  email?: string;
  phone?: string;
  mailtoSubject?: LocalizedText;
}

export interface HonourMember {
  id: string;
  name: string;
  initials: string;
  since: LocalizedText;
  photo?: string;
  bio: LocalizedText;
}

export const committeeMembers: CommitteeMember[] = [
  {
    id: "loris",
    name: "Loris Di Pietro",
    initials: "LD",
    role: { it: "Presidente", de: "Präsident" },
    photo: "/images/committee/loris.webp",
    email: "dipietro.loris@gmail.com",
    phone: "+41 78 896 16 02",
  },
  {
    id: "paolo",
    name: "Paolo Donelli",
    initials: "PD",
    role: { it: "Vicepresidente", de: "Vizepräsident" },
    photo: "/images/committee/paolo.webp",
    mailtoSubject: { it: "Per Paolo Donelli", de: "Für Paolo Donelli" },
  },
  {
    id: "caterina",
    name: "Caterina Lamoni Grogg",
    initials: "CL",
    role: { it: "Segretaria", de: "Sekretärin" },
    mailtoSubject: {
      it: "Per Caterina Lamoni Grogg",
      de: "Für Caterina Lamoni Grogg",
    },
  },
  {
    id: "diego",
    name: "Diego Baratti",
    initials: "DB",
    role: { it: "Cassiere", de: "Kassier" },
    mailtoSubject: { it: "Per Diego Baratti", de: "Für Diego Baratti" },
  },
  {
    id: "robin",
    name: "Robin Crotta",
    initials: "RC",
    role: { it: "Responsabile tecnico", de: "Technischer Leiter" },
    photo: "/images/committee/robin.webp",
    email: "robcrotta@gmail.com",
    phone: "+41 77 419 29 81",
  },
  {
    id: "boris",
    name: "Boris Baroni",
    initials: "BB",
    role: { it: "Sviluppo e partner", de: "Entwicklung und Partner" },
    photo: "/images/committee/boris.webp",
    email: "sviluppo@lottasvizzera.ch",
    phone: "+41 76 305 95 76",
  },
  {
    id: "georges",
    name: "Georges Bertschmann",
    initials: "GB",
    role: { it: "Portabandiera", de: "Fähnrich" },
    mailtoSubject: {
      it: "Per Georges Bertschmann",
      de: "Für Georges Bertschmann",
    },
  },
];

const committeeById: Record<CommitteeMemberId, CommitteeMember> = Object.fromEntries(
  committeeMembers.map(member => [member.id, member]),
) as Record<CommitteeMemberId, CommitteeMember>;

export function getCommitteeMember(id: CommitteeMemberId): CommitteeMember {
  return committeeById[id];
}

export function getCommitteeEmailDisplay(member: CommitteeMember): string {
  return member.email ?? clubInfo.email;
}

export function getCommitteeMailtoHref(
  member: CommitteeMember,
  locale: Locale,
): string {
  if (member.email) {
    return `mailto:${member.email}`;
  }
  return member.mailtoSubject
    ? `mailto:${clubInfo.email}?subject=${encodeURIComponent(member.mailtoSubject[locale])}`
    : `mailto:${clubInfo.email}`;
}

export const honourMembers: HonourMember[] = [
  {
    id: "edi",
    name: "Edi Ritter",
    initials: "ER",
    since: { it: "Membro d’onore dal 2022", de: "Ehrenmitglied seit 2022" },
    photo: "/images/committee/edi-ritter.webp",
    bio: {
      it: "Tra i fondatori dell’ATLS nel 2012, ne è stato il primo presidente. Nei primi anni ha ricoperto anche il ruolo di responsabile tecnico.",
      de: "Gründete 2012 den TKSV mit und war sein erster Präsident. In den Anfangsjahren übernahm er auch die technische Leitung.",
    },
  },
  {
    id: "ruth",
    name: "Ruth Crotta",
    initials: "RC",
    since: { it: "Membro d’onore dal 2026", de: "Ehrenmitglied seit 2026" },
    photo: "/images/committee/ruth.webp",
    bio: {
      it: "Socia fondatrice dell’ATLS nel 2012, è stata segretaria e cassiera dell’associazione per 14 anni.",
      de: "Als Gründungsmitglied war sie seit 2012 beim TKSV dabei und amtierte 14 Jahre lang als Sekretärin und Kassierin.",
    },
  },
];
