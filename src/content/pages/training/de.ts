import type { TrainingPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { trainingMedia } from "./schema";

const { training, membership } = clubInfo;
const technicalLead = getCommitteeMember("robin");
const technicalLeadPhone = technicalLead.phone ?? "";

export const trainingDe = {
  meta: {
    title: "Schwingtraining in Sigirino (Tessin) · TKSV",
    description: `Komm zum Schnuppertraining jeden Donnerstag (${training.time}) in der TKSV-Schwinghalle in der ${training.venue.name} Sigirino. Ab 8 Jahren, Jugend+Sport-Leiter und Schwinghosen gestellt.`,
    ogImage: {
      url: trainingMedia.featured,
      alt: "Schwingtraining in der TKSV-Schwinghalle in Sigirino",
    },
  },
  label: "Training · Sigirino",
  title: "Komm zum Schnuppertraining.",
  lead: `Jeden Donnerstagabend (${training.time}) begrüssen wir in der ${training.venue.name} Sigirino Jugendliche ab 8 Jahren und Aktive in unserer eigenen Schwinghalle, begleitet von Jugend+Sport-Leitern. Vorkenntnisse braucht es keine: Die Schwinghosen stellen wir.`,
  scheduleHeading: "Praktische Angaben",
  detailsRows: [
    {
      label: "Tag und Zeit",
      value: `${training.day.de}, ${training.time}`,
    },
    {
      label: "Jungschwinger",
      value: training.youthAge.de,
    },
    {
      label: "Aktivschwinger",
      value: training.activeAge.de,
    },
    {
      label: "Anlage",
      value: `${training.sawdustArea.de}, ${training.facilities.de}`,
    },
    {
      label: "Material",
      value: "Schwinghosen und Ausrüstung vom TKSV gestellt",
    },
    {
      label: "Mitbringen",
      value: "Lange Sporthosen, robustes T-Shirt, saubere Turnschuhe, Trinkflasche und Wechselkleidung (keine Vorkenntnisse nötig)",
    },
    {
      label: "Teilnahme",
      value: "Kostenlos",
    },
  ],
  freeNote: "Für Schwinger ist das Training kostenlos. Wenn möglich, bitten wir eine verwandte oder befreundete Person, den Verband als Passivmitglied zu unterstützen.",
  sessionHeading: "So läuft ein Donnerstagstraining ab",
  sessionSteps: [
    {
      title: "Aufwärmen und Koordination",
      body: "Beweglichkeit, Spielformen, Gleichgewicht und altersgerechte Grundfitness.",
    },
    {
      title: "Sicheres Fallen im Sägemehl",
      body: "Von Beginn an wird das richtige Fallen im weichen Sägemehl geübt, damit alle sicher trainieren.",
    },
    {
      title: "Technik und Schwünge",
      body: "Die Leiter vermitteln Schritt für Schritt Anfangsgriff, Beinarbeit und die wichtigsten Schwünge.",
    },
    {
      title: "Übungsgänge",
      body: "Kurze, betreute Trainingsgänge mit passenden Partnern — immer mit Handschlag davor und danach.",
    },
  ],
  sessionNote: "Die Teilnahme an Buebeschwingfesten und Wettkämpfen ist freiwillig: Man kann auch einfach aus Freude am Sport mittrainieren.",
  emailCta: "Zum Schnuppertraining anmelden",
  emailSubject: "Ich möchte Schwingen ausprobieren",
  callDirectCta: "Ruf uns an",
  gallery: {
    featured: {
      src: trainingMedia.featured,
      alt: "Training im Sägemehl in der TKSV-Schwinghalle Sigirino",
    },
    thumbnails: [
      {
        src: trainingMedia.trousersRack,
        alt: "Schwinghosen bereit in der Schwinghalle",
      },
      {
        src: trainingMedia.firstTrial,
        alt: "Jugendliche beim Schnuppertraining im Sägemehl",
      },
      {
        src: trainingMedia.youthTraining,
        alt: "Nachwuchstraining im Sägemehl",
      },
    ],
  },
  venueLabel: "Anreise",
  venueHeading: training.venue.name,
  venueBody: `Die TKSV-Schwinghalle befindet sich im Erdgeschoss der ${training.venue.name} in Sigirino (Monteceneri) und ist mit Auto oder ÖV gut erreichbar.`,
  venueImage: {
    src: trainingMedia.venue,
    alt: `Innenansicht der TKSV-Schwinghalle in der ${training.venue.name} Sigirino`,
  },
  accessHeading: "Vom Parkplatz zur Schwinghalle",
  accessBody: "Vom Haupteingang im Erdgeschoss dem Korridor bis zur Schwinghalle folgen. Die Zufahrt zur Tiefgarage befindet sich im Untergeschoss (-1).",
  accessEnlargeLabel: "Zugangsplan vergrössern",
  accessImage: {
    src: trainingMedia.accessMap,
    alt: `Zufahrts- und Parkplan der ${training.venue.name} in Sigirino`,
  },
  parkingNote: "Ist die Tiefgarage voll, stehen weitere Parkplätze rund um das Gebäude oder gegenüber der Migros VOI zur Verfügung. Die mit VOI markierten Parkplätze dürfen nicht benutzt werden.",
  faqLabel: "Häufige Fragen",
  faqHeading: "Alles Wichtige vor deinem ersten Schnuppertraining.",
  faqLead: "Praktische Antworten für Eltern, Jugendliche und Erwachsene, die den ersten Schritt ins Sägemehl wagen möchten.",
  trialFormHeading: "So meldest du dich an.",
  trialFormLead: "Wähle den bequemsten Weg: Ruf uns an, schreib uns eine E-Mail oder hinterlasse deine Kontaktdaten. Eine kurze Voranmeldung hilft uns, den Donnerstag zu bestätigen und passende Schwinghosen bereitzulegen.",
  trialPhoneEyebrow: technicalLead.role.de,
  trialPhoneHeading: "Ruf uns direkt an",
  trialPhoneBody: "Für die Bestätigung des Donnerstags oder Fragen vor dem ersten Training erreichst du direkt unseren Technischen Leiter.",
  trialEmailEyebrow: "Sekretariat TKSV",
  trialEmailHeading: "Schreib uns per E-Mail",
  trialEmailBody: "Nenne uns kurz Alter und bevorzugten Donnerstag — wir melden uns rasch und empfangen dich in der Schwinghalle.",
  trialScheduleFoot: `${training.day.de}, ${training.time} in der ${training.venue.name} Sigirino. Trainiert wird das ganze Jahr, auch im Sommer.`,
  trialFormCardEyebrow: "Online-Anmeldung",
  trialFormCardHeading: "Oder hinterlasse deine Kontaktdaten",
  technicalLeadPhone,
  faqs: [
    {
      question: "Braucht man Vorkenntnisse oder eine bestimmte Statur?",
      answer: "Nein. Im Schwingen gibt es keine Gewichtsklassen; entscheidend sind Gleichgewicht, Koordination und Technik. Wir beginnen Schritt für Schritt mit Grundlagen, sicherem Fallen und den ersten Griffen.",
    },
    {
      question: "Was muss ich ins erste Training mitbringen?",
      answer: "Lange Sporthosen, ein robustes T-Shirt (oder leichtes Sweatshirt), saubere Turnschuhe, eine Trinkflasche und Wechselkleidung. Die Schwinghosen aus Zwilch stellt der TKSV kostenlos zur Verfügung.",
    },
    {
      question: "Ist das Training wirklich kostenlos?",
      answer: `Ja, für Jungschwinger (${training.youthAge.de}) und Aktive (ab 16 Jahren) ist das Training beim TKSV kostenlos. Wenn möglich, freuen wir uns über eine Passivmitgliedschaft ab ${membership.passiveMinChf} CHF pro Jahr durch Familie oder Freunde.`,
    },
    {
      question: "Muss ich mich vor dem Schnuppertraining anmelden?",
      answer: `Ein kurzer Anruf beim Technischen Leiter (${technicalLeadPhone}), eine E-Mail an ${clubInfo.email} oder eine Nachricht über das Formular oben hilft uns, dich optimal zu empfangen und passende Schwinghosen bereitzulegen.`,
    },
    {
      question: "Wer kann mitmachen? Ist Schwingen für Kinder sicher?",
      answer: `Willkommen sind Jugendliche von 8 bis 15 Jahren sowie Aktive ab 16 Jahren. Der ${training.sawdustAreaShort} grosse Sägemehlplatz dämpft Stürze zuverlässig, und unsere Leiter sind nach Jugend+Sport- und ESV-Standards ausgebildet.`,
    },
    {
      question: "Können auch Mädchen mittrainieren?",
      answer: "Ja, im Nachwuchsalter (8–15 Jahre) sind Mädchen im Donnerstagstraining in Sigirino herzlich willkommen. Der offizielle Frauenschwingsport ist schweizweit eigenständig im Eidgenössischen Frauenschwingerverband (EFSV) organisiert.",
    },
  ],
} satisfies TrainingPageContent;
