export const historyMedia = {
  ogBiasca: "/images/history/storia-tappa-7.webp",
} as const;

export interface HistoryPageContent {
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
  schwingenCta: string;
}
