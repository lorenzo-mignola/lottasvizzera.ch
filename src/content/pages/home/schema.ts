export const homeMedia = {
  hero: "/images/site/hero.webp",
  sawdustHands: "/images/site/mani-segatura.webp",
  youthAction: "/images/site/giovani-azione.webp",
  trainingThrow: "/images/site/palestra-proiezione.webp",
  team: "/images/site/squadra.webp",
  mat: "/images/site/tappetone.webp",
} as const;

export interface HomePageContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    label: string;
    title: string;
    lead: string;
    fact: string;
    primaryCta: string;
    secondaryCta: string;
    image: {
      src: string;
      alt: string;
    };
  };
  sport: {
    label: string;
    title: string;
    lead: string;
    cta: string;
    images: Array<{
      src: string;
      alt: string;
    }>;
    highlights: Array<{
      title: string;
      body: string;
    }>;
  };
  training: {
    label: string;
    title: string;
    lead: string;
    facts: Array<{
      label: string;
      value: string;
    }>;
    cta: string;
    emailCta: string;
    image: {
      src: string;
      alt: string;
    };
  };
  club: {
    label: string;
    title: string;
    lead: string;
    associationLink: string;
    historyLink: string;
    image: {
      src: string;
      alt: string;
    };
  };
  events: {
    label: string;
    title: string;
    lead: string;
    cta: string;
    image: {
      src: string;
      alt: string;
    };
  };
  partners: {
    heading: string;
    link: string;
  };
}
