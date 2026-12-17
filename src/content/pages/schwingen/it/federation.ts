import type { FederationContent } from "../types";
import { schwingenMedia } from "../media";

const { regions, stats } = schwingenMedia.federation;

export const federationIt = {
  intro: "Cinque associazioni regionali, 26 cantoni e 133 club nel 2025: una struttura che collega la formazione locale alle grandi feste nazionali.",
  mapHeading: "Le cinque associazioni regionali. Il Ticino appartiene all’ISV.",
  mapEnlargeLabel: "Ingrandisci la mappa dei cinque Teilverbände",
  mapAlt: "Mappa svizzera delle cinque associazioni regionali ESV (BKSV, ISV, NOSV, NWSV, SWSV)",
  mapLegendHeading: "Legenda · 5 associazioni regionali",
  ticinoRegionNote: "Include il Canton Ticino (ATLS)",
  esvFootnote: "Tutte le cinque associazioni regionali fanno capo all’Eidgenössischer Schwingerverband (ESV).",
  regions: [
    {
      ...regions.bksv,
      name: "Berna",
      cantons: "Emmental · Giura bernese · Mittelland · Oberaargau · Oberland · Seeland",
    },
    {
      ...regions.isv,
      name: "Svizzera centrale + Ticino",
      cantons: "Uri · Svitto · Obvaldo · Nidvaldo · Lucerna · Zugo · Ticino",
    },
    {
      ...regions.nosv,
      name: "Svizzera nord-orientale",
      cantons: "Appenzello · Glarona · Grigioni · Sciaffusa · San Gallo · Turgovia · Zurigo",
    },
    {
      ...regions.nwsv,
      name: "Svizzera nord-occidentale",
      cantons: "Argovia · Basilea Campagna · Basilea Città · Soletta",
    },
    {
      ...regions.swsv,
      name: "Svizzera sud-occidentale",
      cantons: "Neuchâtel · Ginevra · Vallese · Vaud · Friburgo · Giura",
    },
  ],
  structureCards: [
    {
      title: "L’associazione federale",
      body: "Fondata nel 1895, l’Associazione federale di lotta svizzera (Eidgenössischer Schwingerverband, ESV) è l’organizzazione mantello. Definisce statuti, regole tecniche, formazione, assicurazione e quadro dei grandi appuntamenti.",
    },
    {
      title: "I club e le sezioni",
      body: "I club sono il luogo della formazione diretta: qui si svolgono gli allenamenti, si seguono giovani e attivi e si vive l’attività associativa. Organizzano feste e sostengono il volontariato sul territorio. Nel 2025 l’ESV contava 133 club di lotta svizzera.",
    },
    {
      title: "Territorio e inviti",
      body: "Di norma si gareggia nel territorio della propria associazione regionale. Gli ospiti di altre regioni partecipano attraverso contingenti e inviti autorizzati. Il BKSV è suddiviso in sei Gau (Gauverbände), sottoregioni sullo stesso piano associativo delle associazioni cantonali delle altre quattro regioni.",
    },
    {
      title: "Una rappresentanza comune",
      body: "Tutte le regioni sono rappresentate negli organi e nelle commissioni dell’ESV: Assemblea dei delegati, Comitato centrale, commissioni tecnica, giovani e specialistiche, ufficio e Consiglio degli atleti attivi.",
    },
  ],
  statsHeading: "I lottatori tesserati nel 2025",
  stats: [
    {
      label: "Attivi",
      value: stats.active,
    },
    {
      label: "Giovani",
      value: stats.youth,
    },
    {
      label: "Club in Svizzera",
      value: stats.clubs,
    },
  ],
  womenNote: {
    title: "La lotta svizzera femminile (EFSV)",
    body: "A livello nazionale la lotta svizzera femminile è organizzata in modo autonomo dall’Eidgenössischer Frauenschwingerverband (EFSV), che gestisce le proprie feste, le corone e incorona ogni anno la Schwingerkönigin. In ATLS le ragazze sono benvenute agli allenamenti giovanili (8–15 anni).",
  },
} satisfies FederationContent;
