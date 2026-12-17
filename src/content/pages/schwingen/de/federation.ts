import type { FederationContent } from "../types";
import { schwingenMedia } from "../media";

const { regions, stats } = schwingenMedia.federation;

export const federationDe = {
  intro: "Fünf Teilverbände, 26 Kantone und 133 Schwingklubs im Jahr 2025: eine Struktur, die die Nachwuchsarbeit vor Ort mit den grossen nationalen Festen verbindet.",
  mapHeading: "Die fünf Teilverbände. Das Tessin gehört zum ISV.",
  mapEnlargeLabel: "Karte der fünf Teilverbände vergrössern",
  mapAlt: "Schweizer Karte der fünf ESV-Teilverbände (BKSV, ISV, NOSV, NWSV, SWSV)",
  mapLegendHeading: "Legende · 5 Teilverbände",
  ticinoRegionNote: "Inklusive Kanton Tessin (TKSV)",
  esvFootnote: "Alle fünf Teilverbände sind unter dem Dach des Eidgenössischen Schwingerverbands (ESV) vereint.",
  regions: [
    {
      ...regions.bksv,
      name: "Bernisch-Kantonaler Schwingerverband",
      cantons: "Emmental · Berner Jura · Mittelland · Oberaargau · Oberland · Seeland",
    },
    {
      ...regions.isv,
      name: "Innerschweizer Schwingerverband",
      cantons: "Uri · Schwyz · Obwalden · Nidwalden · Luzern · Zug · Tessin",
    },
    {
      ...regions.nosv,
      name: "Nordostschweizer Schwingerverband",
      cantons: "Appenzell · Glarus · Graubünden · Schaffhausen · St. Gallen · Thurgau · Zürich",
    },
    {
      ...regions.nwsv,
      name: "Nordwestschweizer Schwingerverband",
      cantons: "Aargau · Basel-Landschaft · Basel-Stadt · Solothurn",
    },
    {
      ...regions.swsv,
      name: "Südwestschweizer Schwingerverband",
      cantons: "Neuenburg · Genf · Wallis · Waadt · Freiburg · Jura",
    },
  ],
  structureCards: [
    {
      title: "Der Dachverband (ESV)",
      body: "Der 1895 gegründete Eidgenössische Schwingerverband (ESV) ist der Dachverband. Er legt Statuten, technische Regeln, Ausbildung, Versicherung und den Rahmen der grossen Anlässe fest.",
    },
    {
      title: "Klubs und Sektionen",
      body: "In den Klubs findet die direkte Ausbildung statt: Hier trainieren Jungschwinger und Aktive und hier lebt das Vereinsleben. Sie organisieren Feste und tragen das Freiwilligenwesen vor Ort. 2025 zählte der ESV 133 Schwingklubs.",
    },
    {
      title: "Einzugsgebiet und Gäste",
      body: "In der Regel schwingt man im eigenen Teilverband. Gäste aus anderen Regionen starten über festgelegte Kontingente und Einladungen. Der BKSV gliedert sich in sechs Gauverbände, die den Kantonalverbänden der anderen vier Teilverbände entsprechen.",
    },
    {
      title: "Gemeinsame Vertretung",
      body: "Alle fünf Teilverbände sind in den Gremien und Kommissionen des ESV vertreten: Abgeordnetenversammlung, Zentralvorstand, Technische Kommission, Jungschwinger- und Fachkommissionen, Geschäftsstelle sowie Athletenrat.",
    },
  ],
  statsHeading: "Lizenzierte Schwinger im Jahr 2025",
  stats: [
    {
      label: "Aktive",
      value: stats.active,
    },
    {
      label: "Jungschwinger",
      value: stats.youth,
    },
    {
      label: "Schwingklubs",
      value: stats.clubs,
    },
  ],
  womenNote: {
    title: "Frauenschwingen (EFSV)",
    body: "Auf nationaler Ebene ist das Frauenschwingen eigenständig im Eidgenössischen Frauenschwingerverband (EFSV) organisiert, mit eigenen Festen, Kränzen und der jährlichen Schwingerkönigin. Beim TKSV sind Mädchen im Nachwuchstraining (8–15 Jahre) herzlich willkommen.",
  },
} satisfies FederationContent;
