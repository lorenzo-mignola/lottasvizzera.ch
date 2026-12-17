import type { RulesContent } from "../types";
import { schwingenMedia } from "../media";

const { backContact, basics, scores, startingGrip } = schwingenMedia.rules;

export const rulesIt = {
  intro: "Due lottatori, pantaloni di tela robusta (Zwilchhosen) e un cerchio di segatura: ogni dettaglio serve a rendere il confronto tecnico, leggibile e sicuro.",
  basics: [
    {
      label: "Obiettivo",
      title: "Portare l’avversario sulla schiena",
      body: "Si vince quando la schiena, interamente o fino al centro di entrambe le scapole, tocca contemporaneamente la segatura dentro il cerchio. Per una conclusione valida deve restare almeno una presa sui pantaloni da lotta.",
      image: basics.goal,
      imageAlt: "Due lottatori impegnati in un incontro nel cerchio di segatura",
    },
    {
      label: "Pantaloni da lotta",
      title: "I pantaloni sono la presa",
      body: "I pantaloni da lotta (in tedesco Zwilchhosen) sono realizzati in robusta tela a trama diagonale (traliccio, Zwilch), con cintura in cuoio e risvolti arrotolati alle gambe. Si indossano sopra gli abiti e offrono a entrambi i lottatori prese salde.",
      image: basics.schwinghosen,
      imageAlt: "Pantaloni da lotta svizzera in robusta tela con cintura in cuoio",
    },
    {
      label: "Campo",
      title: "Il cerchio di segatura",
      body: "Alle feste con corona il cerchio misura 12 m di diametro (14 m alle feste federali), con almeno 15 cm di segatura rullata. La segatura di abete setacciata, depolverata e inumidita assorbe le cadute e riduce gli infortuni.",
      image: basics.ring,
      imageAlt: "Cerchio di segatura di 12 metri di diametro",
    },
    {
      label: "Abbigliamento",
      title: "Due tradizioni, stesso sport",
      body: "Il lottatore alpigiano (Sennenschwinger) porta una camicia resistente e colorata (non sgargiante) e pantaloni lunghi scuri; il ginnasta (Turnerschwinger) indossa maglia bianca a maniche corte e pantaloni lunghi bianchi. Nelle feste con corona e federali, chi viene prima in ordine alfabetico porta pantaloni da lotta chiari, l’avversario marroni.",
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
        body: "I giudici verificano abbigliamento e pantaloni da lotta: cintura chiusa aderente e risvolti ben arrotolati. Prima di ogni incontro i lottatori si salutano sempre con una stretta di mano.",
        image: startingGrip.step1,
        imageAlt: "Saluto con stretta di mano prima dell’inizio dell’incontro",
      },
      {
        step: 2,
        title: "La mano destra",
        body: "Da in piedi, la mano destra afferra con l’intera mano la cintura dietro la schiena dell’avversario. Poi entrambi indietreggiano.",
        image: startingGrip.step2,
        imageAlt: "Presa della mano destra dietro la cintura dei pantaloni da lotta",
      },
      {
        step: 3,
        title: "Posizione iniziale",
        body: "La mano sinistra afferra dal basso il risvolto arrotolato sulla gamba destra dell’avversario. Entrambi assumono la stessa posizione di partenza e il giudice di campo apre l’incontro dicendo «Gut».",
        image: startingGrip.step3,
        imageAlt: "Posizione iniziale spalla contro spalla prima del via",
      },
    ],
  },
  bout: {
    label: "Il combattimento",
    title: "Un incontro dura almeno cinque minuti.",
    intro: "Tre giudici sorvegliano ogni cerchio: un giudice di campo (Platzkampfrichter) e due giudici di tavolo. Gli incontri durano almeno cinque minuti per gli attivi (quattro per i giovani; lo Schlussgang di norma 8–12 minuti). Il giudice di campo apre con «Gut», chiude con «Gut» (risultato) o «Fertig» (pareggio) e interrompe dicendo «Halt»:",
    stopReasons: [
      "se nessuno dei due lottatori mantiene una presa sui pantaloni da lotta: si riparte dalla presa iniziale;",
      "se i lottatori raggiungono il bordo del cerchio in piedi o escono dalla segatura a terra: si torna al centro;",
      "in caso di pericolo d’infortunio o di prese ruvide e pericolose (pressione sul collo, sulla schiena o sulle articolazioni).",
    ],
    closingNote: "Se chi si difende rimane nel ponte libero (su testa e piedi), il giudice di campo deve contarne la sconfitta dicendo «21, 22, 23, gut». Al termine dell’incontro i lottatori si stringono nuovamente la mano e il vincitore pulisce la segatura dalla schiena dell’avversario: un gesto obbligatorio di rispetto.",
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
        description: "Plattwurf o tecnica eseguita in un solo movimento fluido senza spinta successiva.",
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
    penaltyTitle: "Ammonizione e deduzione",
    penaltyBody: "Per passività, ritardi o prese scorrette il giudice ammonisce; se ripetute, vengono sottratti 0.25 punti.",
    notenblattTitle: "Il foglio dei punteggi (Notenblatt)",
    notenblattBody: "È la scheda personale del lottatore: raccoglie le note dei 6 incontri della giornata (8 all’ESAF). Per vincere una corona servono di norma almeno 56.50 punti su 60.00.",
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
