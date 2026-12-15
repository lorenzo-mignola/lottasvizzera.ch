import type { ValuesContent } from "../types";
import { schwingenMedia } from "../media";

const { community, coreGesture, crown, gabentempel, neutrality } = schwingenMedia.values;

export const valuesIt = {
  intro: "Eccellenza, amicizia, rispetto, integrità e trasparenza diventano gesti concreti nel cerchio e nella vita del club.",
  coreGesture: {
    label: "Valori vissuti",
    title: "La rivalità finisce con il verdetto.",
    body: "Pulire la segatura dalla schiena dell’avversario sconfitto è un dovere del vincitore. Prima e dopo ogni incontro i lottatori si stringono la mano: la rivalità finisce con il verdetto e il rispetto diventa un gesto concreto.",
    images: [
      {
        src: coreGesture[0],
        alt: "Il vincitore pulisce la segatura dalla schiena dell’avversario",
      },
      {
        src: coreGesture[1],
        alt: "Due giovani lottatori ticinesi si puliscono la schiena dopo l’allenamento",
      },
    ],
  },
  fiveValues: [
    {
      title: "Eccellenza",
      body: "Impegnarsi, allenarsi e migliorare con continuità.",
    },
    {
      title: "Amicizia",
      body: "Costruire legami fra atleti, famiglie e generazioni.",
    },
    {
      title: "Rispetto",
      body: "Riconoscere avversari, giudici, volontari e pubblico.",
    },
    {
      title: "Integrità",
      body: "Agire con lealtà, sul campo e nella vita associativa.",
    },
    {
      title: "Trasparenza",
      body: "Rendere chiare le decisioni e le responsabilità.",
    },
  ],
  community: {
    title: "Una comunità sostiene i giovani",
    body: "Allenatori volontari, famiglie, membri passivi e partner finanziano palestre, trasferte, feste e materiale. Il sostegno annuale della comunità rende lo sport accessibile ai giovani. In ATLS la pratica della lotta svizzera è gratuita. I club organizzano il volontariato e creano relazioni fra generazioni e vita sociale, oltre agli allenamenti.",
    image: community,
    imageAlt: "Gruppo di giovani lottatori e monitori dell’ATLS in palestra",
  },
  gabentempel: {
    title: "Il Tempio dei premi e il toro",
    body: "Nelle feste alpine si lottava per stoffa, formaggio, farina, campane e animali: beni concreti per la vita quotidiana. Il Gabentempel, il «Tempio dei premi», conserva questa tradizione. Nei grandi eventi il premio principale può essere un toro, il Siegermuni.",
    gratitudeTitle: "Gratitudine",
    gratitudeBody: "Agricoltori, artigiani, aziende e sostenitori offrono i doni del Tempio dei premi. Il lottatore che sceglie un premio ringrazia per lettera il suo donatore: il legame con chi sostiene la festa continua anche dopo la gara.",
    images: [
      {
        src: gabentempel[0],
        alt: "Tempio dei premi (Gabentempel) con campane e doni della tradizione",
      },
      {
        src: gabentempel[1],
        alt: "Il toro vincitore (Siegermuni), premio principale delle grandi feste",
      },
    ],
  },
  neutrality: {
    title: "Prima la gara, poi i marchi",
    body: "Nel campo di gara e sugli abiti dei lottatori durante il combattimento la pubblicità è vietata, compresi i marchi d’abbigliamento. Le infrazioni possono essere sanzionate. Anche i capi ufficiali delle associazioni rispettano superfici pubblicitarie massime. Sponsor e donatori restano essenziali, ma immagine pulita, neutralità e sport vengono prima.",
    image: neutrality,
    imageAlt: "Incontro di lotta svizzera nel cerchio senza marchi sugli abiti",
  },
  crown: {
    title: "La corona, un simbolo che resta",
    body: "Il vincitore della Festa federale viene incoronato re della lotta svizzera. Il titolo rimane suo per tutta la vita, mentre la corona federale distingue i migliori classificati della festa.",
    image: crown,
    imageAlt: "Incoronazione del re della lotta svizzera Armon Orlik",
  },
} satisfies ValuesContent;
