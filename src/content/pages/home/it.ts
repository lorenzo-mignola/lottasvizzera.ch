import type { HomePageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { homeMedia } from "./schema";

const { stats, training } = clubInfo;

export const homeIt = {
  meta: {
    title: "Associazione Ticinese di Lotta Svizzera (ATLS) · Schwingen",
    description: "Scopri la lotta svizzera (Schwingen) in Ticino: guida illustrata a regole e prese, allenamenti gratuiti ogni giovedì a Sigirino, eventi sul territorio e ATLS.",
  },
  hero: {
    label: clubInfo.fullName.it,
    title: "La lotta svizzera, anche in Ticino.",
    lead: "La segatura sotto i piedi, la tecnica nelle prese e il rispetto in ogni stretta di mano. Scopri lo sport nazionale svizzero e vieni a provarlo dal vivo.",
    fact: `Allenamenti gratuiti ogni giovedì, ${training.time} alla ${training.venue.name} di Sigirino.`,
    primaryCta: "Scopri la lotta svizzera",
    secondaryCta: "Vieni a provare",
    image: {
      src: homeMedia.hero,
      alt: "Due lottatori in azione nel cerchio di segatura durante una giornata di lotta",
    },
  },
  sport: {
    label: "Cos’è la lotta svizzera",
    title: "Tecnica, equilibrio e rispetto nel cerchio di segatura.",
    lead: "Molto seguita nella Svizzera tedesca, la lotta svizzera è uno sport antico ma moderno: nessuna categoria di peso, prese sui pantaloni di lino e una stretta di mano che apre e chiude ogni incontro.",
    cta: "Scopri regole, prese e feste",
    images: [
      {
        src: homeMedia.sawdustHands,
        alt: "Mani ricoperte di segatura pronte per la presa",
      },
      {
        src: homeMedia.youthAction,
        alt: "Giovani lottatori in azione nella segatura",
      },
    ],
    highlights: [
      {
        title: "Nel cerchio di segatura",
        body: "Si vince portando le spalle dell’avversario a contatto con la segatura dentro il cerchio, mantenendo almeno una presa sugli Schwinghosen.",
      },
      {
        title: "48 prese, zero categorie di peso",
        body: "Non vince il più pesante: equilibrio, lettura del movimento e tecnica permettono di battere avversari più grandi e forti.",
      },
      {
        title: "Il gesto del rispetto",
        body: "Alla fine di ogni incontro il vincitore pulisce la segatura dalla schiena dell’avversario. La rivalità finisce con il verdetto.",
      },
    ],
  },
  training: {
    label: "Provala dal vivo in Ticino",
    title: "Il primo passo è entrare nella segatura.",
    lead: `Ti aspettiamo nella nostra palestra dedicata alla ${training.venue.name} di Sigirino. Impariamo le prese passo dopo passo, con il materiale fornito dall’associazione.`,
    facts: [
      {
        label: "Quando",
        value: `${training.day.it}, ${training.time}`,
      },
      {
        label: "Chi può provare",
        value: `Giovani (${training.youthAge.it}) e attivi (16+)`,
      },
      {
        label: "Partecipazione",
        value: "Gratuita, materiale fornito dall’ATLS",
      },
      {
        label: "Dove",
        value: `${training.venue.name}, ${training.venue.street}, Sigirino`,
      },
    ],
    cta: "Orari, palestra e come arrivare",
    emailCta: "Scrivici per una prova",
    image: {
      src: homeMedia.trainingThrow,
      alt: "Proiezione in allenamento nella palestra ATLS di Sigirino",
    },
  },
  club: {
    label: "Chi promuove questo sport in Ticino",
    title: "L’Associazione Ticinese di Lotta Svizzera.",
    lead: `Fondata nel ${clubInfo.foundedYear} e affiliata a ISV ed ESV, l’ATLS riunisce ${stats.activeWrestlers} attivi, ${stats.youthWrestlers} giovani, ${stats.committeeMembers} volontari di Comitato e ${stats.passiveMembers} membri passivi attorno a una passione comune.`,
    associationLink: "Conosci l’associazione e il Comitato",
    historyLink: "Leggi la nostra storia",
    image: {
      src: homeMedia.team,
      alt: "Atleti e monitori dell’Associazione Ticinese di Lotta Svizzera",
    },
  },
  events: {
    label: "Sul territorio",
    title: "Portiamo la lotta alla tua festa o a scuola.",
    lead: "Con il nostro tappetone gonfiabile da 7 metri portiamo dimostrazioni e prove aperte al pubblico a scuole, feste di paese, fiere e giornate sportive.",
    cta: "Scopri gli eventi e richiedi informazioni",
    image: {
      src: homeMedia.mat,
      alt: "Il tappetone gonfiabile ATLS durante una dimostrazione pubblica",
    },
  },
  partners: {
    heading: "Sostenuta da aziende del territorio.",
    link: "Tutti i partner e collaborazioni",
  },
} satisfies HomePageContent;
