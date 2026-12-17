import type { FestivalsContent } from "../types";
import { schwingenMedia } from "../media";

const { awards, federal, levels } = schwingenMedia.festivals;

export const festivalsIt = {
  intro: "Ogni festa è un incontro fra sport, territorio e tradizione. Cambiano le arene e i protagonisti, ma al centro resta il confronto nella segatura.",
  dayFlow: {
    label: "Come si svolge una gara",
    title: "Una gara comprende normalmente sei incontri.",
    intro: "La commissione degli abbinamenti sceglie gli avversari durante la giornata, mettendo a confronto lottatori con punteggi e risultati simili.",
    phases: [
      {
        title: "Fase iniziale (1°-2° incontro)",
        body: "I primi due incontri aprono la gara.",
      },
      {
        title: "Fase di selezione (3°-4° incontro)",
        body: "Il terzo e il quarto incontro determinano l’accesso alla fase conclusiva.",
      },
      {
        title: "Fase conclusiva (5°-6° incontro)",
        body: "Dopo il quarto incontro, chi ha abbastanza punti accede al quinto e al sesto. Generalmente occorre almeno una vittoria con buoni punteggi.",
      },
    ],
    finalNote: "Dopo il quinto incontro, i due meglio classificati disputano l’incontro finale (Schlussgang). La finale non è a eliminazione diretta: se termina in parità, un altro lottatore può vincere la festa grazie al totale dei punti.",
    categoriesTitle: "Le categorie",
    categoriesBody: "Non esistono categorie di peso. I giovani, tra i 6 e i 15 anni, gareggiano per età; dai 16 anni si entra negli attivi.",
  },
  awards: {
    label: "Il rametto e la corona",
    title: "Due distinzioni che segnano il percorso di un lottatore.",
    items: [
      {
        title: "Il rametto · Zweig",
        body: "Premia i migliori giovani, generalmente il 30-40% dei partecipanti. Il primo rametto è un traguardo speciale nel loro percorso.",
        image: awards.zweig,
        imageAlt: "Rametto di quercia (Zweig), distinzione per i giovani lottatori",
      },
      {
        title: "La corona · Kranz",
        body: "È la distinzione degli attivi, assegnata a circa il 15-18% dei partecipanti. Chi la conquista diventa un lottatore coronato (Kranzschwinger).",
        image: awards.corona,
        imageAlt: "Corona di foglie di quercia (Kranz) della lotta svizzera",
      },
    ],
    titlesHeading: "I titoli che si sentono alle feste",
    titles: [
      {
        term: "Kranzschwinger",
        description: "Chi ha conquistato almeno una corona in una festa cantonale, regionale, di montagna o federale.",
      },
      {
        term: "Teilverbandskranzer · Bergkranzer",
        description: "Coronato a una festa regionale (Teilverbandsfest) oppure a una delle sei classiche feste di montagna.",
      },
      {
        term: "Eidgenosse",
        description: "Chi ha vinto almeno una corona federale all’ESAF: il riconoscimento sportivo più ambito dopo il titolo di re.",
      },
      {
        term: "«Die Bösen»",
        description: "Espressione affettuosa e sportiva con cui si indica l’élite dei migliori lottatori della Svizzera.",
      },
    ],
  },
  levelsHeading: "Le feste, dal club alla montagna",
  levels: [
    {
      label: "Feste senza corona",
      title: "Feste di rango",
      body: [
        "Molti club organizzano una propria festa: di sezione, al coperto o riservata ai non coronati. Non si assegnano corone: conta il piazzamento.",
      ],
      image: levels.indoor,
      imageAlt: "Festa indoor di lotta svizzera a Langenthal",
    },
    {
      label: "Livello cantonale",
      title: "Feste cantonali",
      body: [
        "Si svolgono solitamente ogni anno; in Ticino ogni tre anni e nel Giura ogni due. Partecipano anche lottatori degli altri cantoni della stessa associazione regionale.",
      ],
      image: levels.cantonal,
      imageAlt: "Seconda Festa Cantonale Ticinese di lotta svizzera a Biasca",
    },
    {
      label: "Livello regionale",
      title: "Feste regionali",
      body: [
        "Le cinque associazioni regionali organizzano ogni anno la propria festa. Ogni cantone invia i suoi migliori lottatori; solitamente vengono invitati anche due ospiti da ciascuna delle altre quattro associazioni regionali.",
      ],
      image: levels.regional,
      imageAlt: "Festa regionale bernese a Burgdorf",
    },
    {
      label: "Sei classiche alpine",
      title: "Feste di montagna",
      body: [
        "Brünig, Rigi, Stoos, Schwarzsee, Weissenstein e Schwägalp assegnano la corona di montagna. Riuniscono lottatori provenienti da un massimo di tre associazioni regionali.",
      ],
      image: levels.mountain,
      imageAlt: "Festa di montagna sul Rigi Staffel",
    },
  ],
  federal: {
    label: "I tre appuntamenti di carattere federale",
    title: "Le grandi feste che riuniscono l’élite della lotta svizzera.",
    items: [
      {
        label: "Ogni tre anni",
        title: "Festa federale di lotta svizzera e dei giochi alpestri · ESAF",
        body: [
          "È l’appuntamento più prestigioso e l’unico con otto incontri. Dopo il settimo, i due migliori si affrontano nello Schlussgang: il vincitore della festa viene incoronato re della lotta svizzera (Schwingerkönig), un titolo che conserva per tutta la vita.",
          "I migliori classificati ricevono la corona federale, il riconoscimento più alto dopo il titolo di re. Nel 2025 si sono sfidati 274 lottatori selezionati dalle cinque associazioni regionali, davanti a 56’500 spettatori nell’arena e a circa 350’000 visitatori durante i tre giorni.",
        ],
        image: federal.esaf,
        imageAlt: "Arena della Festa federale ESAF 2025",
      },
      {
        label: "Ogni sei anni",
        title: "Festa di Unspunnen",
        body: [
          "Legata alla festa storica del 1805, riunisce circa 120 fra i migliori lottatori svizzeri. Non assegna corone: il prestigio è nella vittoria e nell’albo d’oro.",
        ],
        image: federal.unspunnen,
        imageAlt: "Festa di Unspunnen 2017",
      },
      {
        label: "Ogni sei anni",
        title: "Festa di Kilchberg",
        body: [
          "Soltanto i 60 migliori lottatori ricevono l’invito. La tradizione, sostenuta dalla Fondazione Huber-Fonds, ringrazia il lavoro di funzionari e volontari dei 133 club e delle associazioni mantello. I circa 10’000 biglietti vengono assegnati direttamente alle associazioni: non esiste vendita pubblica.",
        ],
        image: federal.kilchberg,
        imageAlt: "Kilchberger Schwinget",
      },
    ],
    recordTitle: "Un traguardo rarissimo",
    recordBody: "Solo due lottatori nella storia hanno vinto tutte e tre le feste di carattere federale (ESAF, Unspunnen e Kilchberg): Jörg Abderhalden e Christian Stucki.",
    liveSeason: {
      label: "La stagione dal vivo, in Ticino e oltre il Gottardo",
      body: "La stagione all’aperto va da aprile a settembre (con feste indoor in inverno). I lottatori dell’ATLS partecipano soprattutto alle feste dell’ISV nella Svizzera centrale — facilmente raggiungibili dal Ticino — e ogni tre anni il cantone ospita la Festa Cantonale Ticinese.",
      rhythm: "Consulta i calendari ufficiali per trovare la prossima festa in programma:",
      esvCalendarLabel: "Calendario ESV",
      isvFestivalsLabel: "Feste ISV",
    },
  },
} satisfies FestivalsContent;
