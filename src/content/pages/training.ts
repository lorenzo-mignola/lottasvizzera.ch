import type { Locale, Localized } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { localize } from "@/types/locale";

const { training, membership } = clubInfo;
const technicalLead = getCommitteeMember("robin");
const technicalLeadPhone = technicalLead.phone ?? "";

const trainingPageData = {
  meta: {
    title: {
      it: "Allenamenti di lotta svizzera a Sigirino (Ticino) · ATLS",
      de: "Schwingtraining in Sigirino (Tessin) · Kostenlos · TKSV",
    },
    description: {
      it: `Prova gratis la lotta svizzera ogni giovedì (${training.time}) nella palestra ATLS alla ${training.venue.name} di Sigirino. Dagli 8 anni, Schwinghosen forniti.`,
      de: `Kostenloses Schwingtraining jeden Donnerstag (${training.time}) in der TKSV-Schwinghalle in der ${training.venue.name} Sigirino. Ab 8 Jahren, Schwinghosen werden gestellt.`,
    },
    ogImage: {
      url: "/images/site/palestra-proiezione.webp",
      alt: {
        it: "Allenamento di lotta svizzera nella palestra ATLS di Sigirino",
        de: "Schwingtraining in der TKSV-Schwinghalle in Sigirino",
      },
    },
  },
  label: { it: "Allenamenti · Sigirino", de: "Training · Sigirino" },
  title: {
    it: "Vieni a provare la lotta svizzera.",
    de: "Komm zum Schnuppertraining.",
  },
  lead: {
    it: `Nella nostra palestra dedicata alla ${training.venue.name} di Sigirino impariamo le prese, alleniamo equilibrio, forza e coordinazione e cresciamo insieme nella segatura.`,
    de: `In unserer eigenen Schwinghalle in der ${training.venue.name} Sigirino lernen wir Griffe, trainieren Gleichgewicht, Kraft und Koordination und wachsen gemeinsam im Sägemehlring.`,
  },
  scheduleHeading: { it: "Informazioni pratiche", de: "Praktische Angaben" },
  detailsRows: [
    {
      label: { it: "Giorno e orario", de: "Tag und Zeit" },
      value: {
        it: `${training.day.it}, ${training.time}`,
        de: `${training.day.de}, ${training.time}`,
      },
    },
    {
      label: { it: "Giovani", de: "Jungschwinger" },
      value: training.youthAge,
    },
    {
      label: { it: "Attivi", de: "Aktivschwinger" },
      value: training.activeAge,
    },
    {
      label: { it: "Struttura", de: "Anlage" },
      value: {
        it: `Campo di segatura da ${training.sawdustAreaShort}, spogliatoi e servizi igienici`,
        de: `${training.sawdustArea.de}, ${training.facilities.de}`,
      },
    },
    {
      label: { it: "Materiale", de: "Material" },
      value: {
        it: "Pantaloni per la lotta e attrezzatura forniti dall’ATLS",
        de: "Schwinghosen und Ausrüstung vom TKSV gestellt",
      },
    },
    {
      label: { it: "Cosa portare", de: "Mitbringen" },
      value: {
        it: "Pantaloni lunghi sportivi, maglietta robusta, scarpe da ginnastica pulite, borraccia e cambio (nessuna esperienza richiesta)",
        de: "Lange Sporthosen, robustes T-Shirt, saubere Turnschuhe, Trinkflasche und Wechselkleidung (keine Vorkenntnisse nötig)",
      },
    },
    {
      label: { it: "Partecipazione", de: "Teilnahme" },
      value: { it: "Gratuita", de: "Kostenlos" },
    },
  ],
  freeNote: {
    it: "Per chi lotta la pratica è gratuita. Chiediamo, se possibile, che un familiare o un amico sostenga l’associazione diventando membro passivo.",
    de: "Für Schwinger ist das Training kostenlos. Wenn möglich, bitten wir eine verwandte oder befreundete Person, den Verband als Passivmitglied zu unterstützen.",
  },
  emailCta: {
    it: "Scrivici per una prova",
    de: "Für ein Schnuppertraining schreiben",
  },
  emailSubject: {
    it: "Vorrei provare la lotta svizzera",
    de: "Ich möchte Schwingen ausprobieren",
  },
  technicalContactLink: {
    it: "Contatta il responsabile tecnico",
    de: "Technischen Leiter kontaktieren",
  },
  gallery: {
    featured: {
      src: "/images/site/palestra-proiezione.webp",
      alt: {
        it: "Allenamento nella segatura alla palestra ATLS di Sigirino",
        de: "Training im Sägemehl in der TKSV-Schwinghalle Sigirino",
      },
    },
    thumbnails: [
      {
        src: "/images/site/schwinghosen-rastrelliera.webp",
        alt: {
          it: "Pantaloni da lotta svizzera a disposizione in palestra",
          de: "Schwinghosen bereit in der Schwinghalle",
        },
      },
      {
        src: "/images/site/prima-prova.webp",
        alt: {
          it: "Giovani lottatori durante la prima prova nella segatura",
          de: "Jugendliche beim Schnuppertraining im Sägemehl",
        },
      },
      {
        src: "/images/site/allenamento-giovani.webp",
        alt: {
          it: "Allenamento dei giovani lottatori nella segatura",
          de: "Nachwuchstraining im Sägemehl",
        },
      },
    ],
  },
  venueLabel: { it: "Come raggiungerci", de: "Anreise" },
  venueHeading: { it: training.venue.name, de: training.venue.name },
  venueBody: {
    it: `La palestra ATLS si trova al piano terra della ${training.venue.name} di Sigirino (Monteceneri), facilmente raggiungibile in auto o con i mezzi pubblici.`,
    de: `Die TKSV-Schwinghalle befindet sich im Erdgeschoss der ${training.venue.name} in Sigirino (Monteceneri) und ist mit Auto oder ÖV gut erreichbar.`,
  },
  venueImage: {
    src: "/images/site/palestra.webp",
    alt: {
      it: `Interno della palestra ATLS alla ${training.venue.name} di Sigirino`,
      de: `Innenansicht der TKSV-Schwinghalle in der ${training.venue.name} Sigirino`,
    },
  },
  accessHeading: {
    it: "Dal parcheggio alla palestra",
    de: "Vom Parkplatz zur Schwinghalle",
  },
  accessBody: {
    it: "Dall’entrata principale al piano terra segui il corridoio fino alla palestra di lotta svizzera. L’accesso al parcheggio sotterraneo si trova al piano -1.",
    de: "Vom Haupteingang im Erdgeschoss dem Korridor bis zur Schwinghalle folgen. Die Zufahrt zur Tiefgarage befindet sich im Untergeschoss (-1).",
  },
  accessEnlargeLabel: {
    it: "Ingrandisci la piantina di accesso",
    de: "Zugangsplan vergrössern",
  },
  accessImage: {
    src: "/images/site/come-arrivare.webp",
    alt: {
      it: `Piantina di accesso e parcheggio alla ${training.venue.name} di Sigirino`,
      de: `Zufahrts- und Parkplan der ${training.venue.name} in Sigirino`,
    },
  },
  parkingNote: {
    it: "Se il parcheggio sotterraneo è pieno, utilizza gli altri posteggi attorno allo stabile o di fronte alla Migros VOI. Non utilizzare i posteggi marcati VOI.",
    de: "Ist die Tiefgarage voll, stehen weitere Parkplätze rund um das Gebäude oder gegenüber der Migros VOI zur Verfügung. Die mit VOI markierten Parkplätze dürfen nicht benutzt werden.",
  },
  faqLabel: { it: "Domande frequenti", de: "Häufige Fragen" },
  faqHeading: {
    it: "Tutto quello che serve sapere prima della prima prova.",
    de: "Alles Wichtige vor deinem ersten Schnuppertraining.",
  },
  faqLead: {
    it: "Le risposte pratiche più richieste da genitori, giovani e adulti curiosi di entrare nel cerchio di segatura.",
    de: "Praktische Antworten für Eltern, Jugendliche und Erwachsene, die den ersten Schritt ins Sägemehl wagen möchten.",
  },
  technicalLeadPhone,
  faqs: [
    {
      question: {
        it: "Serve esperienza precedente o una corporatura particolare?",
        de: "Braucht man Vorkenntnisse oder eine bestimmte Statur?",
      },
      answer: {
        it: "No. La lotta svizzera non ha categorie di peso e si basa su equilibrio, coordinazione e tecnica. Si inizia passo dopo passo con esercizi propedeutici, cadute sicure e le prime prese guidate dai monitori.",
        de: "Nein. Im Schwingen gibt es keine Gewichtsklassen; entscheidend sind Gleichgewicht, Koordination und Technik. Wir beginnen Schritt für Schritt mit Grundlagen, sicherem Fallen und den ersten Griffen.",
      },
    },
    {
      question: {
        it: "Cosa bisogna portare al primo allenamento?",
        de: "Was muss ich ins erste Training mitbringen?",
      },
      answer: {
        it: "Pantaloni lunghi sportivi, una maglietta robusta (o felpa leggera), scarpe da ginnastica pulite, una borraccia e il necessario per cambiarsi. Gli Schwinghosen (i pantaloni di lino da lotta) vengono forniti gratuitamente dall’ATLS.",
        de: "Lange Sporthosen, ein robustes T-Shirt (oder leichtes Sweatshirt), saubere Turnschuhe, eine Trinkflasche und Wechselkleidung. Die Schwinghosen aus Zwilch stellt der TKSV kostenlos zur Verfügung.",
      },
    },
    {
      question: {
        it: "L’allenamento è davvero gratuito?",
        de: "Ist das Training wirklich kostenlos?",
      },
      answer: {
        it: `Sì, la pratica sportiva in ATLS è gratuita sia per i giovani lottatori (${training.youthAge.it}) sia per gli attivi (16+). Quando possibile, chiediamo che un familiare o un amico sostenga l’associazione diventando membro passivo da ${membership.passiveMinChf} CHF all’anno.`,
        de: `Ja, für Jungschwinger (${training.youthAge.de}) und Aktive (ab 16 Jahren) ist das Training beim TKSV kostenlos. Wenn möglich, freuen wir uns über eine Passivmitgliedschaft ab ${membership.passiveMinChf} CHF pro Jahr durch Familie oder Freunde.`,
      },
    },
    {
      question: {
        it: "Devo annunciarmi prima di venire a provare?",
        de: "Muss ich mich vor dem Schnuppertraining anmelden?",
      },
      answer: {
        it: `Una breve email a ${clubInfo.email} o un messaggio al responsabile tecnico ${technicalLead.name} (${technicalLeadPhone}) ci aiuta ad accoglierti al meglio e preparare la misura giusta di Schwinghosen.`,
        de: `Eine kurze Nachricht an ${clubInfo.email} oder an den Technischen Leiter ${technicalLead.name} (${technicalLeadPhone}) hilft uns, dich optimal zu empfangen und passende Schwinghosen bereitzulegen.`,
      },
    },
    {
      question: {
        it: "Chi può partecipare? È uno sport sicuro per i giovani?",
        de: "Wer kann mitmachen? Ist Schwingen für Kinder sicher?",
      },
      answer: {
        it: `Accogliamo giovani dagli 8 ai 15 anni e attivi dai 16 anni in su. Il campo di segatura da ${training.sawdustAreaShort} assorbe le cadute e gli allenamenti sono seguiti da monitori formati secondo gli standard Gioventù+Sport ed ESV.`,
        de: `Willkommen sind Jugendliche von 8 bis 15 Jahren sowie Aktive ab 16 Jahren. Der ${training.sawdustAreaShort} grosse Sägemehlplatz dämpft Stürze zuverlässig, und unsere Leiter sind nach Jugend+Sport- und ESV-Standards ausgebildet.`,
      },
    },
  ],
};

export type TrainingPageContent = Localized<typeof trainingPageData>;

export function getTrainingPageContent(locale: Locale): TrainingPageContent {
  return localize(trainingPageData, locale);
}
