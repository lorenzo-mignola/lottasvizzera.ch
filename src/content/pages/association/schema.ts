export const associationMedia = {
  flag: "/images/site/bandiera-atls.webp",
  team: "/images/site/squadra.webp",
} as const;

export interface AssociationPageContent {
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
  bodyParagraphs: string[];
  milestonesSummary: string;
  clubNumbers: Array<{
    value: string;
    label: string;
  }>;
  teamHeading: string;
  teamBody: string;
  images: {
    flag: {
      src: string;
      alt: string;
    };
    team: {
      src: string;
      alt: string;
    };
  };
  committeeLabel: string;
  committeeHeading: string;
  committeeLead: string;
  writeViaClub: string;
  honourHeading: string;
  historyCta: string;
}
