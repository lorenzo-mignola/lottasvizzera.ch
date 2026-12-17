import type { TechniquesContent } from "../types";
import { schwingenMedia } from "../media";

const { bridge, gripChange, sequences } = schwingenMedia.techniques;

export const techniquesDe = {
  intro: "Entscheidend sind Technik, Explosivität, Gleichgewicht, Taktik und Spielintelligenz. Das offizielle ESV-Lehrbuch dokumentiert über 120 Schwünge und Varianten mit 124 illustrierten Ausführungen.",
  overviewHeading: "Über 120 Schwünge, 124 illustrierte Ausführungen",
  overviewParagraphs: [
    "Die Bildreihen des Verbandslehrbuchs dokumentieren direkte Angriffe, Konter, Kombinationen und Varianten aus der Praxis im Sägemehlring.",
    "Ein Schwinger muss nicht alle beherrschen: Meist spezialisiert er sich auf vier bis fünf Hauptschwünge in mehreren Varianten. Sein Repertoire sollte Angriffe nach rechts, links, vorwärts und rückwärts erlauben, angepasst an Stellung und Bewegung des Gegners.",
    "Auch am Boden gibt es zahlreiche Techniken, um den Gegner zu kontrollieren und auf den Rücken zu drehen. Entscheidend ist das Gespür für den Gegner: Gewichtsverlagerungen, Gleichgewichtsfehler oder Lücken sofort erkennen und ausnützen. Mit guter Technik lassen sich auch grössere und kräftigere Gegner besiegen.",
  ],
  pillars: [
    {
      label: "Im Stand",
      value: "Ansetzen · aus dem Gleichgewicht bringen · werfen",
    },
    {
      label: "Am Boden",
      value: "Kontrollieren · drehen · fertigmachen",
    },
    {
      label: "Grundregel",
      value: "Mindestens eine Hand muss bis zum Resultat an den Schwinghosen bleiben.",
    },
  ],
  sequences: [
    {
      id: sequences.kurz.id,
      title: "Kurz",
      lead: "Direkter Ansatz, enger Oberkörperkontakt und Rotation in Wurfrichtung.",
      steps: [
        {
          step: 1,
          text: "Ausgangsgriff: Die linke Hand greift tief hinten an den Hosenstoss. Eine Finte nach links richtet den Gegner auf.",
          image: sequences.kurz.images[0],
          imageAlt: "Kurz, Schritt 1: Finte nach links",
        },
        {
          step: 2,
          text: "Linker Schritt an den Gegner heran bei fixiertem Oberkörper.",
          image: sequences.kurz.images[1],
          imageAlt: "Kurz, Schritt 2: Schritt und Kontakt",
        },
        {
          step: 3,
          text: "Rechter Fuss und Kopf drehen mit; das linke Knie steigt zwischen den Beinen hoch.",
          image: sequences.kurz.images[2],
          imageAlt: "Kurz, Schritt 3: Drehung und Zug",
        },
        {
          step: 4,
          text: "Oberkörper eng am Gegner, Griffe bleiben geschlossen bis zum Resultat.",
          image: sequences.kurz.images[3],
          imageAlt: "Kurz, Schritt 4: Abschluss",
        },
      ],
    },
    {
      id: sequences.uebersprung.id,
      title: "Übersprung",
      lead: "Das Gewicht des Gegners wird vor dem Wurf auf ein Bein verlagert.",
      steps: [
        {
          step: 1,
          text: "Das Gewicht des Gegners auf sein rechtes Bein verlagern.",
          image: sequences.uebersprung.images[0],
          imageAlt: "Übersprung, Schritt 1",
        },
        {
          step: 2,
          text: "Becken nach links eindrehen und das rechte Bein an den rechten Fuss des Gegners setzen.",
          image: sequences.uebersprung.images[1],
          imageAlt: "Übersprung, Schritt 2",
        },
        {
          step: 3,
          text: "Kontrolle am rechten Oberarm des Gegners sichern.",
          image: sequences.uebersprung.images[2],
          imageAlt: "Übersprung, Schritt 3",
        },
        {
          step: 4,
          text: "Schwungvoll nach links werfen und den Griff bis zum Resultat halten.",
          image: sequences.uebersprung.images[3],
          imageAlt: "Übersprung, Schritt 4",
        },
      ],
    },
    {
      id: sequences.huefter.id,
      title: "Hüfter rechts",
      lead: "Die Hüfte dient als Drehpunkt zum Aufladen und Abwerfen des Gegners.",
      steps: [
        {
          step: 1,
          text: "Die linke Hand fasst von oben an den rechten Hosenstoss.",
          image: sequences.huefter.images[0],
          imageAlt: "Hüfter rechts, Schritt 1",
        },
        {
          step: 2,
          text: "Tief mit dem Becken nach rechts eindrehen und den Arm kontrollieren.",
          image: sequences.huefter.images[1],
          imageAlt: "Hüfter rechts, Schritt 2",
        },
        {
          step: 3,
          text: "Knie strecken und den Gegner über die Hüfte ausheben.",
          image: sequences.huefter.images[2],
          imageAlt: "Hüfter rechts, Schritt 3",
        },
        {
          step: 4,
          text: "Kopf drehen und entschlossen nach rechts abwerfen.",
          image: sequences.huefter.images[3],
          imageAlt: "Hüfter rechts, Schritt 4",
        },
      ],
    },
    {
      id: sequences.brienzer.id,
      title: "Brienzer vorwärts",
      lead: "Doppelter Hosengriff, Einhängen des Beins und Wurf nach vorne.",
      steps: [
        {
          step: 1,
          text: "Die rechte Hand wechselt den Hosengriff, die linke greift über den Rücken: doppelter Hosengriff.",
          image: sequences.brienzer.images[0],
          imageAlt: "Brienzer vorwärts, Schritt 1",
        },
        {
          step: 2,
          text: "Das linke Bein hängt von innen am rechten Bein des Gegners ein.",
          image: sequences.brienzer.images[1],
          imageAlt: "Brienzer vorwärts, Schritt 2",
        },
        {
          step: 3,
          text: "Vorwärts abkippen, Kopf in Wurfrichtung drehen und das eingehängte Bein hochziehen.",
          image: sequences.brienzer.images[2],
          imageAlt: "Brienzer vorwärts, Schritt 3",
        },
        {
          step: 4,
          text: "Nach vorne rechts bis zum gültigen Resultat fertigmachen.",
          image: sequences.brienzer.images[3],
          imageAlt: "Brienzer vorwärts, Schritt 4",
        },
      ],
    },
    {
      id: sequences.bur.id,
      title: "Bur",
      lead: "Eine Bodentechnik: Becken fixieren, Druck aufbauen und überdrehen.",
      steps: [
        {
          step: 1,
          text: "Gegner in Seitenlage, Angreifer im rechten Winkel: Das linke Knie fixiert das Bein, die rechte Hand hält den Gurt.",
          image: sequences.bur.images[0],
          imageAlt: "Bur, Schritt 1",
        },
        {
          step: 2,
          text: "Die linke Hand greift durch den Hosenstoss bis zum Gurt; das Becken wird sicher blockiert.",
          image: sequences.bur.images[1],
          imageAlt: "Bur, Schritt 2",
        },
        {
          step: 3,
          text: "Druck der rechten Schulter auf die Brust und Drehung in die Griffe bis zum Resultat.",
          image: sequences.bur.images[2],
          imageAlt: "Bur, Schritt 3",
        },
      ],
    },
    {
      id: sequences.combinazione.id,
      title: "Kombination Kurz-Übersprung",
      lead: "Wird der erste Angriff abgewehrt, geht die Bewegung fliessend in einen zweiten Schwung über.",
      steps: [
        {
          step: 1,
          text: "Finte nach links, um den Gegner aufzurichten.",
          image: sequences.combinazione.images[0],
          imageAlt: "Kombination Kurz-Übersprung, Schritt 1",
        },
        {
          step: 2,
          text: "Kurz-Angriff; der Gegner reagiert mit der Knieabwehr.",
          image: sequences.combinazione.images[1],
          imageAlt: "Kombination Kurz-Übersprung, Schritt 2",
        },
        {
          step: 3,
          text: "Den Gegner dynamisch absetzen, die linke Hand lösen, den Oberkörper eindrehen und den rechten Fuss hinter seinen stellen.",
          image: sequences.combinazione.images[2],
          imageAlt: "Kombination Kurz-Übersprung, Schritt 3",
        },
        {
          step: 4,
          text: "Arm kontrollieren, Kopf drehen und nach links abwerfen.",
          image: sequences.combinazione.images[3],
          imageAlt: "Kombination Kurz-Übersprung, Schritt 4",
        },
      ],
    },
  ],
  videoArchive: {
    label: "ESV-Videoarchiv",
    title: "Alle Schwünge im Video",
    body: "Zusätzlich zu den sechs auf dieser Seite illustrierten Abläufen zeigt der ESV auf seiner offiziellen Website Demonstrationsvideos zu allen Schwüngen.",
    cta: "Alle Videos auf esv.ch ansehen",
  },
  gripChange: {
    title: "Der Griff darf wechseln",
    paragraphs: [
      "Gestartet wird rechts am Gurt und links am Gestöss. Während des Gangs darf eine Hand gelöst und neu angesetzt werden, um Arm, Oberarm, Bein oder Knie zu kontrollieren. Für ein gültiges Resultat muss mindestens eine Hand an den Schwinghosen bleiben.",
      "Die Abläufe zeigen, wie aus derselben Stellung ein Angriff, ein Konter oder eine Kombination entstehen kann.",
    ],
    image: gripChange,
    imageAlt: "Griffwechsel während einer Kampfaktion im Schwingen",
  },
  bridge: {
    label: "Extreme Verteidigung",
    title: "Die freie Brücke",
    body: "Kopf und Füsse stützen den Körper, um den gültigen Schulterblattkontakt zu verhindern. Verharrt der Schwinger darin, muss ihn der Platzkampfrichter mit «21, 22, 23, gut» auszählen.",
    images: [
      {
        src: bridge[0],
        alt: "Verteidigung in der freien Brücke, Ansicht 1",
      },
      {
        src: bridge[1],
        alt: "Verteidigung in der freien Brücke, Ansicht 2",
      },
    ],
  },
  safetyNote: "Sicher lernen: Die Fotografien veranschaulichen den Ablauf, doch die Techniken dürfen nur unter Anleitung eines ausgebildeten Leiters geübt werden.",
} satisfies TechniquesContent;
