import type { RegionalFederation } from "./types";

export const federationContent = {
  intro: {
    it: "Cinque associazioni regionali, 26 cantoni e 133 club nel 2025: una struttura che collega la formazione locale alle grandi feste nazionali.",
    de: "Fünf Teilverbände, 26 Kantone und 133 Schwingklubs im Jahr 2025: eine Struktur, die die Nachwuchsarbeit vor Ort mit den grossen nationalen Festen verbindet.",
  },
  mapHeading: {
    it: "Le cinque associazioni regionali. Il Ticino appartiene all’ISV.",
    de: "Die fünf Teilverbände. Das Tessin gehört zum ISV.",
  },
  mapEnlargeLabel: {
    it: "Ingrandisci la mappa dei cinque Teilverbände",
    de: "Karte der fünf Teilverbände vergrössern",
  },
  mapAlt: {
    it: "Mappa svizzera delle cinque associazioni regionali ESV (BKSV, ISV, NOSV, NWSV, SWSV)",
    de: "Schweizer Karte der fünf ESV-Teilverbände (BKSV, ISV, NOSV, NWSV, SWSV)",
  },
  mapLegendHeading: {
    it: "Legenda · 5 associazioni regionali",
    de: "Legende · 5 Teilverbände",
  },
  ticinoRegionNote: {
    it: "Include il Canton Ticino (ATLS)",
    de: "Inklusive Kanton Tessin (TKSV)",
  },
  esvFootnote: {
    it: "Tutte le cinque associazioni regionali fanno capo all’Eidgenössischer Schwingerverband (ESV).",
    de: "Alle fünf Teilverbände sind unter dem Dach des Eidgenössischen Schwingerverbands (ESV) vereint.",
  },
  regions: [
    {
      code: "BKSV",
      name: { it: "Berna", de: "Bernisch-Kantonaler Schwingerverband" },
      cantons: {
        it: "Emmental · Giura bernese · Mittelland · Oberaargau · Oberland · Seeland",
        de: "Emmental · Berner Jura · Mittelland · Oberaargau · Oberland · Seeland",
      },
      logo: "/images/schwingen/p04-logo-bksv.png",
    },
    {
      code: "ISV",
      name: { it: "Svizzera centrale + Ticino", de: "Innerschweizer Schwingerverband" },
      cantons: {
        it: "Uri · Svitto · Obvaldo · Nidvaldo · Lucerna · Zugo · Ticino",
        de: "Uri · Schwyz · Obwalden · Nidwalden · Luzern · Zug · Tessin",
      },
      logo: "/images/schwingen/p04-logo-isv.png",
      isTicinoRegion: true,
    },
    {
      code: "NOSV",
      name: { it: "Nord-orientale", de: "Nordostschweizer Schwingerverband" },
      cantons: {
        it: "Appenzello · Glarona · Grigioni · Sciaffusa · San Gallo · Turgovia · Zurigo",
        de: "Appenzell · Glarus · Graubünden · Schaffhausen · St. Gallen · Thurgau · Zürich",
      },
      logo: "/images/schwingen/p04-logo-nosv.png",
    },
    {
      code: "NWSV",
      name: { it: "Nord-occidentale", de: "Nordwestschweizer Schwingerverband" },
      cantons: {
        it: "Argovia · Basilea Campagna · Basilea Città · Soletta",
        de: "Aargau · Basel-Landschaft · Basel-Stadt · Solothurn",
      },
      logo: "/images/schwingen/p04-logo-nwsv.png",
    },
    {
      code: "SWSV",
      name: { it: "Sud-occidentale", de: "Südwestschweizer Schwingerverband" },
      cantons: {
        it: "Neuchâtel · Ginevra · Vallese · Vaud · Friburgo · Giura",
        de: "Neuenburg · Genf · Wallis · Waadt · Freiburg · Jura",
      },
      logo: "/images/schwingen/p04-logo-swsv.png",
    },
  ] satisfies RegionalFederation[],
  structureCards: [
    {
      title: { it: "L’associazione federale", de: "Der Dachverband (ESV)" },
      body: {
        it: "Fondata nel 1895, l’Associazione federale di lotta svizzera (Eidgenössischer Schwingerverband, ESV) è l’organizzazione mantello. Definisce statuti, regole tecniche, formazione, assicurazione e quadro dei grandi appuntamenti.",
        de: "Der 1895 gegründete Eidgenössische Schwingerverband (ESV) ist der Dachverband. Er legt Statuten, technische Regeln, Ausbildung, Versicherung und den Rahmen der grossen Anlässe fest.",
      },
    },
    {
      title: { it: "I club e le sezioni", de: "Klubs und Sektionen" },
      body: {
        it: "I club sono il luogo della formazione diretta: qui si svolgono gli allenamenti, si seguono giovani e attivi e si vive l’attività associativa. Organizzano feste e sostengono il volontariato sul territorio. Nel 2025 l’ESV contava 133 club di lotta svizzera.",
        de: "In den Klubs findet die direkte Ausbildung statt: Hier trainieren Jungschwinger und Aktive und hier lebt das Vereinsleben. Sie organisieren Feste und tragen das Freiwilligenwesen vor Ort. 2025 zählte der ESV 133 Schwingklubs.",
      },
    },
    {
      title: { it: "Territorio e inviti", de: "Einzugsgebiet und Gäste" },
      body: {
        it: "Di norma si gareggia nel territorio della propria associazione regionale. Gli ospiti di altre regioni partecipano attraverso contingenti e inviti autorizzati. Il BKSV è suddiviso in Gau, sottoregioni sullo stesso piano associativo delle associazioni cantonali delle altre quattro regioni.",
        de: "In der Regel schwingt man im eigenen Teilverband. Gäste aus anderen Regionen starten über festgelegte Kontingente und Einladungen. Der BKSV gliedert sich in sechs Gauverbände, die den Kantonalverbänden der anderen vier Teilverbände entsprechen.",
      },
    },
    {
      title: { it: "Una rappresentanza comune", de: "Gemeinsame Vertretung" },
      body: {
        it: "Tutte le regioni sono rappresentate negli organi e nelle commissioni dell’ESV: Assemblea dei delegati, Comitato centrale, commissioni tecnica, giovani e specialistiche, ufficio e Consiglio degli atleti attivi.",
        de: "Alle fünf Teilverbände sind in den Gremien und Kommissionen des ESV vertreten: Abgeordnetenversammlung, Zentralvorstand, Technische Kommission, Jungschwinger- und Fachkommissionen, Geschäftsstelle sowie Athletenrat.",
      },
    },
  ],
  statsHeading: {
    it: "I lottatori tesserati nel 2025",
    de: "Lizenzierte Schwinger im Jahr 2025",
  },
  stats: [
    {
      label: { it: "Attivi", de: "Aktive" },
      value: "2’811",
    },
    {
      label: { it: "Giovani", de: "Jungschwinger" },
      value: "3’359",
    },
    {
      label: { it: "Club in Svizzera", de: "Schwingklubs" },
      value: "133",
    },
  ],
};
