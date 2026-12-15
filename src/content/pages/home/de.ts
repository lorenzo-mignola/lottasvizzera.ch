import type { HomePageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { homeMedia } from "./schema";

const { stats, training } = clubInfo;

export const homeDe = {
  meta: {
    title: "Schwingen im Tessin · TKSV – Training, Anlässe & Verein",
    description: "Entdecke das Schwingen im Tessin: illustrierter Leitfaden zu Regeln und Schwüngen, kostenloses Training jeden Donnerstag in Sigirino, Anlässe und der TKSV.",
  },
  hero: {
    label: clubInfo.fullName.de,
    title: "Schwingen – auch im Tessin.",
    lead: "Sägemehl unter den Füssen, Technik in jedem Griff und Respekt in jedem Handschlag. Entdecke den Schweizer Nationalsport und probiere ihn selbst aus.",
    fact: `Kostenloses Training jeden Donnerstag, ${training.time} in der ${training.venue.name} Sigirino.`,
    primaryCta: "Schwingen entdecken",
    secondaryCta: "Zum Probetraining",
    image: {
      src: homeMedia.hero,
      alt: "Zwei Schwinger im Zweikampf im Sägemehlring an einem Schwingfest",
    },
  },
  sport: {
    label: "Was ist Schwingen",
    title: "Technik, Gleichgewicht und Respekt im Sägemehlring.",
    lead: "In der Deutschschweiz tief verwurzelt, verbindet Schwingen Tradition und modernen Leistungssport: keine Gewichtsklassen, feste Griffe an den Schwinghosen und ein Handschlag vor und nach jedem Gang.",
    cta: "Regeln, Griffe und Feste entdecken",
    images: [
      {
        src: homeMedia.sawdustHands,
        alt: "Hände im Sägemehl bereit für den Griff",
      },
      {
        src: homeMedia.youthAction,
        alt: "Jungschwinger im Einsatz im Sägemehl",
      },
    ],
    highlights: [
      {
        title: "Im Sägemehlring",
        body: "Gewonnen hat, wer beide Schulterblätter des Gegners innerhalb des Rings ins Sägemehl bringt und dabei mindestens einen Griff an den Schwinghosen hält.",
      },
      {
        title: "48 Schwünge, keine Gewichtsklassen",
        body: "Nicht die reine Kraft entscheidet: Gleichgewicht, Timing und Technik ermöglichen es, auch grössere Gegner zu bezwingen.",
      },
      {
        title: "Geste des Respekts",
        body: "Nach dem Gang wischt der Sieger dem Unterlegenen das Sägemehl vom Rücken. Die Rivalität endet mit dem Resultat.",
      },
    ],
  },
  training: {
    label: "Im Tessin ausprobieren",
    title: "Der erste Schritt führt ins Sägemehl.",
    lead: `Wir trainieren in unserer eigenen Schwinghalle in der ${training.venue.name} Sigirino. Schritt für Schritt lernst du die Griffe; die Ausrüstung stellt der Verband.`,
    facts: [
      {
        label: "Wann",
        value: `${training.day.de}, ${training.time}`,
      },
      {
        label: "Für wen",
        value: `Jungschwinger (${training.youthAge.de}) und Aktive (16+)`,
      },
      {
        label: "Teilnahme",
        value: "Kostenlos, Material vom TKSV gestellt",
      },
      {
        label: "Wo",
        value: `${training.venue.name}, ${training.venue.street}, Sigirino`,
      },
    ],
    cta: "Zeiten, Halle und Anreise",
    emailCta: "Per E-Mail schreiben",
    image: {
      src: homeMedia.trainingThrow,
      alt: "Wurf im Training in der TKSV-Schwinghalle Sigirino",
    },
  },
  club: {
    label: "Wer den Sport im Tessin trägt",
    title: "Der Tessiner Kantonal-Schwingerverband.",
    lead: `${clubInfo.foundedYear} gegründet und dem ISV sowie dem ESV angeschlossen, vereint der TKSV ${stats.activeWrestlers} Aktivschwinger, ${stats.youthWrestlers} Jungschwinger, ${stats.committeeMembers} Vorstandsmitglieder und ${stats.passiveMembers} Passivmitglieder.`,
    associationLink: "Verein und Vorstand kennenlernen",
    historyLink: "Unsere Geschichte lesen",
    image: {
      src: homeMedia.team,
      alt: "Schwinger und Leiter des Tessiner Kantonal-Schwingerverbands",
    },
  },
  events: {
    label: "In der Region",
    title: "Wir bringen das Schwingen an deinen Anlass oder in die Schule.",
    lead: "Mit unserer 7-Meter-Schwingmatte zeigen wir Vorführungen und begleiten Schnupperangebote an Schulen, Dorffesten, Messen und Sporttagen.",
    cta: "Anlässe ansehen und anfragen",
    image: {
      src: homeMedia.mat,
      alt: "Die aufblasbare TKSV-Schwingmatte bei einer öffentlichen Vorführung",
    },
  },
  partners: {
    heading: "Unterstützt von regionalen Unternehmen.",
    link: "Alle Partner und Kooperationen",
  },
} satisfies HomePageContent;
