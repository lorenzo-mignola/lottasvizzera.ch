export const eventsMedia = {
  mat: "/images/site/tappetone.webp",
} as const;

export interface EventsPageContent {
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
  whatWeOfferHeading: string;
  whatWeOfferBody: string;
  points: string[];
  image: {
    src: string;
    alt: string;
  };
  specsHeading: string;
  formHeading: string;
  formIntro: string;
}
