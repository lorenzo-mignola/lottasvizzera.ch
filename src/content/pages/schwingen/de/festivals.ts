import type { FestivalsContent } from "../types";
import { schwingenMedia } from "../media";

const { awards, federal, levels } = schwingenMedia.festivals;

export const festivalsDe = {
  intro: "Jedes Schwingfest verbindet Sport, Region und Tradition. Arenen und Gesichter wechseln, doch im Mittelpunkt bleibt der Zweikampf im Sägemehl.",
  dayFlow: {
    label: "Ablauf eines Schwingfests",
    title: "Ein Schwingfest umfasst in der Regel sechs Gänge.",
    intro: "Das Einteilungskampfgericht stellt die Paarungen im Verlauf des Tages zusammen und teilt Schwinger mit ähnlicher Punktzahl gegeneinander ein.",
    phases: [
      {
        title: "Anschwingen (1.-2. Gang)",
        body: "Die ersten beiden Gänge eröffnen den Wettkampf.",
      },
      {
        title: "Ausschwingen (3.-4. Gang)",
        body: "Der dritte und vierte Gang entscheiden über den Ausstich.",
      },
      {
        title: "Ausstich (5.-6. Gang)",
        body: "Nach dem vierten Gang erreichen die punktbesten Schwinger den fünften und sechsten Gang. In der Regel braucht es mindestens einen Sieg mit guten Noten.",
      },
    ],
    finalNote: "Nach dem fünften Gang bestreiten die beiden Punktbesten den Schlussgang. Dieser ist kein K.-o.-System: Endet er gestellt, kann ein anderer Schwinger dank der höheren Gesamtpunktzahl das Fest gewinnen.",
    categoriesTitle: "Die Kategorien",
    categoriesBody: "Es gibt keine Gewichtsklassen. Jungschwinger zwischen 6 und 15 Jahren starten nach Jahrgängen; ab 16 Jahren schwingt man bei den Aktiven.",
  },
  awards: {
    label: "Zweig und Kranz",
    title: "Zwei Auszeichnungen, die den Weg eines Schwingers prägen.",
    items: [
      {
        title: "Der Zweig",
        body: "Auszeichnung für die besten Jungschwinger, in der Regel 30 bis 40 % der Teilnehmenden. Der erste Zweig ist ein besonderer Meilenstein.",
        image: awards.zweig,
        imageAlt: "Eichenzweig, Auszeichnung für Jungschwinger",
      },
      {
        title: "Der Kranz",
        body: "Die Auszeichnung der Aktiven, vergeben an rund 15 bis 18 % der Teilnehmenden. Wer sie gewinnt, trägt den Titel Kranzschwinger.",
        image: awards.corona,
        imageAlt: "Schwingerkranz aus Eichenlaub",
      },
    ],
    titlesHeading: "Titel rund um das Schwingfest",
    titles: [
      {
        term: "Kranzschwinger",
        description: "Schwinger mit mindestens einem Kranz an einem Kantonal-, Teilverbands-, Berg- oder Eidgenössischen Schwingfest.",
      },
      {
        term: "Teilverbandskranzer · Bergkranzer",
        description: "Kranzgewinner an einem der fünf Teilverbandsfeste beziehungsweise an einem der sechs Bergkranzfeste.",
      },
      {
        term: "Eidgenosse",
        description: "Träger eines Eidgenössischen Kranzes vom ESAF — die höchste Auszeichnung nach dem Königstitel.",
      },
      {
        term: "«Die Bösen»",
        description: "Volkstümlicher, anerkennender Ausdruck für die stärksten Spitzenschwinger der Schweiz.",
      },
    ],
  },
  levelsHeading: "Die Schwingfeste, vom Klub bis auf den Berg",
  levels: [
    {
      label: "Feste ohne Kranz",
      title: "Rangschwingfeste",
      body: [
        "Viele Klubs organisieren eigene Anlässe: Klub-, Hallen- oder Nichtkranzerfeste. Es werden keine Kränze vergeben; im Vordergrund steht die Rangliste.",
      ],
      image: levels.indoor,
      imageAlt: "Hallenschwingfest in Langenthal",
    },
    {
      label: "Kantonale Ebene",
      title: "Kantonalschwingfeste",
      body: [
        "Sie finden meist jährlich statt, im Tessin alle drei Jahre und im Jura alle zwei Jahre. Teilnahmeberechtigt sind auch Schwinger aus anderen Kantonen desselben Teilverbands.",
      ],
      image: levels.cantonal,
      imageAlt: "Zweites Tessiner Kantonalschwingfest in Biasca",
    },
    {
      label: "Teilverbandsebene",
      title: "Teilverbandsfeste",
      body: [
        "Die fünf Teilverbände richten jedes Jahr ihr eigenes Teilverbandsfest aus. Jeder Kanton entsendet seine besten Schwinger; zudem werden meist je zwei Gäste aus den übrigen vier Teilverbänden eingeladen.",
      ],
      image: levels.regional,
      imageAlt: "Bernisch-Kantonales Schwingfest in Burgdorf",
    },
    {
      label: "Sechs alpine Klassiker",
      title: "Bergkranzfeste",
      body: [
        "Brünig, Rigi, Stoos, Schwarzsee, Weissenstein und Schwägalp vergeben den begehrten Bergkranz. Es starten Schwinger aus maximal drei Teilverbänden.",
      ],
      image: levels.mountain,
      imageAlt: "Rigi-Schwinget auf Rigi Staffel",
    },
  ],
  federal: {
    label: "Die drei Feste mit eidgenössischem Charakter",
    title: "Die grossen Höhepunkte der Schweizer Schwingerelite.",
    items: [
      {
        label: "Alle drei Jahre",
        title: "Eidgenössisches Schwing- und Älplerfest · ESAF",
        body: [
          "Das bedeutendste Fest und das einzige mit acht Gängen. Nach dem siebten Gang treten die beiden Punktbesten im Schlussgang gegeneinander an: Der Festsieger wird zum Schwingerkönig gekrönt, ein Titel auf Lebenszeit.",
          "Die besten Klassierten erhalten den Eidgenössischen Kranz, die höchste Auszeichnung nach dem Königstitel. 2025 massen sich 274 selektionierte Schwinger aus den fünf Teilverbänden vor 56’500 Zuschauern in der Arena und rund 350’000 Besuchern an den drei Tagen.",
        ],
        image: federal.esaf,
        imageAlt: "Arena des Eidgenössischen Schwing- und Älplerfests ESAF 2025",
      },
      {
        label: "Alle sechs Jahre",
        title: "Unspunnen-Schwinget",
        body: [
          "In der Tradition des historischen Fests von 1805 vereint der Unspunnen-Schwinget rund 120 der besten Schwinger des Landes. Es werden keine Kränze vergeben: Das Prestige liegt im Festsieg.",
        ],
        image: federal.unspunnen,
        imageAlt: "Unspunnen-Schwinget 2017",
      },
      {
        label: "Alle sechs Jahre",
        title: "Kilchberger Schwinget",
        body: [
          "Nur die 60 besten Schwinger erhalten eine Einladung. Das vom Huber-Fonds getragene Fest dankt Funktionären und Freiwilligen der 133 Klubs und Verbände. Die rund 10’000 Tickets werden direkt über die Verbände vergeben; einen freien Vorverkauf gibt es nicht.",
        ],
        image: federal.kilchberg,
        imageAlt: "Kilchberger Schwinget",
      },
    ],
    recordTitle: "Ein seltener Meilenstein",
    recordBody: "Nur zwei Schwinger in der Geschichte haben alle drei Feste mit eidgenössischem Charakter gewonnen (ESAF, Unspunnen und Kilchberg): Jörg Abderhalden und Christian Stucki.",
    liveSeason: {
      label: "Die Saison live im Tessin und in der Innerschweiz",
      body: "Die Freiluftsaison dauert von April bis September (ergänzt durch Hallenschwingfeste im Winter). Die TKSV-Schwinger starten vor allem an den Festen des ISV in der Innerschweiz — gut erreichbar über den Gotthard — und alle drei Jahre findet im Kanton das Tessiner Kantonalschwingfest statt.",
      rhythm: "Die offiziellen Kalender zeigen alle aktuellen Feste der Saison:",
      esvCalendarLabel: "ESV-Kalender",
      isvFestivalsLabel: "ISV-Feste",
    },
  },
} satisfies FestivalsContent;
