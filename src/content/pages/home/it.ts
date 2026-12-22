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
    lead: "Lo sport nazionale svizzero vive anche a sud delle Alpi. Nel cerchio di segatura contano tecnica, equilibrio e rispetto: senza categorie di peso, l’abilità supera la forza e la stretta di mano chiude ogni incontro.",
    fact: `Allenamenti ogni giovedì, ${training.time} alla ${training.venue.name} di Sigirino · giovani dagli 8 anni e attivi.`,
    primaryCta: "Vieni a provare",
    secondaryCta: "Scopri la lotta svizzera",
    image: {
      src: homeMedia.hero,
      alt: "Due lottatori in azione nel cerchio di segatura durante una giornata di lotta",
    },
  },
  sport: {
    label: "Cos’è la lotta svizzera",
    title: "Uno sport di tecnica nel cerchio di segatura.",
    lead: "Diffusa in tutta la Svizzera tedesca, la lotta svizzera unisce storia secolare e atletica moderna: si afferrano i pantaloni da lotta di tela robusta e si apre ogni incontro con una stretta di mano.",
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
        body: "Si vince portando entrambe le scapole dell’avversario a contatto con la segatura dentro il cerchio, mantenendo almeno una presa sui pantaloni da lotta.",
      },
      {
        title: "Oltre 120 tecniche, zero categorie di peso",
        body: "Non decide la stazza: tempismo ed equilibrio permettono di sbilanciare avversari più alti e pesanti.",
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
    cta: "Vedi orari e come arrivare",
    emailCta: "Annunciati per una prova",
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
    title: "Il tappetone gonfiabile per feste di paese e scuole.",
    lead: "Con il nostro tappetone gonfiabile da 7 metri organizziamo dimostrazioni e prove aperte al pubblico per scuole, feste di paese, fiere e giornate sportive.",
    cta: "Scopri gli eventi e richiedi informazioni",
    image: {
      src: homeMedia.mat,
      alt: "Il tappetone gonfiabile ATLS durante una dimostrazione pubblica",
    },
  },
  partners: {
    heading: "Sostenuta da aziende del territorio.",
    link: "Scopri tutti i partner",
  },
} satisfies HomePageContent;
