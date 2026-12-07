import type { TechniqueSequence } from "./types";

export const techniquesContent = {
  intro: {
    it: "Servono tecnica, esplosività, equilibrio, tattica e astuzia. Il repertorio ufficiale comprende 48 mosse; il manuale ESV illustra 124 esecuzioni.",
    de: "Entscheidend sind Technik, Explosivität, Gleichgewicht, Taktik und Spielintelligenz. Das offizielle Repertoire umfasst 48 Schwünge; das ESV-Lehrbuch illustriert 124 Ausführungen.",
  },
  overviewHeading: {
    it: "48 mosse, 124 esecuzioni illustrate",
    de: "48 Schwünge, 124 illustrierte Ausführungen",
  },
  overviewParagraphs: [
    {
      it: "Le sequenze del manuale federale raccolgono attacchi diretti, contromosse, combinazioni e varianti nate dalla pratica nel cerchio di segatura.",
      de: "Die Bildreihen des Verbandslehrbuchs dokumentieren direkte Angriffe, Konter, Kombinationen und Varianten aus der Praxis im Sägemehlring.",
    },
    {
      it: "Un lottatore non deve padroneggiarle tutte: solitamente si specializza in quattro o cinque tecniche principali, che perfeziona in diverse varianti. Il suo repertorio deve permettergli di attaccare a destra, a sinistra, in avanti e all’indietro, adattandosi alla posizione e ai movimenti dell’avversario.",
      de: "Ein Schwinger muss nicht alle beherrschen: Meist spezialisiert er sich auf vier bis fünf Hauptschwünge in mehreren Varianten. Sein Repertoire sollte Angriffe nach rechts, links, vorwärts und rückwärts erlauben, angepasst an Stellung und Bewegung des Gegners.",
    },
    {
      it: "Anche a terra esistono molte tecniche per controllare e girare l’avversario sulla schiena. Occorre adattare prese, pressione e direzione del movimento. L’abilità decisiva è «sentire» l’avversario: riconoscere uno spostamento di peso, uno sbilanciamento o un errore e sfruttare subito il momento favorevole. Una buona tecnica permette di battere avversari più grandi e forti.",
      de: "Auch am Boden gibt es zahlreiche Techniken, um den Gegner zu kontrollieren und auf den Rücken zu drehen. Entscheidend ist das Gespür für den Gegner: Gewichtsverlagerungen, Gleichgewichtsfehler oder Lücken sofort erkennen und ausnützen. Mit guter Technik lassen sich auch grössere und kräftigere Gegner besiegen.",
    },
  ],
  pillars: [
    {
      label: { it: "In piedi", de: "Im Stand" },
      value: {
        it: "Entrare · sbilanciare · proiettare",
        de: "Ansetzen · aus dem Gleichgewicht bringen · werfen",
      },
    },
    {
      label: { it: "A terra", de: "Am Boden" },
      value: {
        it: "Controllare · girare · concludere",
        de: "Kontrollieren · drehen · fertigmachen",
      },
    },
    {
      label: { it: "Regola chiave", de: "Grundregel" },
      value: {
        it: "Almeno una presa ai pantaloni deve rimanere fino al risultato.",
        de: "Mindestens eine Hand muss bis zum Resultat an den Schwinghosen bleiben.",
      },
    },
  ],
  sequences: [
    {
      id: "kurz",
      title: { it: "Kurz", de: "Kurz" },
      lead: {
        it: "Entrata diretta, busto vicino e rotazione nella direzione del lancio.",
        de: "Direkter Ansatz, enger Oberkörperkontakt und Rotation in Wurfrichtung.",
      },
      steps: [
        {
          step: 1,
          text: {
            it: "Presa iniziale; la sinistra afferra molto indietro sul fondo dei pantaloni. Una finta a sinistra fa rialzare l’avversario.",
            de: "Ausgangsgriff: Die linke Hand greift tief hinten an den Hosenstoss. Eine Finte nach links richtet den Gegner auf.",
          },
          image: "/images/schwingen/p03-kurz-1.webp",
          imageAlt: { it: "Kurz, fase 1: finta a sinistra", de: "Kurz, Schritt 1: Finte nach links" },
        },
        {
          step: 2,
          text: {
            it: "Passo sinistro verso l’avversario, mantenendo il busto fissato.",
            de: "Linker Schritt an den Gegner heran bei fixiertem Oberkörper.",
          },
          image: "/images/schwingen/p03-kurz-2.webp",
          imageAlt: { it: "Kurz, fase 2: passo sinistro e contatto", de: "Kurz, Schritt 2: Schritt und Kontakt" },
        },
        {
          step: 3,
          text: {
            it: "Piede destro e testa ruotano; il ginocchio sinistro sale fra le gambe.",
            de: "Rechter Fuss und Kopf drehen mit; das linke Knie steigt zwischen den Beinen hoch.",
          },
          image: "/images/schwingen/p03-kurz-3.webp",
          imageAlt: { it: "Kurz, fase 3: rotazione e spinta", de: "Kurz, Schritt 3: Drehung und Zug" },
        },
        {
          step: 4,
          text: {
            it: "Busto vicino e prese invariate: si accompagna fino al risultato.",
            de: "Oberkörper eng am Gegner, Griffe bleiben geschlossen bis zum Resultat.",
          },
          image: "/images/schwingen/p03-kurz-4.webp",
          imageAlt: { it: "Kurz, fase 4: conclusione", de: "Kurz, Schritt 4: Abschluss" },
        },
      ],
    },
    {
      id: "uebersprung",
      title: { it: "Übersprung", de: "Übersprung" },
      lead: {
        it: "Il peso dell’avversario viene portato su una gamba prima della proiezione.",
        de: "Das Gewicht des Gegners wird vor dem Wurf auf ein Bein verlagert.",
      },
      steps: [
        {
          step: 1,
          text: {
            it: "Portare il peso dell’avversario sulla sua gamba destra.",
            de: "Das Gewicht des Gegners auf sein rechtes Bein verlagern.",
          },
          image: "/images/schwingen/p03-uebersprung-1.webp",
          imageAlt: { it: "Übersprung, fase 1", de: "Übersprung, Schritt 1" },
        },
        {
          step: 2,
          text: {
            it: "Ruotare il bacino a sinistra e collocare la gamba destra presso il piede destro dell’avversario.",
            de: "Becken nach links eindrehen und das rechte Bein an den rechten Fuss des Gegners setzen.",
          },
          image: "/images/schwingen/p03-uebersprung-2.webp",
          imageAlt: { it: "Übersprung, fase 2", de: "Übersprung, Schritt 2" },
        },
        {
          step: 3,
          text: {
            it: "Assicurare il controllo del braccio superiore destro.",
            de: "Kontrolle am rechten Oberarm des Gegners sichern.",
          },
          image: "/images/schwingen/p03-uebersprung-3.webp",
          imageAlt: { it: "Übersprung, fase 3", de: "Übersprung, Schritt 3" },
        },
        {
          step: 4,
          text: {
            it: "Proiettare a sinistra con slancio, conservando la presa al braccio fino al risultato.",
            de: "Schwungvoll nach links werfen und den Griff bis zum Resultat halten.",
          },
          image: "/images/schwingen/p03-uebersprung-4.webp",
          imageAlt: { it: "Übersprung, fase 4", de: "Übersprung, Schritt 4" },
        },
      ],
    },
    {
      id: "huefter",
      title: { it: "Hüfter destro", de: "Hüfter rechts" },
      lead: {
        it: "L’anca diventa il punto di rotazione per caricare e scaricare l’avversario.",
        de: "Die Hüfte dient als Drehpunkt zum Aufladen und Abwerfen des Gegners.",
      },
      steps: [
        {
          step: 1,
          text: {
            it: "La sinistra prende dall’alto il risvolto destro dei pantaloni.",
            de: "Die linke Hand fasst von oben an den rechten Hosenstoss.",
          },
          image: "/images/schwingen/p03-huefter-1.webp",
          imageAlt: { it: "Hüfter destro, fase 1", de: "Hüfter rechts, Schritt 1" },
        },
        {
          step: 2,
          text: {
            it: "Girare bassi con il bacino a destra e controllare il braccio.",
            de: "Tief mit dem Becken nach rechts eindrehen und den Arm kontrollieren.",
          },
          image: "/images/schwingen/p03-huefter-2.webp",
          imageAlt: { it: "Hüfter destro, fase 2", de: "Hüfter rechts, Schritt 2" },
        },
        {
          step: 3,
          text: {
            it: "Stendere le ginocchia e sollevare l’avversario sull’anca.",
            de: "Knie strecken und den Gegner über die Hüfte ausheben.",
          },
          image: "/images/schwingen/p03-huefter-3.webp",
          imageAlt: { it: "Hüfter destro, fase 3", de: "Hüfter rechts, Schritt 3" },
        },
        {
          step: 4,
          text: {
            it: "Girare la testa e scaricare con decisione a destra.",
            de: "Kopf drehen und entschlossen nach rechts abwerfen.",
          },
          image: "/images/schwingen/p03-huefter-4.webp",
          imageAlt: { it: "Hüfter destro, fase 4", de: "Hüfter rechts, Schritt 4" },
        },
      ],
    },
    {
      id: "brienzer",
      title: { it: "Brienzer in avanti", de: "Brienzer vorwärts" },
      lead: {
        it: "Doppia presa ai pantaloni, aggancio della gamba e proiezione in avanti.",
        de: "Doppelter Hosengriff, Einhängen des Beins und Wurf nach vorne.",
      },
      steps: [
        {
          step: 1,
          text: {
            it: "La destra cambia presa al pantalone; la sinistra passa sul dorso: doppia presa ai pantaloni.",
            de: "Die rechte Hand wechselt den Hosengriff, die linke greift über den Rücken: doppelter Hosengriff.",
          },
          image: "/images/schwingen/p03-brienzer-1.webp",
          imageAlt: { it: "Brienzer in avanti, fase 1", de: "Brienzer vorwärts, Schritt 1" },
        },
        {
          step: 2,
          text: {
            it: "La gamba sinistra aggancia dall’interno la destra avversaria.",
            de: "Das linke Bein hängt von innen am rechten Bein des Gegners ein.",
          },
          image: "/images/schwingen/p03-brienzer-2.webp",
          imageAlt: { it: "Brienzer in avanti, fase 2", de: "Brienzer vorwärts, Schritt 2" },
        },
        {
          step: 3,
          text: {
            it: "Piegarsi in avanti, girare la testa nella direzione del lancio e sollevare la gamba agganciata.",
            de: "Vorwärts abkippen, Kopf in Wurfrichtung drehen und das eingehängte Bein hochziehen.",
          },
          image: "/images/schwingen/p03-brienzer-3.webp",
          imageAlt: { it: "Brienzer in avanti, fase 3", de: "Brienzer vorwärts, Schritt 3" },
        },
        {
          step: 4,
          text: {
            it: "Scaricare in avanti e a destra fino al risultato.",
            de: "Nach vorne rechts bis zum gültigen Resultat fertigmachen.",
          },
          image: "/images/schwingen/p03-brienzer-4.webp",
          imageAlt: { it: "Brienzer in avanti, fase 4", de: "Brienzer vorwärts, Schritt 4" },
        },
      ],
    },
    {
      id: "bur",
      title: { it: "Bur", de: "Bur" },
      lead: {
        it: "Una tecnica a terra: fissare il bacino, applicare pressione e ruotare.",
        de: "Eine Bodentechnik: Becken fixieren, Druck aufbauen und überdrehen.",
      },
      steps: [
        {
          step: 1,
          text: {
            it: "Avversario sul fianco, attaccante ad angolo retto: il ginocchio sinistro fissa la gamba, la destra tiene la cintura.",
            de: "Gegner in Seitenlage, Angreifer im rechten Winkel: Das linke Knie fixiert das Bein, die rechte Hand hält den Gurt.",
          },
          image: "/images/schwingen/p03-bur-1.webp",
          imageAlt: { it: "Bur, fase 1", de: "Bur, Schritt 1" },
        },
        {
          step: 2,
          text: {
            it: "La sinistra entra nell’apertura dei pantaloni e raggiunge la cintura; il bacino viene fissato saldamente.",
            de: "Die linke Hand greift durch den Hosenstoss bis zum Gurt; das Becken wird sicher blockiert.",
          },
          image: "/images/schwingen/p03-bur-2.webp",
          imageAlt: { it: "Bur, fase 2", de: "Bur, Schritt 2" },
        },
        {
          step: 3,
          text: {
            it: "Pressione della spalla destra sul petto e rotazione nelle prese fino al risultato.",
            de: "Druck der rechten Schulter auf die Brust und Drehung in die Griffe bis zum Resultat.",
          },
          image: "/images/schwingen/p03-bur-3.webp",
          imageAlt: { it: "Bur, fase 3", de: "Bur, Schritt 3" },
        },
      ],
    },
    {
      id: "combinazione",
      title: {
        it: "Combinazione Kurz-Übersprung",
        de: "Kombination Kurz-Übersprung",
      },
      lead: {
        it: "Quando la prima tecnica viene bloccata, il movimento può continuare in una seconda presa.",
        de: "Wird der erste Angriff abgewehrt, geht die Bewegung fliessend in einen zweiten Schwung über.",
      },
      steps: [
        {
          step: 1,
          text: {
            it: "Finta a sinistra per far rialzare l’avversario.",
            de: "Finte nach links, um den Gegner aufzurichten.",
          },
          image: "/images/schwingen/p03-combinazione-1.webp",
          imageAlt: { it: "Combinazione Kurz-Übersprung, fase 1", de: "Kombination Kurz-Übersprung, Schritt 1" },
        },
        {
          step: 2,
          text: {
            it: "Attacco Kurz; l’avversario reagisce con la parata di ginocchio.",
            de: "Kurz-Angriff; der Gegner reagiert mit der Knieabwehr.",
          },
          image: "/images/schwingen/p03-combinazione-2.webp",
          imageAlt: { it: "Combinazione Kurz-Übersprung, fase 2", de: "Kombination Kurz-Übersprung, Schritt 2" },
        },
        {
          step: 3,
          text: {
            it: "Posare dinamicamente l’avversario, ritirare la sinistra, ruotare il busto e portare il piede destro dietro il suo.",
            de: "Den Gegner dynamisch absetzen, die linke Hand lösen, den Oberkörper eindrehen und den rechten Fuss hinter seinen stellen.",
          },
          image: "/images/schwingen/p03-combinazione-3.webp",
          imageAlt: { it: "Combinazione Kurz-Übersprung, fase 3", de: "Kombination Kurz-Übersprung, Schritt 3" },
        },
        {
          step: 4,
          text: {
            it: "Controllare il braccio, girare la testa e proiettare a sinistra.",
            de: "Arm kontrollieren, Kopf drehen und nach links abwerfen.",
          },
          image: "/images/schwingen/p03-combinazione-4.webp",
          imageAlt: { it: "Combinazione Kurz-Übersprung, fase 4", de: "Kombination Kurz-Übersprung, Schritt 4" },
        },
      ],
    },
  ] satisfies TechniqueSequence[],
  videoArchive: {
    label: {
      it: "Archivio video ESV",
      de: "ESV-Videoarchiv",
    },
    title: {
      it: "Tutte le tecniche in video",
      de: "Alle Schwünge im Video",
    },
    body: {
      it: "Oltre alle sei sequenze illustrate in questa pagina, sul sito ufficiale dell’ESV sono raccolti i video dimostrativi di tutte le tecniche della lotta svizzera.",
      de: "Zusätzlich zu den sechs auf dieser Seite illustrierten Abläufen zeigt der ESV auf seiner offiziellen Website Demonstrationsvideos zu allen Schwüngen.",
    },
    cta: {
      it: "Guarda tutti i video su esv.ch",
      de: "Alle Videos auf esv.ch ansehen",
    },
  },
  gripChange: {
    title: { it: "La presa può cambiare", de: "Der Griff darf wechseln" },
    paragraphs: [
      {
        it: "Si parte con la destra dietro la cintura e la sinistra al risvolto. Durante l’azione si può lasciare e riprendere una mano per controllare il braccio, la parte superiore del braccio, la gamba o il ginocchio. Per una conclusione valida deve restare almeno una presa ai pantaloni.",
        de: "Gestartet wird rechts am Gurt und links am Hosenstoss. Während des Gangs darf eine Hand gelöst und neu angesetzt werden, um Arm, Oberarm, Bein oder Knie zu kontrollieren. Für ein gültiges Resultat muss mindestens eine Hand an den Schwinghosen bleiben.",
      },
      {
        it: "Le sequenze mostrano come una stessa posizione può trasformarsi in un attacco, una difesa o una combinazione.",
        de: "Die Abläufe zeigen, wie aus derselben Stellung ein Angriff, ein Konter oder eine Kombination entstehen kann.",
      },
    ],
    image: "/images/schwingen/p03-cambio-presa.webp",
    imageAlt: {
      it: "Cambio di presa durante un’azione di lotta svizzera",
      de: "Griffwechsel während einer Kampfaktion im Schwingen",
    },
  },
  bridge: {
    label: { it: "Difesa estrema", de: "Extreme Verteidigung" },
    title: { it: "Il ponte libero", de: "Die freie Brücke" },
    body: {
      it: "Testa e piedi sostengono il corpo per evitare il contatto valido delle scapole. Per sicurezza l’arbitro può interrompere la posizione e assegnare la sconfitta.",
      de: "Kopf und Füsse stützen den Körper, um den gültigen Schulterblattkontakt zu verhindern. Aus Sicherheitsgründen kann der Kampfrichter die Position abbrechen und die Niederlage aussprechen.",
    },
    images: [
      {
        src: "/images/schwingen/p03-ponte-1.webp",
        alt: { it: "Difesa nel ponte libero, vista 1", de: "Verteidigung in der freien Brücke, Ansicht 1" },
      },
      {
        src: "/images/schwingen/p03-ponte-2.webp",
        alt: { it: "Difesa nel ponte libero, vista 2", de: "Verteidigung in der freien Brücke, Ansicht 2" },
      },
    ],
  },
  safetyNote: {
    it: "Imparare in sicurezza. Le fotografie spiegano la forma generale, ma le tecniche vanno praticate soltanto con un monitore qualificato.",
    de: "Sicher lernen: Die Fotografien veranschaulichen den Ablauf, doch die Techniken dürfen nur unter Anleitung eines ausgebildeten Leiters geübt werden.",
  },
};
