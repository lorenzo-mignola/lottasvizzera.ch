import type { RuleCard, ScoreRow } from "./types";

export const rulesContent = {
  intro: {
    it: "Due lottatori, robusti pantaloni di lino e un cerchio di segatura: ogni dettaglio serve a rendere il confronto tecnico, leggibile e sicuro.",
    de: "Zwei Schwinger, robuste Zwilchhosen und ein Sägemehlring: Jedes Detail dient einem technischen, klaren und sicheren Zweikampf.",
  },
  basics: [
    {
      label: { it: "Obiettivo", de: "Ziel" },
      title: {
        it: "Portare l’avversario sulla schiena",
        de: "Den Gegner auf den Rücken legen",
      },
      body: {
        it: "Si vince quando la schiena, interamente o fino al centro di entrambe le scapole, tocca la segatura dentro il cerchio. Per una conclusione valida deve restare almeno una presa ai pantaloni da lotta, le Schwinghosen.",
        de: "Ein Gang ist gewonnen, wenn der Rücken vollständig oder mindestens bis zur Mitte beider Schulterblätter im Ring das Sägemehl berührt. Für ein gültiges Resultat muss mindestens eine Hand an den Schwinghosen bleiben.",
      },
      image: "/images/schwingen/p06-gara.webp",
      imageAlt: {
        it: "Due lottatori impegnati in un incontro nel cerchio di segatura",
        de: "Zwei Schwinger im Zweikampf im Sägemehlring",
      },
    },
    {
      label: { it: "Schwinghosen", de: "Schwinghosen" },
      title: {
        it: "I pantaloni sono la presa",
        de: "Die Hosen geben den Griff",
      },
      body: {
        it: "I pantaloni da lotta sono realizzati in robusto tessuto diagonale di lino, con rinforzi in cuoio nei punti più sollecitati. Si indossano sopra gli abiti: cintura e risvolti offrono a entrambi i lottatori prese salde.",
        de: "Die Schwinghosen bestehen aus robustem Zwilchstoff mit Lederverstärkungen an den stark belasteten Stellen. Sie werden über der Kleidung getragen: Gurt und Hosenstoss bieten beiden Schwingern sicheren Halt.",
      },
      image: "/images/schwingen/p02-schwinghosen.webp",
      imageAlt: {
        it: "Pantaloni da lotta svizzera in tessuto di lino (Schwinghosen)",
        de: "Schwinghosen aus robustem Zwilchstoff",
      },
    },
    {
      label: { it: "Campo", de: "Schwingplatz" },
      title: {
        it: "Il cerchio di segatura",
        de: "Der Sägemehlring",
      },
      body: {
        it: "Alle feste con corona il cerchio misura 12 m di diametro: almeno 15 cm di segatura rullata, pari a circa 23 m³ prima di compattarla. Si usa segatura di abete non troppo vecchia, setacciata, depolverata e bagnata: assorbe le cadute e riduce gli infortuni.",
        de: "An Kranzfesten misst der Ring 12 m im Durchmesser mit mindestens 15 cm gewalztem Sägemehl (rund 23 m³ vor dem Verdichten). Verwendet wird gesiebtes, entstaubtes und angefeuchtetes Tannen-Sägemehl: Es dämpft Stürze und senkt das Verletzungsrisiko.",
      },
      image: "/images/schwingen/p02-cerchio-segatura.webp",
      imageAlt: {
        it: "Cerchio di segatura di 12 metri di diametro",
        de: "Sägemehlring mit 12 Metern Durchmesser",
      },
    },
    {
      label: { it: "Abbigliamento", de: "Bekleidung" },
      title: {
        it: "Due tradizioni, stesso sport",
        de: "Zwei Traditionen, ein Sport",
      },
      body: {
        it: "Il lottatore alpigiano (Sennenschwinger) porta camicia e pantaloni scuri. Il ginnasta (Turnerschwinger), membro di una società di ginnastica, indossa maglia e pantaloni bianchi. Le regole sono identiche.",
        de: "Der Sennenschwinger trägt ein farbiges Hemd und dunkle Hosen. Der Turnerschwinger, Mitglied eines Turnvereins, tritt in weissem Leibchen und weissen Hosen an. Die Regeln sind für beide identisch.",
      },
      image: "/images/schwingen/p02-abbigliamento.webp",
      imageAlt: {
        it: "Confronto fra abbigliamento del Sennenschwinger e del Turnerschwinger",
        de: "Bekleidung von Sennenschwinger und Turnerschwinger",
      },
    },
  ] satisfies RuleCard[],
  startingGrip: {
    label: { it: "La presa iniziale", de: "Der Anfangsgriff" },
    title: { it: "Tre momenti prima del via.", de: "Drei Schritte vor dem Start." },
    steps: [
      {
        step: 1,
        title: { it: "Controllo e saluto", de: "Kontrolle und Handschlag" },
        body: {
          it: "Prima del saluto l’arbitro controlla i pantaloni: la cintura deve offrire una presa sicura e non essere troppo larga o troppo stretta. I lottatori si salutano sempre con una stretta di mano.",
          de: "Vor dem Handschlag prüft der Kampfrichter die Hosen: Der Gurt muss einen sicheren Griff bieten — weder zu weit noch zu eng. Die Schwinger begrüssen sich immer mit einem Handschlag.",
        },
        image: "/images/schwingen/p02-presa-1.webp",
        imageAlt: {
          it: "Saluto con stretta di mano prima dell’inizio dell’incontro",
          de: "Handschlag vor Beginn des Gangs",
        },
      },
      {
        step: 2,
        title: { it: "La mano destra", de: "Die rechte Hand" },
        body: {
          it: "La mano destra passa sotto il braccio dell’avversario e afferra la cintura nella parte posteriore. La presa deve restare ben chiusa sul tessuto dei pantaloni.",
          de: "Die rechte Hand greift unter dem Arm des Gegners hindurch hinten an den Gurt. Der Griff muss geschlossen am Hosenstoff anliegen.",
        },
        image: "/images/schwingen/p02-presa-2.webp",
        imageAlt: {
          it: "Presa della mano destra dietro la cintura dei pantaloni",
          de: "Griff der rechten Hand hinten an den Hosengurt",
        },
      },
      {
        step: 3,
        title: { it: "Posizione iniziale", de: "Ausgangsstellung" },
        body: {
          it: "La sinistra afferra il risvolto in basso sulla gamba destra dell’avversario. Entrambi fanno due passi indietro e si dispongono spalla contro spalla, con la propria destra a sinistra della mano destra avversaria. Quando sono pronti, l’arbitro dà il via.",
          de: "Die linke Hand fasst den Hosenstoss am rechten Bein des Gegners. Beide treten zwei Schritte zurück und stellen sich Schulter an Schulter auf. Sobald beide bereit sind, gibt der Kampfrichter den Gang frei.",
        },
        image: "/images/schwingen/p02-presa-3.webp",
        imageAlt: {
          it: "Posizione iniziale spalla contro spalla prima del via",
          de: "Ausgangsstellung Schulter an Schulter vor dem Start",
        },
      },
    ],
  },
  bout: {
    label: { it: "Il combattimento", de: "Der Gang" },
    title: {
      it: "Un incontro dura fino a sei minuti.",
      de: "Ein Gang dauert bis zu sechs Minuten.",
    },
    intro: {
      it: "L’arbitro controlla la presa iniziale e dà il via. Tutela la continuità e la sicurezza dell’incontro e interrompe il combattimento dicendo «Stop»:",
      de: "Der Kampfrichter prüft den Anfangsgriff und gibt den Gang frei. Er achtet auf einen fairen und sicheren Ablauf und unterbricht den Gang mit «Stopp»:",
    },
    stopReasons: [
      {
        it: "se entrambi i lottatori lasciano la presa ai pantaloni: si ricomincia dalla presa iniziale;",
        de: "wenn beide Schwinger den Griff an den Hosen lösen: Der Gang startet neu aus dem Anfangsgriff;",
      },
      {
        it: "se i lottatori escono dal cerchio: si torna al centro e alla presa iniziale;",
        de: "wenn die Schwinger den Ring verlassen: Es wird in der Mitte neu angesetzt;",
      },
      {
        it: "se una tecnica d’attacco esercita pressione sulla gola;",
        de: "wenn eine Angriffstechnik Druck auf den Hals ausübt;",
      },
      {
        it: "se chi si difende resta nel ponte sospeso: dopo alcuni secondi può essere dichiarato sconfitto per sicurezza.",
        de: "wenn der Verteidiger in der freien Brücke verharrt: Nach einigen Sekunden kann er aus Sicherheitsgründen als geschlagen erklärt werden.",
      },
    ],
    closingNote: {
      it: "Alla fine i lottatori si stringono nuovamente la mano. Il vincitore deve pulire la segatura dalla schiena dell’avversario sconfitto: è un gesto obbligatorio di rispetto.",
      de: "Am Ende reichen sich die Schwinger erneut die Hand. Der Sieger wischt dem unterlegenen Gegner das Sägemehl vom Rücken — eine verbindliche Geste des Respekts.",
    },
  },
  scoring: {
    label: { it: "Il punteggio", de: "Die Notengebung" },
    title: {
      it: "Ogni incontro riceve un segno ufficiale e una nota a quarti di punto.",
      de: "Jeder Gang erhält ein Resultatzeichen und eine Note in Viertelpunkten.",
    },
    legend: {
      it: "+ per la vittoria, − per il pareggio (Gestellter) e 0 per la sconfitta.",
      de: "+ für den Sieg, − für einen Gestellten (Unentschieden) und 0 für eine Niederlage.",
    },
    columns: {
      score: { it: "Nota", de: "Note" },
      result: { it: "Esito", de: "Wertung" },
      description: { it: "Significato", de: "Bedeutung" },
    },
    rows: [
      {
        score: "10.00",
        symbol: "+",
        label: { it: "Vittoria perfetta", de: "Plattwurf (Maximalnote)" },
        description: {
          it: "Conclusione diretta da in piedi sulla schiena.",
          de: "Direkter, sauberer Wurf aus dem Stand auf den Rücken.",
        },
      },
      {
        score: "9.75",
        symbol: "+",
        label: { it: "Vittoria", de: "Sieg" },
        description: {
          it: "Conclusione dopo continuazione o pressione a terra.",
          de: "Entscheidung durch Nachdrücken oder Bodenarbeit.",
        },
      },
      {
        score: "9.00",
        symbol: "−",
        label: { it: "Pareggio eccezionale", de: "Starker Gestellter" },
        description: {
          it: "Incontro molto offensivo e tecnicamente elevato.",
          de: "Sehr offensiver und technisch hochstehender Gang.",
        },
      },
      {
        score: "8.75",
        symbol: "−",
        label: { it: "Pareggio", de: "Gestellter" },
        description: {
          it: "Nessun risultato valido entro il tempo.",
          de: "Kein gültiges Resultat innerhalb der Kampfzeit.",
        },
      },
      {
        score: "8.75",
        symbol: "0",
        label: { it: "Sconfitta eccezionale", de: "Gute Niederlage" },
        description: {
          it: "Prestazione superiore alla media.",
          de: "Überdurchschnittliche Gegenwehr trotz Niederlage.",
        },
      },
      {
        score: "8.50",
        symbol: "0",
        label: { it: "Sconfitta", de: "Niederlage" },
        description: {
          it: "Nota ordinaria del lottatore battuto.",
          de: "Ordentliche Note für den unterlegenen Schwinger.",
        },
      },
    ] satisfies ScoreRow[],
    penaltyTitle: { it: "La penalizzazione", de: "Verwarnung und Punktabzug" },
    penaltyBody: {
      it: "Pantaloni troppo larghi rendono difficile la presa dell’avversario; troppo stretti impediscono di inserire bene la mano e possono provocare dolore. L’arbitro dà un avvertimento: alla seconda infrazione nella giornata vengono sottratti 0,25 punti.",
      de: "Zu weite Hosen erschweren dem Gegner den Griff; zu enge Hosen verhindern ein sauberes Zugreifen und können schmerzhaft sein. Der Kampfrichter spricht eine Verwarnung aus — beim zweiten Verstoss am selben Tag werden 0,25 Punkte abgezogen.",
    },
  },
  backContact: {
    label: { it: "Quando la schiena è a terra?", de: "Wann gilt der Rückenkontakt?" },
    title: {
      it: "Le quattro zone di contatto valido.",
      de: "Die vier gültigen Kontaktzonen.",
    },
    body: {
      it: "Le quattro immagini illustrano le zone di contatto a seconda della direzione della caduta. Il contatto valido delle scapole deve avvenire all’interno del cerchio di segatura.",
      de: "Die vier Darstellungen zeigen die gültigen Kontaktzonen je nach Fallrichtung. Der gültige Kontakt beider Schulterblätter muss innerhalb des Sägemehlrings erfolgen.",
    },
    items: [
      {
        label: { it: "Dalla nuca", de: "Über den Nacken" },
        image: "/images/schwingen/p02-schiena-nuca.webp",
      },
      {
        label: { it: "Dal bacino", de: "Über das Becken" },
        image: "/images/schwingen/p02-schiena-bacino.webp",
      },
      {
        label: { it: "Dalla spalla sinistra", de: "Über die linke Schulter" },
        image: "/images/schwingen/p02-schiena-sinistra.webp",
      },
      {
        label: { it: "Dalla spalla destra", de: "Über die rechte Schulter" },
        image: "/images/schwingen/p02-schiena-destra.webp",
      },
    ],
  },
};
