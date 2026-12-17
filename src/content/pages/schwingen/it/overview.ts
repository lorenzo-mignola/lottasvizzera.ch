import type { SchwingenPageContent } from "../types";
import { clubInfo } from "@/content/data/club";
import { schwingenMedia } from "../media";

export const schwingenOverviewIt = {
  meta: {
    title: "Cos’è la lotta svizzera (Schwingen): regole e prese · ATLS",
    description: "Origini, regole, oltre 120 tecniche, federazione ESV/ISV, feste e valori: la guida completa e illustrata alla lotta svizzera (Schwingen) in italiano.",
    ogImage: {
      url: schwingenMedia.overview.ogImage,
      alt: "Mani nella segatura prima di un incontro di lotta svizzera",
    },
  },
  coverLabel: "Guida alla lotta svizzera",
  coverTitle: "Dentro il cerchio, dentro una tradizione.",
  coverLead: "Dalle origini alpine alle regole, dalle prese principali fino alle grandi feste e ai valori sul campo: tutto quello che serve per conoscere la lotta svizzera.",
  ticinoLink: "Leggi la storia in Ticino",
  chaptersNavLabel: "Esplora la lotta svizzera",
  openChapter: "Approfondisci",
  pager: {
    previous: "Precedente",
    next: "Continua con",
    backToOverview: "Panoramica",
    guideTitle: "Guida alla lotta svizzera",
    tryLiveLabel: "Prova dal vivo",
    tryLiveTitle: "Scopri gli allenamenti a Sigirino",
  },
  techniquesHeading: "Sei tecniche passo dopo passo",
  chapterCtaTitle: "Vuoi provare dal vivo quello che hai letto?",
  chapterCtaBody: `Ogni giovedì dalle ${clubInfo.training.time.replace("-", " alle ")} nella palestra ATLS di Sigirino puoi imparare le prese nella segatura con i nostri monitori. Gratuito dagli 8 anni.`,
  chapterCtaAction: "Scopri gli allenamenti a Sigirino",
} satisfies SchwingenPageContent;
