export const trainingMedia = {
  featured: "/images/site/palestra-proiezione.webp",
  trousersRack: "/images/site/schwinghosen-rastrelliera.webp",
  firstTrial: "/images/site/prima-prova.webp",
  youthTraining: "/images/site/allenamento-giovani.webp",
  venue: "/images/site/palestra.webp",
  accessMap: "/images/site/come-arrivare.webp",
} as const;

export interface TrainingPageContent {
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
  scheduleHeading: string;
  detailsRows: Array<{
    label: string;
    value: string;
  }>;
  freeNote: string;
  sessionHeading: string;
  sessionSteps: Array<{
    title: string;
    body: string;
  }>;
  sessionNote: string;
  emailCta: string;
  emailSubject: string;
  callDirectCta: string;
  gallery: {
    featured: {
      src: string;
      alt: string;
    };
    thumbnails: Array<{
      src: string;
      alt: string;
    }>;
  };
  venueLabel: string;
  venueHeading: string;
  venueBody: string;
  venueImage: {
    src: string;
    alt: string;
  };
  accessHeading: string;
  accessBody: string;
  accessEnlargeLabel: string;
  accessImage: {
    src: string;
    alt: string;
  };
  parkingNote: string;
  faqLabel: string;
  faqHeading: string;
  faqLead: string;
  trialFormHeading: string;
  trialFormLead: string;
  trialPhoneEyebrow: string;
  trialPhoneHeading: string;
  trialPhoneBody: string;
  trialEmailEyebrow: string;
  trialEmailHeading: string;
  trialEmailBody: string;
  trialScheduleFoot: string;
  trialFormCardEyebrow: string;
  trialFormCardHeading: string;
  technicalLeadPhone: string;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}
