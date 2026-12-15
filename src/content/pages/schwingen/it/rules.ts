import type { RulesContent } from "../types";
import { schwingenMedia } from "../media";

const { backContact, basics, scores, startingGrip } = schwingenMedia.rules;

export const rulesIt = {
  intro: "Due lottatori, robusti pantaloni di lino e un cerchio di segatura: ogni dettaglio serve a rendere il confronto tecnico, leggibile e sicuro.",
  basics: [
    {
      label: "Obiettivo",
      title: "Portare l’avversario sulla schiena",
      body: "Si vince quando la schiena, interamente o fino al centro di entrambe le scapole, tocca la segatura dentro il cerchio. Per una conclusione valida deve restare almeno una presa ai pantaloni da lotta, le Schwinghosen.",
      image: basics.goal,
      imageAlt: "Due lottatori impegnati in un incontro nel cerchio di segatura",
    },
    {
      label: "Schwinghosen",
      title: "I pantaloni sono la presa",
      body: "I pantaloni da lotta sono realizzati in robusto tessuto diagonale di lino, con rinforzi in cuoio nei punti più sollecitati. Si indossano sopra gli abiti: cintura e risvolti offrono a entrambi i lottatori prese salde.",
      image: basics.schwinghosen,
      imageAlt: "Pantaloni da lotta svizzera in tessuto di lino (Schwinghosen)",
    },
    {
      label: "Campo",
      title: "Il cerchio di segatura",
      body: "Alle feste con corona il cerchio misura 12 m di diametro: almeno 15 cm di segatura rullata, pari a circa 23 m³ prima di compattarla. Si usa segatura di abete non troppo vecchia, setacciata, depolverata e bagnata: assorbe le cadute e riduce gli infortuni.",
      image: basics.ring,
      imageAlt: "Cerchio di segatura di 12 metri di diametro",
    },
    {
      label: "Abbigliamento",
      title: "Due tradizioni, stesso sport",
      body: "Il lottatore alpigiano (Sennenschwinger) porta camicia e pantaloni scuri. Il ginnasta (Turnerschwinger), membro di una società di ginnastica, indossa maglia e pantaloni bianchi. Le regole sono identiche.",
      image: basics.clothing,
      imageAlt: "Confronto fra abbigliamento del Sennenschwinger e del Turnerschwinger",
    },
  ],
  startingGrip: {
    label: "La presa iniziale",
    title: "Tre momenti prima del via.",
    steps: [
      {
        step: 1,
        title: "Controllo e saluto",
        body: "Prima del saluto l’arbitro controlla i pantaloni: la cintura deve offrire una presa sicura e non essere troppo larga o troppo stretta. I lottatori si salutano sempre con una stretta di mano.",
        image: startingGrip.step1,
        imageAlt: "Saluto con stretta di mano prima dell’inizio dell’incontro",
      },
      {
        step: 2,
        title: "La mano destra",
        body: "La mano destra passa sotto il braccio dell’avversario e afferra la cintura nella parte posteriore. La presa deve restare ben chiusa sul tessuto dei pantaloni.",
        image: startingGrip.step2,
        imageAlt: "Presa della mano destra dietro la cintura dei pantaloni",
      },
      {
        step: 3,
        title: "Posizione iniziale",
        body: "La sinistra afferra il risvolto in basso sulla gamba destra dell’avversario. Entrambi fanno due passi indietro e si dispongono spalla contro spalla, con la propria destra a sinistra della mano destra avversaria. Quando sono pronti, l’arbitro dà il via.",
        image: startingGrip.step3,
        imageAlt: "Posizione iniziale spalla contro spalla prima del via",
      },
    ],
  },
  bout: {
    label: "Il combattimento",
    title: "Un incontro dura fino a sei minuti.",
    intro: "L’arbitro controlla la presa iniziale e dà il via. Tutela la continuità e la sicurezza dell’incontro e interrompe il combattimento dicendo «Stop»:",
    stopReasons: [
      "se entrambi i lottatori lasciano la presa ai pantaloni: si ricomincia dalla presa iniziale;",
      "se i lottatori escono dal cerchio: si torna al centro e alla presa iniziale;",
      "se una tecnica d’attacco esercita pressione sulla gola;",
      "se chi si difende resta nel ponte sospeso: dopo alcuni secondi può essere dichiarato sconfitto per sicurezza.",
    ],
    closingNote: "Alla fine i lottatori si stringono nuovamente la mano. Il vincitore deve pulire la segatura dalla schiena dell’avversario sconfitto: è un gesto obbligatorio di rispetto.",
  },
  scoring: {
    label: "Il punteggio",
    title: "Ogni incontro riceve un segno ufficiale e una nota a quarti di punto.",
    legend: "+ per la vittoria, − per il pareggio (Gestellter) e 0 per la sconfitta.",
    columns: {
      score: "Nota",
      result: "Esito",
      description: "Significato",
    },
    rows: [
      {
        ...scores.perfectWin,
        label: "Vittoria perfetta",
        description: "Conclusione diretta da in piedi sulla schiena.",
      },
      {
        ...scores.win,
        label: "Vittoria",
        description: "Conclusione dopo continuazione o pressione a terra.",
      },
      {
        ...scores.strongDraw,
        label: "Pareggio eccezionale",
        description: "Incontro molto offensivo e tecnicamente elevato.",
      },
      {
        ...scores.draw,
        label: "Pareggio",
        description: "Nessun risultato valido entro il tempo.",
      },
      {
        ...scores.goodLoss,
        label: "Sconfitta eccezionale",
        description: "Prestazione superiore alla media.",
      },
      {
        ...scores.loss,
        label: "Sconfitta",
        description: "Nota ordinaria del lottatore battuto.",
      },
    ],
    penaltyTitle: "La penalizzazione",
    penaltyBody: "Pantaloni troppo larghi rendono difficile la presa dell’avversario; troppo stretti impediscono di inserire bene la mano e possono provocare dolore. L’arbitro dà un avvertimento: alla seconda infrazione nella giornata vengono sottratti 0,25 punti.",
  },
  backContact: {
    label: "Quando la schiena è a terra?",
    title: "Le quattro zone di contatto valido.",
    body: "Le quattro immagini illustrano le zone di contatto a seconda della direzione della caduta. Il contatto valido delle scapole deve avvenire all’interno del cerchio di segatura.",
    items: [
      {
        label: "Dalla nuca",
        image: backContact.nape,
      },
      {
        label: "Dal bacino",
        image: backContact.pelvis,
      },
      {
        label: "Dalla spalla sinistra",
        image: backContact.leftShoulder,
      },
      {
        label: "Dalla spalla destra",
        image: backContact.rightShoulder,
      },
    ],
  },
} satisfies RulesContent;
