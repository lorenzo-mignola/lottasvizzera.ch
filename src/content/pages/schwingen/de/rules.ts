import type { RulesContent } from "../types";
import { schwingenMedia } from "../media";

const { backContact, basics, scores, startingGrip } = schwingenMedia.rules;

export const rulesDe = {
  intro: "Zwei Schwinger, robuste Zwilchhosen und ein Sägemehlring: Jedes Detail dient einem technischen, klaren und sicheren Zweikampf.",
  basics: [
    {
      label: "Ziel",
      title: "Den Gegner auf den Rücken legen",
      body: "Ein Gang ist gewonnen, wenn der Rücken vollständig oder mindestens bis zur Mitte beider Schulterblätter gleichzeitig im Ring das Sägemehl berührt. Für ein gültiges Resultat muss mindestens eine Hand an den Schwinghosen bleiben.",
      image: basics.goal,
      imageAlt: "Zwei Schwinger im Zweikampf im Sägemehlring",
    },
    {
      label: "Schwinghosen · Zwilchhosen",
      title: "Die Hosen geben den Griff",
      body: "Die Schwinghosen (auch Zwilchhosen) bestehen aus robustem Zwilchstoff mit Ledergurt und hochgekrempelten Gestössen. Sie werden über der Kleidung getragen: Ledergurt und Gestöss bieten beiden Schwingern sicheren Halt.",
      image: basics.schwinghosen,
      imageAlt: "Schwinghosen (Zwilchhosen) aus robustem Zwilchstoff mit Ledergurt",
    },
    {
      label: "Schwingplatz",
      title: "Der Sägemehlring",
      body: "An Kranzfesten misst der Ring 12 m im Durchmesser (14 m an eidgenössischen Anlässen) mit mindestens 15 cm gewalztem Sägemehl. Gesiebtes, entstaubtes und angefeuchtetes Tannen-Sägemehl dämpft Stürze und senkt das Verletzungsrisiko.",
      image: basics.ring,
      imageAlt: "Sägemehlring mit 12 Metern Durchmesser",
    },
    {
      label: "Bekleidung",
      title: "Zwei Traditionen, ein Sport",
      body: "Der Sennenschwinger trägt ein strapazierfähiges, farbiges (nicht grelles) Hemd und dunkle lange Hosen; der Turnerschwinger tritt in weissem Kurzarm-Leibchen und weissen langen Hosen an. An Kranz- und eidgenössischen Festen trägt der im Alphabet erstgenannte Schwinger helle, sein Gegner braune Schwinghosen.",
      image: basics.clothing,
      imageAlt: "Bekleidung von Sennenschwinger und Turnerschwinger",
    },
  ],
  startingGrip: {
    label: "Der Anfangsgriff",
    title: "Drei Schritte vor dem Start.",
    steps: [
      {
        step: 1,
        title: "Kontrolle und Handschlag",
        body: "Die Kampfrichter kontrollieren Bekleidung und Schwinghosen: Der Ledergurt muss satt geschlossen und die Gestösse hochgekrempelt sein. Vor jedem Gang begrüssen sich die Schwinger mit Handschlag.",
        image: startingGrip.step1,
        imageAlt: "Handschlag vor Beginn des Gangs",
      },
      {
        step: 2,
        title: "Die rechte Hand",
        body: "Im Stand fasst die rechte Hand mit der ganzen Hand hinten am Gurt des Gegners. Anschliessend stehen beide Schwinger zurück.",
        image: startingGrip.step2,
        imageAlt: "Griff der rechten Hand hinten am Ledergurt der Schwinghosen",
      },
      {
        step: 3,
        title: "Ausgangsstellung",
        body: "Die linke Hand fasst von unten am rechten, hochgekrempelten Gestöss des Gegners. Beide nehmen dieselbe Ausgangsstellung ein und der Platzkampfrichter eröffnet den Gang mit «Gut».",
        image: startingGrip.step3,
        imageAlt: "Ausgangsstellung Schulter an Schulter vor dem Start",
      },
    ],
  },
  bout: {
    label: "Der Gang",
    title: "Ein Gang dauert mindestens fünf Minuten.",
    intro: "Pro Sägemehlring amten drei Kampfrichter: ein Platzkampfrichter und zwei Tischkampfrichter. Bei den Aktiven dauert ein Gang mindestens fünf Minuten (beim Nachwuchs mindestens vier Minuten; im Schlussgang meist 8–12 Minuten). Der Platzkampfrichter eröffnet mit «Gut», beendet mit «Gut» (Resultat) oder «Fertig» (Gestellt) und unterbricht mit «Halt»:",
    stopReasons: [
      "wenn keiner der Schwinger mehr einen Hosengriff hält: Der Gang startet neu aus dem Anfangsgriff;",
      "wenn das Paar stehend den Sägemehlrand erreicht oder im Bodenkampf das Sägemehl verlässt: Es wird in der Mitte neu angesetzt;",
      "bei Unfallgefahr oder rohen und gefährlichen Griffen (Halsgriff, Druck auf Wirbelsäule oder Gelenke).",
    ],
    closingNote: "Verharrt ein Schwinger in der freien Brücke (auf Kopf und Füssen), muss ihn der Platzkampfrichter mit «21, 22, 23, gut» auszählen. Nach dem Gang verabschieden sich beide mit Handschlag, und der Sieger wischt dem Unterlegenen das Sägemehl vom Rücken: eine verbindliche Geste des Respekts.",
  },
  scoring: {
    label: "Die Notengebung",
    title: "Jeder Gang erhält ein Resultatzeichen und eine Note in Viertelpunkten.",
    legend: "+ für den Sieg, − für einen Gestellten (Unentschieden) und 0 für eine Niederlage.",
    columns: {
      score: "Note",
      result: "Wertung",
      description: "Bedeutung",
    },
    rows: [
      {
        ...scores.perfectWin,
        label: "Plattwurf (Maximalnote)",
        description: "Plattwurf oder ein in einem Zug ausgeführter Schwung ohne Nachdrücken.",
      },
      {
        ...scores.win,
        label: "Sieg",
        description: "Entscheidung durch Nachdrücken oder Bodenarbeit.",
      },
      {
        ...scores.strongDraw,
        label: "Starker Gestellter",
        description: "Sehr offensiver und technisch hochstehender Gang.",
      },
      {
        ...scores.draw,
        label: "Gestellter",
        description: "Kein gültiges Resultat innerhalb der Kampfzeit.",
      },
      {
        ...scores.goodLoss,
        label: "Gute Niederlage",
        description: "Überdurchschnittliche Gegenwehr trotz Niederlage.",
      },
      {
        ...scores.loss,
        label: "Niederlage",
        description: "Ordentliche Note für den unterlegenen Schwinger.",
      },
    ],
    penaltyTitle: "Verwarnung und Notenabzug",
    penaltyBody: "Bei Passivität, Verzögern oder unsauberen Griffen folgt eine Verwarnung; bei Wiederholung werden 0.25 Punkte abgezogen.",
    notenblattTitle: "Das Notenblatt",
    notenblattBody: "Die persönliche Wertungskarte jedes Schwingers hält die Noten aus allen 6 Gängen fest (8 am ESAF). Für einen Kranz braucht es meist mindestens 56.50 von 60.00 Punkten.",
  },
  backContact: {
    label: "Wann gilt der Rückenkontakt?",
    title: "Die vier gültigen Kontaktzonen.",
    body: "Die vier Darstellungen zeigen die gültigen Kontaktzonen je nach Fallrichtung. Der gültige Kontakt beider Schulterblätter muss innerhalb des Sägemehlrings erfolgen.",
    items: [
      {
        label: "Über den Nacken",
        image: backContact.nape,
      },
      {
        label: "Über das Becken",
        image: backContact.pelvis,
      },
      {
        label: "Über die linke Schulter",
        image: backContact.leftShoulder,
      },
      {
        label: "Über die rechte Schulter",
        image: backContact.rightShoulder,
      },
    ],
  },
} satisfies RulesContent;
