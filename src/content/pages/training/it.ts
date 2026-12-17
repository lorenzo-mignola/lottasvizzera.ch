import type { TrainingPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { trainingMedia } from "./schema";

const { training, membership } = clubInfo;
const technicalLead = getCommitteeMember("robin");
const technicalLeadPhone = technicalLead.phone ?? "";

export const trainingIt = {
  meta: {
    title: "Allenamenti di lotta svizzera a Sigirino (Ticino) · ATLS",
    description: `Prova gratis la lotta svizzera ogni giovedì (${training.time}) nella palestra ATLS alla ${training.venue.name} di Sigirino. Dagli 8 anni, Schwinghosen forniti.`,
    ogImage: {
      url: trainingMedia.featured,
      alt: "Allenamento di lotta svizzera nella palestra ATLS di Sigirino",
    },
  },
  label: "Allenamenti · Sigirino",
  title: "Vieni a provare la lotta svizzera.",
  lead: `Nella nostra palestra dedicata alla ${training.venue.name} di Sigirino impariamo le prese, alleniamo equilibrio, forza e coordinazione e cresciamo insieme nella segatura.`,
  scheduleHeading: "Informazioni pratiche",
  detailsRows: [
    {
      label: "Giorno e orario",
      value: `${training.day.it}, ${training.time}`,
    },
    {
      label: "Giovani",
      value: training.youthAge.it,
    },
    {
      label: "Attivi",
      value: training.activeAge.it,
    },
    {
      label: "Struttura",
      value: `Campo di segatura da ${training.sawdustAreaShort}, spogliatoi e servizi igienici`,
    },
    {
      label: "Materiale",
      value: "Pantaloni per la lotta e attrezzatura forniti dall’ATLS",
    },
    {
      label: "Cosa portare",
      value: "Pantaloni lunghi sportivi, maglietta robusta, scarpe da ginnastica pulite, borraccia e cambio (nessuna esperienza richiesta)",
    },
    {
      label: "Partecipazione",
      value: "Gratuita",
    },
  ],
  freeNote: "Per chi lotta la pratica è gratuita. Chiediamo, se possibile, che un familiare o un amico sostenga l’associazione diventando membro passivo.",
  emailCta: "Prenota la prova gratuita",
  emailSubject: "Vorrei provare la lotta svizzera",
  technicalContactLink: "Contatta il responsabile tecnico",
  gallery: {
    featured: {
      src: trainingMedia.featured,
      alt: "Allenamento nella segatura alla palestra ATLS di Sigirino",
    },
    thumbnails: [
      {
        src: trainingMedia.trousersRack,
        alt: "Pantaloni da lotta svizzera a disposizione in palestra",
      },
      {
        src: trainingMedia.firstTrial,
        alt: "Giovani lottatori durante la prima prova nella segatura",
      },
      {
        src: trainingMedia.youthTraining,
        alt: "Allenamento dei giovani lottatori nella segatura",
      },
    ],
  },
  venueLabel: "Come raggiungerci",
  venueHeading: training.venue.name,
  venueBody: `La palestra ATLS si trova al piano terra della ${training.venue.name} di Sigirino (Monteceneri), facilmente raggiungibile in auto o con i mezzi pubblici.`,
  venueImage: {
    src: trainingMedia.venue,
    alt: `Interno della palestra ATLS alla ${training.venue.name} di Sigirino`,
  },
  accessHeading: "Dal parcheggio alla palestra",
  accessBody: "Dall’entrata principale al piano terra segui il corridoio fino alla palestra di lotta svizzera. L’accesso al parcheggio sotterraneo si trova al piano -1.",
  accessEnlargeLabel: "Ingrandisci la piantina di accesso",
  accessImage: {
    src: trainingMedia.accessMap,
    alt: `Piantina di accesso e parcheggio alla ${training.venue.name} di Sigirino`,
  },
  parkingNote: "Se il parcheggio sotterraneo è pieno, utilizza gli altri posteggi attorno allo stabile o di fronte alla Migros VOI. Non utilizzare i posteggi marcati VOI.",
  faqLabel: "Domande frequenti",
  faqHeading: "Tutto quello che serve sapere prima della prima prova.",
  faqLead: "Le risposte pratiche più richieste da genitori, giovani e adulti curiosi di entrare nel cerchio di segatura.",
  trialFormHeading: "Annunciati per una prova gratuita.",
  trialFormLead: "Compila pochi dati così possiamo accoglierti in palestra giovedì e preparare la misura giusta di Schwinghosen.",
  trialDirectHeading: "Preferisci scrivere o chiamare?",
  trialDirectBody: `Puoi anche contattare direttamente l’ATLS via email o sentire il responsabile tecnico ${technicalLead.name}.`,
  technicalLeadPhone,
  faqs: [
    {
      question: "Serve esperienza precedente o una corporatura particolare?",
      answer: "No. La lotta svizzera non ha categorie di peso e si basa su equilibrio, coordinazione e tecnica. Si inizia passo dopo passo con esercizi propedeutici, cadute sicure e le prime prese guidate dai monitori.",
    },
    {
      question: "Cosa bisogna portare al primo allenamento?",
      answer: "Pantaloni lunghi sportivi, una maglietta robusta (o felpa leggera), scarpe da ginnastica pulite, una borraccia e il necessario per cambiarsi. Gli Schwinghosen (i pantaloni di lino da lotta) vengono forniti gratuitamente dall’ATLS.",
    },
    {
      question: "L’allenamento è davvero gratuito?",
      answer: `Sì, la pratica sportiva in ATLS è gratuita sia per i giovani lottatori (${training.youthAge.it}) sia per gli attivi (16+). Quando possibile, chiediamo che un familiare o un amico sostenga l’associazione diventando membro passivo da ${membership.passiveMinChf} CHF all’anno.`,
    },
    {
      question: "Devo annunciarmi prima di venire a provare?",
      answer: `Una breve email a ${clubInfo.email} o un messaggio al responsabile tecnico ${technicalLead.name} (${technicalLeadPhone}) ci aiuta ad accoglierti al meglio e preparare la misura giusta di Schwinghosen.`,
    },
    {
      question: "Chi può partecipare? È uno sport sicuro per i giovani?",
      answer: `Accogliamo giovani dagli 8 ai 15 anni e attivi dai 16 anni in su. Il campo di segatura da ${training.sawdustAreaShort} assorbe le cadute e gli allenamenti sono seguiti da monitori formati secondo gli standard Gioventù+Sport ed ESV.`,
    },
  ],
} satisfies TrainingPageContent;
