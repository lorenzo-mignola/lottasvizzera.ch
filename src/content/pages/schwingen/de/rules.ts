import type { RulesContent } from "../types";
import { schwingenMedia } from "../media";

const { backContact, basics, scores, startingGrip } = schwingenMedia.rules;

export const rulesDe = {
  intro: "Zwei Schwinger, robuste Zwilchhosen und ein Sägemehlring: Jedes Detail dient einem technischen, klaren und sicheren Zweikampf.",
  basics: [
    {
      label: "Ziel",
      title: "Den Gegner auf den Rücken legen",
      body: "Ein Gang ist gewonnen, wenn der Rücken vollständig oder mindestens bis zur Mitte beider Schulterblätter im Ring das Sägemehl berührt. Für ein gültiges Resultat muss mindestens eine Hand an den Schwinghosen bleiben.",
      image: basics.goal,
      imageAlt: "Zwei Schwinger im Zweikampf im Sägemehlring",
    },
    {
      label: "Schwinghosen",
      title: "Die Hosen geben den Griff",
      body: "Die Schwinghosen bestehen aus robustem Zwilchstoff mit Lederverstärkungen an den stark belasteten Stellen. Sie werden über der Kleidung getragen: Gurt und Hosenstoss bieten beiden Schwingern sicheren Halt.",
      image: basics.schwinghosen,
      imageAlt: "Schwinghosen aus robustem Zwilchstoff",
    },
    {
      label: "Schwingplatz",
      title: "Der Sägemehlring",
      body: "An Kranzfesten misst der Ring 12 m im Durchmesser mit mindestens 15 cm gewalztem Sägemehl (rund 23 m³ vor dem Verdichten). Verwendet wird gesiebtes, entstaubtes und angefeuchtetes Tannen-Sägemehl: Es dämpft Stürze und senkt das Verletzungsrisiko.",
      image: basics.ring,
      imageAlt: "Sägemehlring mit 12 Metern Durchmesser",
    },
    {
      label: "Bekleidung",
      title: "Zwei Traditionen, ein Sport",
      body: "Der Sennenschwinger trägt ein farbiges Hemd und dunkle Hosen. Der Turnerschwinger, Mitglied eines Turnvereins, tritt in weissem Leibchen und weissen Hosen an. Die Regeln sind für beide identisch.",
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
        body: "Vor dem Handschlag prüft der Kampfrichter die Hosen: Der Gurt muss einen sicheren Griff bieten, weder zu weit noch zu eng. Die Schwinger begrüssen sich immer mit einem Handschlag.",
        image: startingGrip.step1,
        imageAlt: "Handschlag vor Beginn des Gangs",
      },
      {
        step: 2,
        title: "Die rechte Hand",
        body: "Die rechte Hand greift unter dem Arm des Gegners hindurch hinten an den Gurt. Der Griff muss geschlossen am Hosenstoff anliegen.",
        image: startingGrip.step2,
        imageAlt: "Griff der rechten Hand hinten an den Hosengurt",
      },
      {
        step: 3,
        title: "Ausgangsstellung",
        body: "Die linke Hand fasst den Hosenstoss am rechten Bein des Gegners. Beide treten zwei Schritte zurück und stellen sich Schulter an Schulter auf. Sobald beide bereit sind, gibt der Kampfrichter den Gang frei.",
        image: startingGrip.step3,
        imageAlt: "Ausgangsstellung Schulter an Schulter vor dem Start",
      },
    ],
  },
  bout: {
    label: "Der Gang",
    title: "Ein Gang dauert bis zu sechs Minuten.",
    intro: "Der Kampfrichter prüft den Anfangsgriff und gibt den Gang frei. Er achtet auf einen fairen und sicheren Ablauf und unterbricht den Gang mit «Stopp»:",
    stopReasons: [
      "wenn beide Schwinger den Griff an den Hosen lösen: Der Gang startet neu aus dem Anfangsgriff;",
      "wenn die Schwinger den Ring verlassen: Es wird in der Mitte neu angesetzt;",
      "wenn eine Angriffstechnik Druck auf den Hals ausübt;",
      "wenn der Verteidiger in der freien Brücke verharrt: Nach einigen Sekunden kann er aus Sicherheitsgründen als geschlagen erklärt werden.",
    ],
    closingNote: "Am Ende reichen sich die Schwinger erneut die Hand. Der Sieger wischt dem unterlegenen Gegner das Sägemehl vom Rücken: eine verbindliche Geste des Respekts.",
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
        description: "Direkter, sauberer Wurf aus dem Stand auf den Rücken.",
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
    penaltyTitle: "Verwarnung und Punktabzug",
    penaltyBody: "Zu weite Hosen erschweren dem Gegner den Griff; zu enge Hosen verhindern ein sauberes Zugreifen und können schmerzhaft sein. Der Kampfrichter spricht eine Verwarnung aus; beim zweiten Verstoss am selben Tag werden 0.25 Punkte abgezogen.",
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
