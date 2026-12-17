import type { ValuesContent } from "../types";
import { schwingenMedia } from "../media";

const { community, coreGesture, crown, gabentempel, neutrality } = schwingenMedia.values;

export const valuesDe = {
  intro: "Exzellenz, Freundschaft, Respekt, Integrität und Transparenz zeigen sich als konkrete Gesten im Ring und im Vereinsleben.",
  coreGesture: {
    label: "Gelebte Werte",
    title: "Die Rivalität endet mit dem Resultat.",
    body: "Dem unterlegenen Gegner das Sägemehl vom Rücken zu wischen, ist Pflicht des Siegers. Vor und nach jedem Gang geben sich die Schwinger die Hand: Mit dem Schlussresultat endet die Rivalität und der Respekt steht im Vordergrund.",
    images: [
      {
        src: coreGesture[0],
        alt: "Der Sieger wischt dem Gegner das Sägemehl vom Rücken",
      },
      {
        src: coreGesture[1],
        alt: "Zwei Tessiner Jungschwinger wischen sich nach dem Training das Sägemehl vom Rücken",
      },
    ],
  },
  fiveValues: [
    {
      title: "Exzellenz",
      body: "Sich einsetzen, trainieren und stetig besser werden.",
    },
    {
      title: "Freundschaft",
      body: "Verbindungen zwischen Athleten, Familien und Generationen pflegen.",
    },
    {
      title: "Respekt",
      body: "Gegner, Kampfrichter, Freiwillige und Publikum achten.",
    },
    {
      title: "Integrität",
      body: "Fair und aufrichtig handeln, im Ring wie im Verein.",
    },
    {
      title: "Transparenz",
      body: "Entscheidungen und Verantwortlichkeiten nachvollziehbar halten.",
    },
  ],
  community: {
    title: "Eine Gemeinschaft trägt den Nachwuchs",
    body: "Ehrenamtliche Trainer, Familien, Passivmitglieder und Partner finanzieren Schwinghallen, Reisen, Feste und Material. Dank dieser jährlichen Unterstützung bleibt der Sport für Kinder und Jugendliche zugänglich: Beim TKSV ist das Training kostenlos. Die Klubs fördern das Freiwilligenwesen und pflegen den Zusammenhalt zwischen den Generationen auch ausserhalb des Trainings.",
    image: community,
    imageAlt: "Jungschwinger und Leiter des TKSV gemeinsam in der Schwinghalle",
  },
  gabentempel: {
    title: "Der Gabentempel und der Siegermuni",
    body: "An den frühen Alpfesten schwang man um Tuch, Käse, Mehl, Treicheln oder Nutztiere, praktische Gaben für den Alltag. Der Gabentempel bewahrt diese Tradition; an grossen Festen steht ein Stier, der Siegermuni, an der Spitze.",
    gratitudeTitle: "Dankbarkeit",
    gratitudeBody: "Bauern, Handwerker, Betriebe und Gönner stiften die Gaben. Wer sich am Ende einen Preis aussucht, bedankt sich schriftlich beim Spender: Die Verbundenheit hält über den Festtag hinaus.",
    images: [
      {
        src: gabentempel[0],
        alt: "Gabentempel mit Treicheln und traditionellen Preisen",
      },
      {
        src: gabentempel[1],
        alt: "Der Siegermuni, Hauptpreis der grossen Schwingfeste",
      },
    ],
  },
  neutrality: {
    title: "Erst der Sport, dann die Marken",
    body: "Auf dem Schwingplatz und auf der Wettkampfkleidung ist Werbung während des Gangs untersagt, einschliesslich sichtbarer Kleidermarken. Auch offizielle Verbandsbekleidung unterliegt strengen Werbeflächen-Grenzen; Verstösse können sanktioniert werden. Sponsoren und Gönner sind unverzichtbar, aber das unverfälschte Bild des Sports steht an erster Stelle.",
    image: neutrality,
    imageAlt: "Schwinggang im Sägemehlring ohne Werbung auf der Kleidung",
  },
  crown: {
    title: "Der Kranz, ein bleibendes Zeichen",
    body: "Der Sieger des Eidgenössischen Schwingfests wird zum Schwingerkönig gekrönt. Der Titel bleibt ihm ein Leben lang, während der Eidgenössische Kranz die besten Klassierten des Fests auszeichnet.",
    image: crown,
    imageAlt: "Krönung des Schwingerkönigs Armon Orlik",
  },
} satisfies ValuesContent;
