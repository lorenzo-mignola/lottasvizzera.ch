import type { AssociationPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { associationMedia } from "./schema";

const { stats, foundedYear, training } = clubInfo;

export const associationIt = {
  meta: {
    title: "Associazione Ticinese di Lotta Svizzera e Comitato · ATLS",
    description: `Chi siamo, squadra, Comitato, Membri d’onore e affiliazione ISV ed ESV dell’Associazione Ticinese di Lotta Svizzera fondata nel ${foundedYear}.`,
    ogImage: {
      url: associationMedia.team,
      alt: "Squadra e monitori dell’Associazione Ticinese di Lotta Svizzera",
    },
  },
  label: "Chi siamo",
  title: `Dal ${foundedYear}, la casa della lotta svizzera in Ticino.`,
  lead: "L’ATLS promuove la lotta svizzera nel cantone e accompagna giovani e attivi dagli allenamenti settimanali fino alle feste regionali e federali.",
  bodyParagraphs: [
    `Fondata il 13 agosto ${foundedYear}, l’Associazione Ticinese di Lotta Svizzera cura la pratica sportiva e mantiene vivo il legame con il territorio. Siamo affiliati all’associazione regionale della Svizzera centrale (ISV) e alla federazione nazionale (ESV).`,
    `Oggi contiamo ${stats.activeWrestlers} lottatori attivi, ${stats.youthWrestlers} giovani lottatori, ${stats.committeeMembers} membri di Comitato, ${stats.honourMembers} membri d’onore e ${stats.passiveMembers} membri passivi che sostengono la nostra attività tutto l’anno.`,
  ],
  milestonesSummary: "Dalle prime prove al CST di Tenero fino alle due Feste cantonali e alla palestra di Sigirino aperta nel 2026.",
  clubNumbers: [
    {
      value: String(foundedYear),
      label: "Fondazione in Ticino",
    },
    {
      value: training.sawdustAreaShort,
      label: "Campo in segatura",
    },
    {
      value: String(stats.activeWrestlers + stats.youthWrestlers),
      label: "Lottatori attivi e giovani",
    },
    {
      value: String(stats.passiveMembers),
      label: "Membri passivi",
    },
  ],
  teamHeading: "La nostra squadra",
  teamBody: "Giovani e attivi si allenano insieme ogni giovedì nella palestra di Sigirino, fianco a fianco nel cerchio di segatura.",
  images: {
    flag: {
      src: associationMedia.flag,
      alt: "Bandiera dell’Associazione Ticinese di Lotta Svizzera",
    },
    team: {
      src: associationMedia.team,
      alt: "Il gruppo di giovani e attivi dell’ATLS",
    },
  },
  committeeLabel: "Le persone dietro l’associazione",
  committeeHeading: "Il Comitato",
  committeeLead: "Volti, ruoli e contatti diretti. Siamo a disposizione per qualsiasi domanda su allenamenti, iscrizioni, eventi o collaborazioni.",
  writeViaClub: "Scrivi tramite ATLS",
  honourHeading: "Membri d’onore",
  historyCta: "Scopri la storia dell’ATLS dal 1895 al 2026",
} satisfies AssociationPageContent;
