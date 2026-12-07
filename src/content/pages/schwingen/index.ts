import type { Locale, Localized } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { localize } from "@/types/locale";

const schwingenPageData = {
  meta: {
    title: {
      it: "Cos’è la lotta svizzera (Schwingen): regole e prese · ATLS",
      de: "Was ist Schwingen? Regeln, Griffe, Feste & Werte · TKSV",
    },
    description: {
      it: "Origini, regole, 48 prese, federazione ESV/ISV, feste e valori: la guida completa e illustrata alla lotta svizzera (Schwingen) in italiano.",
      de: "Ursprung, Regeln, 48 Schwünge, ESV/ISV-Verbandsstruktur, Schwingfeste und Werte: der vollständige illustrierte Leitfaden zum Schweizer Nationalsport.",
    },
    ogImage: {
      url: "/images/site/mani-segatura.webp",
      alt: {
        it: "Mani nella segatura prima di un incontro di lotta svizzera",
        de: "Hände im Sägemehl vor einem Schwinggang",
      },
    },
  },
  coverLabel: {
    it: "Guida alla lotta svizzera",
    de: "Leitfaden Schwingen",
  },
  coverTitle: {
    it: "Dentro il cerchio, dentro una tradizione.",
    de: "Im Sägemehlring, mitten in einer Tradition.",
  },
  coverLead: {
    it: "Dalle origini alpine alle regole, dalle prese principali fino alle grandi feste e ai valori sul campo: tutto quello che serve per conoscere la lotta svizzera.",
    de: "Von den alpinen Ursprüngen über Regeln und Hauptschwünge bis zu den Schwingfesten und Werten: alles, was den Schweizer Nationalsport ausmacht.",
  },
  ticinoLink: {
    it: "Leggi la storia in Ticino",
    de: "Geschichte im Tessin lesen",
  },
  chaptersNavLabel: {
    it: "Esplora la lotta svizzera",
    de: "Schwingen entdecken",
  },
  openChapter: { it: "Approfondisci", de: "Mehr erfahren" },
  pager: {
    previous: { it: "Precedente", de: "Zurück" },
    next: { it: "Continua con", de: "Weiter zu" },
    backToOverview: { it: "Panoramica", de: "Übersicht" },
    guideTitle: {
      it: "Guida alla lotta svizzera",
      de: "Leitfaden Schwingen",
    },
    tryLiveLabel: { it: "Prova dal vivo", de: "Live ausprobieren" },
    tryLiveTitle: {
      it: "Scopri gli allenamenti a Sigirino",
      de: "Trainings in Sigirino entdecken",
    },
  },
  techniquesHeading: {
    it: "Sei tecniche passo dopo passo",
    de: "Sechs Techniken Schritt für Schritt",
  },
  chapterCtaTitle: {
    it: "Vuoi provare dal vivo quello che hai letto?",
    de: "Möchtest du das Gelesene live im Sägemehl ausprobieren?",
  },
  chapterCtaBody: {
    it: `Ogni giovedì dalle ${clubInfo.training.time.replace("-", " alle ")} nella palestra ATLS di Sigirino puoi imparare le prese nella segatura con i nostri monitori. Gratuito dagli 8 anni.`,
    de: `Jeden Donnerstag von ${clubInfo.training.time.replace("-", " bis ")} Uhr in der TKSV-Schwinghalle in Sigirino lernst du die ersten Griffe unter Anleitung unserer Leiter, kostenlos ab 8 Jahren.`,
  },
  chapterCtaAction: {
    it: "Scopri gli allenamenti a Sigirino",
    de: "Trainings in Sigirino ansehen",
  },
};

export type SchwingenPageContent = Localized<typeof schwingenPageData>;

export function getSchwingenPageContent(locale: Locale): SchwingenPageContent {
  return localize(schwingenPageData, locale);
}
