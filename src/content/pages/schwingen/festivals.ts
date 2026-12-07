import type { FestivalItem } from "./types";

export const festivalsContent = {
  intro: {
    it: "Ogni festa è un incontro fra sport, territorio e tradizione. Cambiano le arene e i protagonisti, ma al centro resta il confronto nella segatura.",
    de: "Jedes Schwingfest verbindet Sport, Region und Tradition. Arenen und Gesichter wechseln, doch im Mittelpunkt bleibt der Zweikampf im Sägemehl.",
  },
  dayFlow: {
    label: { it: "Come si svolge una gara", de: "Ablauf eines Schwingfests" },
    title: {
      it: "Una gara comprende normalmente sei incontri.",
      de: "Ein Schwingfest umfasst in der Regel sechs Gänge.",
    },
    intro: {
      it: "La commissione degli abbinamenti sceglie gli avversari durante la giornata, mettendo a confronto lottatori con punteggi e risultati simili.",
      de: "Das Einteilungsgericht stellt die Paarungen im Verlauf des Tages zusammen und teilt Schwinger mit ähnlicher Punktzahl gegeneinander ein.",
    },
    phases: [
      {
        title: { it: "Fase iniziale (1°-2° incontro)", de: "Anschwingen (1.-2. Gang)" },
        body: {
          it: "I primi due incontri aprono la gara.",
          de: "Die ersten beiden Gänge eröffnen den Wettkampf.",
        },
      },
      {
        title: { it: "Fase di selezione (3°-4° incontro)", de: "Ausschwingen (3.-4. Gang)" },
        body: {
          it: "Il terzo e il quarto incontro determinano l’accesso alla fase conclusiva.",
          de: "Der dritte und vierte Gang entscheiden über den Ausstich.",
        },
      },
      {
        title: { it: "Fase conclusiva (5°-6° incontro)", de: "Ausstich (5.-6. Gang)" },
        body: {
          it: "Dopo il quarto incontro, chi ha abbastanza punti accede al quinto e al sesto. Generalmente occorre almeno una vittoria con buoni punteggi.",
          de: "Nach dem vierten Gang erreichen die punktbesten Schwinger den fünften und sechsten Gang. In der Regel braucht es mindestens einen Sieg mit guten Noten.",
        },
      },
    ],
    finalNote: {
      it: "Dopo il quinto incontro, i due meglio classificati disputano l’incontro finale (Schlussgang). La finale non è a eliminazione diretta: se termina in parità, un altro lottatore può vincere la festa grazie al totale dei punti.",
      de: "Nach dem fünften Gang bestreiten die beiden Punktbesten den Schlussgang. Dieser ist kein K.-o.-System: Endet er gestellt, kann ein anderer Schwinger dank der höheren Gesamtpunktzahl das Fest gewinnen.",
    },
    categoriesTitle: { it: "Le categorie", de: "Die Kategorien" },
    categoriesBody: {
      it: "Non esistono categorie di peso. I giovani, tra i 6 e i 15 anni, gareggiano per età; dai 16 anni si entra negli attivi.",
      de: "Es gibt keine Gewichtsklassen. Jungschwinger zwischen 6 und 15 Jahren starten nach Jahrgängen; ab 16 Jahren schwingt man bei den Aktiven.",
    },
  },
  awards: {
    label: { it: "Il rametto e la corona", de: "Zweig und Kranz" },
    title: {
      it: "Due distinzioni che segnano il percorso di un lottatore.",
      de: "Zwei Auszeichnungen, die den Weg eines Schwingers prägen.",
    },
    items: [
      {
        title: { it: "Il rametto · Zweig", de: "Der Zweig" },
        body: {
          it: "Premia i migliori giovani, generalmente il 30-40% dei partecipanti. Il primo rametto è un traguardo speciale nel loro percorso.",
          de: "Auszeichnung für die besten Jungschwinger, in der Regel 30 bis 40 % der Teilnehmenden. Der erste Zweig ist ein besonderer Meilenstein.",
        },
        image: "/images/schwingen/p05-zweig.webp",
        imageAlt: {
          it: "Rametto di quercia (Zweig), distinzione per i giovani lottatori",
          de: "Eichenzweig, Auszeichnung für Jungschwinger",
        },
      },
      {
        title: { it: "La corona · Kranz", de: "Der Kranz" },
        body: {
          it: "È la distinzione degli attivi, assegnata a circa il 15-18% dei partecipanti. Chi la conquista diventa un lottatore coronato (Kranzschwinger).",
          de: "Die Auszeichnung der Aktiven, vergeben an rund 15 bis 18 % der Teilnehmenden. Wer sie gewinnt, trägt den Titel Kranzschwinger.",
        },
        image: "/images/schwingen/p05-corona.webp",
        imageAlt: {
          it: "Corona di foglie di quercia (Kranz) della lotta svizzera",
          de: "Schwingerkranz aus Eichenlaub",
        },
      },
    ],
  },
  levelsHeading: {
    it: "Le feste, dal club alla montagna",
    de: "Die Schwingfeste, vom Klub bis auf den Berg",
  },
  levels: [
    {
      label: { it: "Feste senza corona", de: "Feste ohne Kranz" },
      title: { it: "Feste di rango", de: "Rangschwingfeste" },
      body: [
        {
          it: "Molti club organizzano una propria festa: di sezione, al coperto o riservata ai non coronati. Non si assegnano corone: conta il piazzamento.",
          de: "Viele Klubs organisieren eigene Anlässe: Klub-, Hallen- oder Nichtkranzerfeste. Es werden keine Kränze vergeben; im Vordergrund steht die Rangliste.",
        },
      ],
      image: "/images/schwingen/p05-festa-indoor.webp",
      imageAlt: {
        it: "Festa indoor di lotta svizzera a Langenthal",
        de: "Hallenschwingfest in Langenthal",
      },
    },
    {
      label: { it: "Livello cantonale", de: "Kantonale Ebene" },
      title: { it: "Feste cantonali", de: "Kantonalschwingfeste" },
      body: [
        {
          it: "Si svolgono solitamente ogni anno; in Ticino ogni tre anni e nel Giura ogni due. Partecipano anche lottatori degli altri cantoni della stessa associazione regionale.",
          de: "Sie finden meist jährlich statt, im Tessin alle drei Jahre und im Jura alle zwei Jahre. Teilnahmeberechtigt sind auch Schwinger aus anderen Kantonen desselben Teilverbands.",
        },
      ],
      image: "/images/schwingen/p05-biasca-cantonale.webp",
      imageAlt: {
        it: "Seconda Festa Cantonale Ticinese di lotta svizzera a Biasca",
        de: "Zweites Tessiner Kantonalschwingfest in Biasca",
      },
    },
    {
      label: { it: "Livello regionale", de: "Teilverbandsebene" },
      title: { it: "Feste regionali", de: "Teilverbandsfeste" },
      body: [
        {
          it: "Le cinque associazioni regionali organizzano ogni anno la propria festa. Ogni cantone invia i suoi migliori lottatori; solitamente vengono invitati anche due ospiti da ciascuna delle altre quattro associazioni regionali.",
          de: "Die fünf Teilverbände richten jedes Jahr ihr eigenes Teilverbandsfest aus. Jeder Kanton entsendet seine besten Schwinger; zudem werden meist je zwei Gäste aus den übrigen vier Teilverbänden eingeladen.",
        },
      ],
      image: "/images/schwingen/p05-berna-burgdorf.webp",
      imageAlt: {
        it: "Festa regionale bernese a Burgdorf",
        de: "Bernisch-Kantonales Schwingfest in Burgdorf",
      },
    },
    {
      label: { it: "Sei classiche alpine", de: "Sechs alpine Klassiker" },
      title: { it: "Feste di montagna", de: "Bergkranzfeste" },
      body: [
        {
          it: "Brünig, Rigi, Stoos, Schwarzsee, Weissenstein e Schwägalp assegnano la corona di montagna. Riuniscono lottatori provenienti da un massimo di tre associazioni regionali.",
          de: "Brünig, Rigi, Stoos, Schwarzsee, Weissenstein und Schwägalp vergeben den begehrten Bergkranz. Es starten Schwinger aus maximal drei Teilverbänden.",
        },
      ],
      image: "/images/schwingen/p05-rigi-staffel.webp",
      imageAlt: {
        it: "Festa di montagna sul Rigi Staffel",
        de: "Rigi-Schwinget auf Rigi Staffel",
      },
    },
  ] satisfies FestivalItem[],
  federal: {
    label: {
      it: "I tre appuntamenti di carattere federale",
      de: "Die drei Feste mit eidgenössischem Charakter",
    },
    title: {
      it: "Le grandi feste che riuniscono l’élite della lotta svizzera.",
      de: "Die grossen Höhepunkte der Schweizer Schwingerelite.",
    },
    items: [
      {
        label: { it: "Ogni tre anni", de: "Alle drei Jahre" },
        title: {
          it: "Festa federale di lotta svizzera e dei giochi alpestri · ESAF",
          de: "Eidgenössisches Schwing- und Älplerfest · ESAF",
        },
        body: [
          {
            it: "È l’appuntamento più prestigioso e l’unico con otto incontri. Dopo il settimo, i due migliori si affrontano nella finalissima: il vincitore diventa re della lotta svizzera, un titolo che conserva per tutta la vita.",
            de: "Das bedeutendste Fest und das einzige mit acht Gängen. Nach dem siebten Gang treten die beiden Punktbesten im Schlussgang gegeneinander an: Der Sieger wird Schwingerkönig, ein Titel auf Lebenszeit.",
          },
          {
            it: "I migliori classificati ricevono la corona federale, il riconoscimento più alto dopo il titolo di re. Nel 2025 si sono sfidati 274 lottatori selezionati dalle cinque associazioni regionali, davanti a 56’500 spettatori nell’arena e a circa 350’000 visitatori durante i tre giorni.",
            de: "Die besten Klassierten erhalten den Eidgenössischen Kranz, die höchste Auszeichnung nach dem Königstitel. 2025 massen sich 274 selektionierte Schwinger aus den fünf Teilverbänden vor 56’500 Zuschauern in der Arena und rund 350’000 Besuchern an den drei Tagen.",
          },
        ],
        image: "/images/schwingen/p05-esaf-2025.webp",
        imageAlt: {
          it: "Arena della Festa federale ESAF 2025",
          de: "Arena des Eidgenössischen Schwing- und Älplerfests ESAF 2025",
        },
      },
      {
        label: { it: "Ogni sei anni", de: "Alle sechs Jahre" },
        title: { it: "Festa di Unspunnen", de: "Unspunnen-Schwinget" },
        body: [
          {
            it: "Legata alla festa storica del 1805, riunisce circa 120 fra i migliori lottatori svizzeri. Non assegna corone: il prestigio è nella vittoria e nell’albo d’oro.",
            de: "In der Tradition des historischen Fests von 1805 vereint der Unspunnen-Schwinget rund 120 der besten Schwinger des Landes. Es werden keine Kränze vergeben: Das Prestige liegt im Festsieg.",
          },
        ],
        image: "/images/schwingen/p05-unspunnen-2017.webp",
        imageAlt: {
          it: "Festa di Unspunnen 2017",
          de: "Unspunnen-Schwinget 2017",
        },
      },
      {
        label: { it: "Ogni sei anni", de: "Alle sechs Jahre" },
        title: { it: "Festa di Kilchberg", de: "Kilchberger Schwinget" },
        body: [
          {
            it: "Soltanto i 60 migliori lottatori ricevono l’invito. La tradizione, sostenuta dalla Fondazione Huber-Fonds, ringrazia il lavoro di funzionari e volontari dei 133 club e delle associazioni mantello. I circa 10’000 biglietti vengono assegnati direttamente alle associazioni: non esiste vendita pubblica.",
            de: "Nur die 60 besten Schwinger erhalten eine Einladung. Das vom Huber-Fonds getragene Fest dankt Funktionären und Freiwilligen der 133 Klubs und Verbände. Die rund 10’000 Tickets werden direkt über die Verbände vergeben; einen freien Vorverkauf gibt es nicht.",
          },
        ],
        image: "/images/schwingen/p05-kilchberg-originale.webp",
        imageAlt: {
          it: "Kilchberger Schwinget",
          de: "Kilchberger Schwinget",
        },
      },
    ] satisfies FestivalItem[],
    recordTitle: { it: "Un traguardo unico", de: "Ein einzigartiger Meilenstein" },
    recordBody: {
      it: "Christian Stucki è l’unico lottatore ad avere vinto tutte e tre le feste di carattere federale: ESAF, Unspunnen e Kilchberg.",
      de: "Christian Stucki ist der einzige Schwinger, der alle drei Feste mit eidgenössischem Charakter gewonnen hat: ESAF, Unspunnen und Kilchberg.",
    },
    liveSeason: {
      label: {
        it: "Segui la stagione dal vivo",
        de: "Die Saison live verfolgen",
      },
      body: {
        it: "Calendari ufficiali delle feste svizzere e aggiornamenti sulle gare dei lottatori ticinesi.",
        de: "Offizielle Schwingfest-Kalender und Neuigkeiten zu den Wettkämpfen der Tessiner Schwinger.",
      },
      esvCalendarLabel: {
        it: "Calendario ESV",
        de: "ESV-Kalender",
      },
      isvFestivalsLabel: {
        it: "Feste ISV",
        de: "ISV-Feste",
      },
    },
  },
};
