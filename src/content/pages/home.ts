import type { Locale, Localized } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { localize } from "@/types/locale";

const { stats, training } = clubInfo;

const homePageData = {
  meta: {
    title: {
      it: "Associazione Ticinese di Lotta Svizzera (ATLS) · Schwingen",
      de: "Schwingen im Tessin · TKSV – Training, Anlässe & Verein",
    },
    description: {
      it: "Scopri la lotta svizzera (Schwingen) in Ticino: guida illustrata a regole e prese, allenamenti gratuiti ogni giovedì a Sigirino, eventi sul territorio e ATLS.",
      de: "Entdecke das Schwingen im Tessin: illustrierter Leitfaden zu Regeln und Schwüngen, kostenloses Training jeden Donnerstag in Sigirino, Anlässe und der TKSV.",
    },
  },
  hero: {
    label: clubInfo.fullName,
    title: {
      it: "La lotta svizzera, anche in Ticino.",
      de: "Schwingen – auch im Tessin.",
    },
    lead: {
      it: "La segatura sotto i piedi, la tecnica nelle prese e il rispetto in ogni stretta di mano. Scopri lo sport nazionale svizzero e vieni a provarlo dal vivo.",
      de: "Sägemehl unter den Füssen, Technik in jedem Griff und Respekt in jedem Handschlag. Entdecke den Schweizer Nationalsport und probiere ihn selbst aus.",
    },
    fact: {
      it: `Allenamenti gratuiti ogni giovedì, ${training.time} alla ${training.venue.name} di Sigirino.`,
      de: `Kostenloses Training jeden Donnerstag, ${training.time} in der ${training.venue.name} Sigirino.`,
    },
    primaryCta: {
      it: "Scopri la lotta svizzera",
      de: "Schwingen entdecken",
    },
    secondaryCta: {
      it: "Vieni a provare",
      de: "Zum Probetraining",
    },
    image: {
      src: "/images/site/hero.webp",
      alt: {
        it: "Due lottatori in azione nel cerchio di segatura durante una giornata di lotta",
        de: "Zwei Schwinger im Zweikampf im Sägemehlring an einem Schwingfest",
      },
    },
  },
  sport: {
    label: {
      it: "Cos’è la lotta svizzera",
      de: "Was ist Schwingen",
    },
    title: {
      it: "Tecnica, equilibrio e rispetto nel cerchio di segatura.",
      de: "Technik, Gleichgewicht und Respekt im Sägemehlring.",
    },
    lead: {
      it: "Molto seguita nella Svizzera tedesca, la lotta svizzera è uno sport antico ma moderno: nessuna categoria di peso, prese sui pantaloni di lino e una stretta di mano che apre e chiude ogni incontro.",
      de: "In der Deutschschweiz tief verwurzelt, verbindet Schwingen Tradition und modernen Leistungssport: keine Gewichtsklassen, feste Griffe an den Schwinghosen und ein Handschlag vor und nach jedem Gang.",
    },
    cta: {
      it: "Scopri regole, prese e feste",
      de: "Regeln, Griffe und Feste entdecken",
    },
    images: [
      {
        src: "/images/site/giovani-azione.webp",
        alt: {
          it: "Giovani lottatori in azione nella segatura",
          de: "Jungschwinger im Einsatz im Sägemehl",
        },
      },
      {
        src: "/images/site/mani-segatura.webp",
        alt: {
          it: "Mani ricoperte di segatura pronte per la presa",
          de: "Hände im Sägemehl bereit für den Griff",
        },
      },
    ],
    highlights: [
      {
        title: { it: "Nel cerchio di segatura", de: "Im Sägemehlring" },
        body: {
          it: "Si vince portando le spalle dell’avversario a contatto con la segatura dentro il cerchio, mantenendo almeno una presa sugli Schwinghosen.",
          de: "Gewonnen hat, wer beide Schulterblätter des Gegners innerhalb des Rings ins Sägemehl bringt und dabei mindestens einen Griff an den Schwinghosen hält.",
        },
      },
      {
        title: {
          it: "48 prese, zero categorie di peso",
          de: "48 Schwünge, keine Gewichtsklassen",
        },
        body: {
          it: "Non vince il più pesante: equilibrio, lettura del movimento e tecnica permettono di battere avversari più grandi e forti.",
          de: "Nicht die reine Kraft entscheidet: Gleichgewicht, Timing und Technik ermöglichen es, auch grössere Gegner zu bezwingen.",
        },
      },
      {
        title: { it: "Il gesto del rispetto", de: "Geste des Respekts" },
        body: {
          it: "Alla fine di ogni incontro il vincitore pulisce la segatura dalla schiena dell’avversario. La rivalità finisce con il verdetto.",
          de: "Nach dem Gang wischt der Sieger dem Unterlegenen das Sägemehl vom Rücken. Die Rivalität endet mit dem Resultat.",
        },
      },
    ],
  },
  training: {
    label: { it: "Provala dal vivo in Ticino", de: "Im Tessin ausprobieren" },
    title: {
      it: "Il primo passo è entrare nella segatura.",
      de: "Der erste Schritt führt ins Sägemehl.",
    },
    lead: {
      it: `Ti aspettiamo nella nostra palestra dedicata alla ${training.venue.name} di Sigirino. Impariamo le prese passo dopo passo, con il materiale fornito dall’associazione.`,
      de: `Wir trainieren in unserer eigenen Schwinghalle in der ${training.venue.name} Sigirino. Schritt für Schritt lernst du die Griffe; die Ausrüstung stellt der Verband.`,
    },
    facts: [
      {
        label: { it: "Quando", de: "Wann" },
        value: {
          it: `${training.day.it}, ${training.time}`,
          de: `${training.day.de}, ${training.time}`,
        },
      },
      {
        label: { it: "Chi può provare", de: "Für wen" },
        value: {
          it: `Giovani (${training.youthAge.it}) e attivi (16+)`,
          de: `Jungschwinger (${training.youthAge.de}) und Aktive (16+)`,
        },
      },
      {
        label: { it: "Partecipazione", de: "Teilnahme" },
        value: {
          it: "Gratuita, materiale fornito dall’ATLS",
          de: "Kostenlos, Material vom TKSV gestellt",
        },
      },
      {
        label: { it: "Dove", de: "Wo" },
        value: {
          it: `${training.venue.name}, ${training.venue.street}, Sigirino`,
          de: `${training.venue.name}, ${training.venue.street}, Sigirino`,
        },
      },
    ],
    cta: {
      it: "Orari, palestra e come arrivare",
      de: "Zeiten, Halle und Anreise",
    },
    emailCta: {
      it: "Scrivici per una prova",
      de: "Per E-Mail schreiben",
    },
    image: {
      src: "/images/site/palestra-proiezione.webp",
      alt: {
        it: "Proiezione in allenamento nella palestra ATLS di Sigirino",
        de: "Wurf im Training in der TKSV-Schwinghalle Sigirino",
      },
    },
  },
  club: {
    label: {
      it: "Chi promuove questo sport in Ticino",
      de: "Wer den Sport im Tessin trägt",
    },
    title: {
      it: "L’Associazione Ticinese di Lotta Svizzera.",
      de: "Der Tessiner Kantonal-Schwingerverband.",
    },
    lead: {
      it: `Fondata nel ${clubInfo.foundedYear} e affiliata a ISV ed ESV, l’ATLS riunisce ${stats.activeWrestlers} attivi, ${stats.youthWrestlers} giovani, ${stats.committeeMembers} volontari di Comitato e ${stats.passiveMembers} membri passivi attorno a una passione comune.`,
      de: `${clubInfo.foundedYear} gegründet und dem ISV sowie dem ESV angeschlossen, vereint der TKSV ${stats.activeWrestlers} Aktivschwinger, ${stats.youthWrestlers} Jungschwinger, ${stats.committeeMembers} Vorstandsmitglieder und ${stats.passiveMembers} Passivmitglieder.`,
    },
    associationLink: {
      it: "Conosci l’associazione e il Comitato",
      de: "Verein und Vorstand kennenlernen",
    },
    historyLink: {
      it: "Leggi la nostra storia",
      de: "Unsere Geschichte lesen",
    },
    image: {
      src: "/images/site/squadra.webp",
      alt: {
        it: "Atleti e monitori dell’Associazione Ticinese di Lotta Svizzera",
        de: "Schwinger und Leiter des Tessiner Kantonal-Schwingerverbands",
      },
    },
  },
  events: {
    label: { it: "Sul territorio", de: "In der Region" },
    title: {
      it: "Portiamo la lotta alla tua festa o a scuola.",
      de: "Wir bringen das Schwingen an deinen Anlass oder in die Schule.",
    },
    lead: {
      it: "Con il nostro tappetone gonfiabile da 7 metri portiamo dimostrazioni e prove aperte al pubblico a scuole, feste di paese, fiere e giornate sportive.",
      de: "Mit unserer 7-Meter-Schwingmatte zeigen wir Vorführungen und begleiten Schnupperangebote an Schulen, Dorffesten, Messen und Sporttagen.",
    },
    cta: {
      it: "Scopri gli eventi e richiedi informazioni",
      de: "Anlässe ansehen und anfragen",
    },
    image: {
      src: "/images/site/tappetone.webp",
      alt: {
        it: "Il tappetone gonfiabile ATLS durante una dimostrazione pubblica",
        de: "Die aufblasbare TKSV-Schwingmatte bei einer öffentlichen Vorführung",
      },
    },
  },
  partners: {
    heading: {
      it: "Sostenuta da aziende del territorio.",
      de: "Unterstützt von regionalen Unternehmen.",
    },
    link: {
      it: "Tutti i partner e collaborazioni",
      de: "Alle Partner und Kooperationen",
    },
  },
};

export type HomePageContent = Localized<typeof homePageData>;

export function getHomePageContent(locale: Locale): HomePageContent {
  return localize(homePageData, locale);
}
