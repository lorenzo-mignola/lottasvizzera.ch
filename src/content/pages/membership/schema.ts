export const membershipMedia = {
  friendship: "/images/site/amicizia.webp",
} as const;

export interface MembershipPageContent {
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
  image: {
    src: string;
    alt: string;
  };
  valueHeading: string;
  valueBody1: string;
  valueBody2: string;
  contactLabel: string;
  contactRole: string;
  pdfHintPrefix: string;
  pdfLinkLabel: string;
  pdfHintSuffix: string;
}
