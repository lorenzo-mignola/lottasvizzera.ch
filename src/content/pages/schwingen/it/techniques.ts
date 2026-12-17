import type { TechniquesContent } from "../types";
import { schwingenMedia } from "../media";

const { bridge, gripChange, sequences } = schwingenMedia.techniques;

export const techniquesIt = {
  intro: "Servono tecnica, esplosività, equilibrio, tattica e astuzia. Il manuale ufficiale ESV documenta oltre 120 tecniche e varianti con 124 esecuzioni illustrate.",
  overviewHeading: "Oltre 120 tecniche, 124 esecuzioni illustrate",
  overviewParagraphs: [
    "Le sequenze del manuale federale raccolgono attacchi diretti, contromosse, combinazioni e varianti nate dalla pratica nel cerchio di segatura.",
    "Un lottatore non deve padroneggiarle tutte: solitamente si specializza in quattro o cinque tecniche principali, che perfeziona in diverse varianti. Il suo repertorio deve permettergli di attaccare a destra, a sinistra, in avanti e all’indietro, adattandosi alla posizione e ai movimenti dell’avversario.",
    "Anche a terra esistono molte tecniche per controllare e girare l’avversario sulla schiena. Occorre adattare prese, pressione e direzione del movimento. L’abilità decisiva è «sentire» l’avversario: riconoscere uno spostamento di peso, uno sbilanciamento o un errore e sfruttare subito il momento favorevole. Una buona tecnica permette di battere avversari più grandi e forti.",
  ],
  pillars: [
    {
      label: "In piedi",
      value: "Entrare · sbilanciare · proiettare",
    },
    {
      label: "A terra",
      value: "Controllare · girare · concludere",
    },
    {
      label: "Regola chiave",
      value: "Almeno una presa sui pantaloni da lotta deve rimanere fino al risultato.",
    },
  ],
  sequences: [
    {
      id: sequences.kurz.id,
      title: "Kurz",
      lead: "Entrata diretta, busto vicino e rotazione nella direzione del lancio.",
      steps: [
        {
          step: 1,
          text: "Presa iniziale; la sinistra afferra molto indietro sul risvolto posteriore dei pantaloni da lotta. Una finta a sinistra fa rialzare l’avversario.",
          image: sequences.kurz.images[0],
          imageAlt: "Kurz, fase 1: finta a sinistra",
        },
        {
          step: 2,
          text: "Passo sinistro verso l’avversario, mantenendo il busto fissato.",
          image: sequences.kurz.images[1],
          imageAlt: "Kurz, fase 2: passo sinistro e contatto",
        },
        {
          step: 3,
          text: "Piede destro e testa ruotano; il ginocchio sinistro sale fra le gambe.",
          image: sequences.kurz.images[2],
          imageAlt: "Kurz, fase 3: rotazione e spinta",
        },
        {
          step: 4,
          text: "Busto vicino e prese invariate: si accompagna fino al risultato.",
          image: sequences.kurz.images[3],
          imageAlt: "Kurz, fase 4: conclusione",
        },
      ],
    },
    {
      id: sequences.uebersprung.id,
      title: "Übersprung",
      lead: "Il peso dell’avversario viene portato su una gamba prima della proiezione.",
      steps: [
        {
          step: 1,
          text: "Portare il peso dell’avversario sulla sua gamba destra.",
          image: sequences.uebersprung.images[0],
          imageAlt: "Übersprung, fase 1",
        },
        {
          step: 2,
          text: "Ruotare il bacino a sinistra e collocare la gamba destra presso il piede destro dell’avversario.",
          image: sequences.uebersprung.images[1],
          imageAlt: "Übersprung, fase 2",
        },
        {
          step: 3,
          text: "Assicurare il controllo del braccio superiore destro.",
          image: sequences.uebersprung.images[2],
          imageAlt: "Übersprung, fase 3",
        },
        {
          step: 4,
          text: "Proiettare a sinistra con slancio, conservando la presa al braccio fino al risultato.",
          image: sequences.uebersprung.images[3],
          imageAlt: "Übersprung, fase 4",
        },
      ],
    },
    {
      id: sequences.huefter.id,
      title: "Hüfter destro",
      lead: "L’anca diventa il punto di rotazione per caricare e scaricare l’avversario.",
      steps: [
        {
          step: 1,
          text: "La sinistra prende dall’alto il risvolto destro dei pantaloni.",
          image: sequences.huefter.images[0],
          imageAlt: "Hüfter destro, fase 1",
        },
        {
          step: 2,
          text: "Girare bassi con il bacino a destra e controllare il braccio.",
          image: sequences.huefter.images[1],
          imageAlt: "Hüfter destro, fase 2",
        },
        {
          step: 3,
          text: "Stendere le ginocchia e sollevare l’avversario sull’anca.",
          image: sequences.huefter.images[2],
          imageAlt: "Hüfter destro, fase 3",
        },
        {
          step: 4,
          text: "Girare la testa e scaricare con decisione a destra.",
          image: sequences.huefter.images[3],
          imageAlt: "Hüfter destro, fase 4",
        },
      ],
    },
    {
      id: sequences.brienzer.id,
      title: "Brienzer in avanti",
      lead: "Doppia presa ai pantaloni, aggancio della gamba e proiezione in avanti.",
      steps: [
        {
          step: 1,
          text: "La destra cambia presa al pantalone; la sinistra passa sul dorso: doppia presa ai pantaloni.",
          image: sequences.brienzer.images[0],
          imageAlt: "Brienzer in avanti, fase 1",
        },
        {
          step: 2,
          text: "La gamba sinistra aggancia dall’interno la destra avversaria.",
          image: sequences.brienzer.images[1],
          imageAlt: "Brienzer in avanti, fase 2",
        },
        {
          step: 3,
          text: "Piegarsi in avanti, girare la testa nella direzione del lancio e sollevare la gamba agganciata.",
          image: sequences.brienzer.images[2],
          imageAlt: "Brienzer in avanti, fase 3",
        },
        {
          step: 4,
          text: "Scaricare in avanti e a destra fino al risultato.",
          image: sequences.brienzer.images[3],
          imageAlt: "Brienzer in avanti, fase 4",
        },
      ],
    },
    {
      id: sequences.bur.id,
      title: "Bur",
      lead: "Una tecnica a terra: fissare il bacino, applicare pressione e ruotare.",
      steps: [
        {
          step: 1,
          text: "Avversario sul fianco, attaccante ad angolo retto: il ginocchio sinistro fissa la gamba, la destra tiene la cintura.",
          image: sequences.bur.images[0],
          imageAlt: "Bur, fase 1",
        },
        {
          step: 2,
          text: "La sinistra entra nell’apertura dei pantaloni e raggiunge la cintura; il bacino viene fissato saldamente.",
          image: sequences.bur.images[1],
          imageAlt: "Bur, fase 2",
        },
        {
          step: 3,
          text: "Pressione della spalla destra sul petto e rotazione nelle prese fino al risultato.",
          image: sequences.bur.images[2],
          imageAlt: "Bur, fase 3",
        },
      ],
    },
    {
      id: sequences.combinazione.id,
      title: "Combinazione Kurz-Übersprung",
      lead: "Quando la prima tecnica viene bloccata, il movimento può continuare in una seconda presa.",
      steps: [
        {
          step: 1,
          text: "Finta a sinistra per far rialzare l’avversario.",
          image: sequences.combinazione.images[0],
          imageAlt: "Combinazione Kurz-Übersprung, fase 1",
        },
        {
          step: 2,
          text: "Attacco Kurz; l’avversario reagisce con la parata di ginocchio.",
          image: sequences.combinazione.images[1],
          imageAlt: "Combinazione Kurz-Übersprung, fase 2",
        },
        {
          step: 3,
          text: "Riappoggiare dinamicamente l’avversario, ritirare la sinistra, ruotare il busto e portare il piede destro dietro il suo.",
          image: sequences.combinazione.images[2],
          imageAlt: "Combinazione Kurz-Übersprung, fase 3",
        },
        {
          step: 4,
          text: "Controllare il braccio, girare la testa e proiettare a sinistra.",
          image: sequences.combinazione.images[3],
          imageAlt: "Combinazione Kurz-Übersprung, fase 4",
        },
      ],
    },
  ],
  videoArchive: {
    label: "Archivio video ESV",
    title: "Tutte le tecniche in video",
    body: "Oltre alle sei sequenze illustrate in questa pagina, sul sito ufficiale dell’ESV sono raccolti i video dimostrativi di tutte le tecniche della lotta svizzera.",
    cta: "Guarda tutti i video su esv.ch",
  },
  gripChange: {
    title: "La presa può cambiare",
    paragraphs: [
      "Si parte con la destra dietro la cintura e la sinistra al risvolto. Durante l’azione si può lasciare e riprendere una mano per controllare il braccio, la parte superiore del braccio, la gamba o il ginocchio. Per una conclusione valida deve restare almeno una presa sui pantaloni da lotta.",
      "Le sequenze mostrano come una stessa posizione può trasformarsi in un attacco, una difesa o una combinazione.",
    ],
    image: gripChange,
    imageAlt: "Cambio di presa durante un’azione di lotta svizzera",
  },
  bridge: {
    label: "Difesa estrema",
    title: "Il ponte libero",
    body: "Testa e piedi sostengono il corpo per evitare il contatto valido delle scapole. Se il lottatore vi permane, il giudice di campo deve contarne la sconfitta dicendo «21, 22, 23, gut».",
    images: [
      {
        src: bridge[0],
        alt: "Difesa nel ponte libero, vista 1",
      },
      {
        src: bridge[1],
        alt: "Difesa nel ponte libero, vista 2",
      },
    ],
  },
  safetyNote: "Imparare in sicurezza. Le fotografie spiegano la forma generale, ma le tecniche vanno praticate soltanto con un monitore qualificato.",
} satisfies TechniquesContent;
