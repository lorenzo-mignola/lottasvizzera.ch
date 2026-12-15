export interface PrivacyPageContent {
  meta: {
    title: string;
    description: string;
  };
  title: string;
  lead: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  googlePrivacyUrl: string;
  googlePrivacyLabel: string;
}
