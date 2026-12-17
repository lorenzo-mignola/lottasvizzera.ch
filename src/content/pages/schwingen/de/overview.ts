import type { SchwingenPageContent } from "../types";
import { clubInfo } from "@/content/data/club";
import { schwingenMedia } from "../media";

export const schwingenOverviewDe = {
  meta: {
    title: "Was ist Schwingen? Regeln, Griffe, Feste & Werte · TKSV",
    description: "Ursprung, Regeln, über 120 Schwünge, ESV/ISV-Verbandsstruktur, Schwingfeste und Werte: der vollständige illustrierte Leitfaden zum Schweizer Nationalsport.",
    ogImage: {
      url: schwingenMedia.overview.ogImage,
      alt: "Hände im Sägemehl vor einem Schwinggang",
    },
  },
  coverLabel: "Leitfaden Schwingen",
  coverTitle: "Im Sägemehlring, mitten in einer Tradition.",
  coverLead: "Von den alpinen Ursprüngen über Regeln und Hauptschwünge bis zu den Schwingfesten und Werten: alles, was den Schweizer Nationalsport ausmacht.",
  ticinoLink: "Geschichte im Tessin lesen",
  chaptersNavLabel: "Schwingen entdecken",
  openChapter: "Mehr erfahren",
  pager: {
    previous: "Zurück",
    next: "Weiter zu",
    backToOverview: "Übersicht",
    guideTitle: "Leitfaden Schwingen",
    tryLiveLabel: "Live ausprobieren",
    tryLiveTitle: "Trainings in Sigirino entdecken",
  },
  techniquesHeading: "Sechs Techniken Schritt für Schritt",
  chapterCtaTitle: "Möchtest du das Gelesene live im Sägemehl ausprobieren?",
  chapterCtaBody: `Jeden Donnerstag von ${clubInfo.training.time.replace("-", " bis ")} Uhr in der TKSV-Schwinghalle in Sigirino lernst du die ersten Griffe unter Anleitung unserer Leiter, kostenlos ab 8 Jahren.`,
  chapterCtaAction: "Trainings in Sigirino ansehen",
} satisfies SchwingenPageContent;
