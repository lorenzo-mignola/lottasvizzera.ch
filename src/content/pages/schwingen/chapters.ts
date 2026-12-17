import type { ChapterMeta } from "./types";
import type { ChapterKey } from "@/lib/routes/definitions";

export const schwingenChapters: ChapterMeta[] = [
  {
    key: "origins",
    order: 1,
    title: {
      it: "Origini e storia",
      de: "Ursprung und Geschichte",
    },
    shortTitle: {
      it: "Origini",
      de: "Ursprung",
    },
    seoTitle: {
      it: "Origini e storia della lotta svizzera (Schwingen) · ATLS",
      de: "Ursprung und Geschichte des Schwingens · TKSV",
    },
    seoDescription: {
      it: "Dalla cattedrale di Losanna e Unspunnen 1805 alla nascita dell’ESV nel 1895 e al boom mediatico di oggi: la storia dello sport nazionale svizzero.",
      de: "Von der Kathedrale Lausanne und Unspunnen 1805 über die Gründung des ESV 1895 bis zum modernen Medienboom: die Geschichte des Schwingens.",
    },
    subtitle: {
      it: "Da tradizione alpina a sport nazionale.",
      de: "Von der Alpentradition zum Nationalsport.",
    },
    summary: {
      it: "Dalla cattedrale di Losanna e Unspunnen 1805 alla nascita dell’ESV nel 1895 e al boom mediatico di oggi.",
      de: "Von der Kathedrale Lausanne und Unspunnen 1805 über die Gründung des ESV 1895 bis zum modernen Boom.",
    },
    coverImage: "/images/schwingen/p01-unspunnen-1805.webp",
    coverAlt: {
      it: "Festa di Unspunnen del 1805, stampa storica di Niklaus König",
      de: "Unspunnenfest 1805, historischer Stich von Niklaus König",
    },
  },
  {
    key: "rules",
    order: 2,
    title: {
      it: "Le regole",
      de: "Die Regeln",
    },
    shortTitle: {
      it: "Regole",
      de: "Regeln",
    },
    seoTitle: {
      it: "Regole e punteggi della lotta svizzera (Schwingen) · ATLS",
      de: "Schwingen Regeln, Noten und Bekleidung · TKSV",
    },
    seoDescription: {
      it: "Come si vince nella lotta svizzera: pantaloni da lotta, cerchio di segatura da 12 m, presa iniziale, punteggi da 8.50 a 10.00 e contatto valido delle scapole.",
      de: "Wie man im Schwingen gewinnt: Schwinghosen, 12-Meter-Sägemehlring, Anfangsgriff, Notentabelle von 8.50 bis 10.00 und gültiger Rückenkontakt.",
    },
    subtitle: {
      it: "Regole, punteggi e abbigliamento.",
      de: "Regeln, Noten und Bekleidung.",
    },
    summary: {
      it: "Pantaloni da lotta, cerchio di segatura, presa iniziale, note da 8.50 a 10.00 e contatto valido delle scapole.",
      de: "Schwinghosen, Sägemehlring, Anfangsgriff, Noten von 8.50 bis 10.00 und gültiger Rückenkontakt.",
    },
    coverImage: "/images/schwingen/p02-cerchio-segatura.webp",
    coverAlt: {
      it: "Cerchio di segatura preparato per un incontro di lotta svizzera",
      de: "Vorbereiteter Sägemehlring für einen Schwinggang",
    },
  },
  {
    key: "techniques",
    order: 3,
    title: {
      it: "Le prese principali",
      de: "Die wichtigsten Griffe",
    },
    shortTitle: {
      it: "Prese",
      de: "Griffe",
    },
    seoTitle: {
      it: "Le tecniche della lotta svizzera: prese illustrate · ATLS",
      de: "Die Schwünge im Schwingen: Technik & Griffe · TKSV",
    },
    seoDescription: {
      it: "Scopri le principali prese della lotta svizzera passo dopo passo: Kurz, Übersprung, Hüfter, Brienzer, Bur, combinazioni e cambio presa.",
      de: "Die wichtigsten Schwünge Schritt für Schritt illustriert: Kurz, Übersprung, Hüfter, Brienzer, Bur, Kombinationen und Griffwechsel.",
    },
    subtitle: {
      it: "Con la forza non si vince.",
      de: "Mit Kraft allein gewinnt man nicht.",
    },
    summary: {
      it: "Oltre 120 tecniche e 124 esecuzioni illustrate: Kurz, Übersprung, Hüfter, Brienzer, Bur e combinazioni.",
      de: "Über 120 Schwünge und 124 illustrierte Ausführungen: Kurz, Übersprung, Hüfter, Brienzer, Bur und Kombinationen.",
    },
    coverImage: "/images/schwingen/p03-kurz-3.webp",
    coverAlt: {
      it: "Esecuzione della presa Kurz nella lotta svizzera",
      de: "Ausführung des Schwungs Kurz im Schwingen",
    },
  },
  {
    key: "federation",
    order: 4,
    title: {
      it: "L’organizzazione associativa",
      de: "Der Verband",
    },
    shortTitle: {
      it: "Federazione",
      de: "Verband",
    },
    seoTitle: {
      it: "Federazione ESV, ISV e club di lotta svizzera · ATLS",
      de: "ESV, ISV und die fünf Teilverbände im Schwingen · TKSV",
    },
    seoDescription: {
      it: "Come è organizzata la lotta svizzera: l’ESV, i cinque Teilverbände (BKSV, ISV, NOSV, NWSV, SWSV), i 133 club e il ruolo del Canton Ticino nell’ISV.",
      de: "So ist das Schwingen organisiert: der ESV, die fünf Teilverbände (BKSV, ISV, NOSV, NWSV, SWSV), 133 Schwingklubs und das Tessin im ISV.",
    },
    subtitle: {
      it: "Cinque regioni. Una sola passione.",
      de: "Fünf Teilverbände. Eine Leidenschaft.",
    },
    summary: {
      it: "L’ESV, i cinque Teilverbände, i 133 club sul territorio e il posto del Ticino nell’ISV.",
      de: "Der ESV, die fünf Teilverbände, 133 Schwingklubs im ganzen Land und die Zugehörigkeit des Tessins zum ISV.",
    },
    coverImage: "/images/schwingen/p05-biasca-cantonale.webp",
    coverAlt: {
      it: "Festa Cantonale Ticinese di lotta svizzera a Biasca",
      de: "Tessiner Kantonalschwingfest in Biasca",
    },
  },
  {
    key: "festivals",
    order: 5,
    title: {
      it: "Le feste di lotta svizzera",
      de: "Die Schwingfeste",
    },
    shortTitle: {
      it: "Feste",
      de: "Feste",
    },
    seoTitle: {
      it: "Feste di lotta svizzera: ESAF, Unspunnen, Kilchberg · ATLS",
      de: "Schwingfeste Schweiz: ESAF, Unspunnen & Kilchberg · TKSV",
    },
    seoDescription: {
      it: "Dalle feste di rango alle cantonali ticinesi fino a ESAF, Unspunnen e Kilchberg: svolgimento dei sei incontri, rametto (Zweig) e corona (Kranz).",
      de: "Vom Rang- und Kantonalschwingfest bis zu ESAF, Unspunnen und Kilchberg: Ablauf der sechs Gänge, Zweig, Kranz und Bergkranzfeste.",
    },
    subtitle: {
      it: "Dalla festa locale al grande appuntamento federale.",
      de: "Vom Klubfest bis zum Eidgenössischen.",
    },
    summary: {
      it: "Svolgimento della giornata, Zweig e Kranz, feste di montagna e i tre appuntamenti federali: ESAF, Unspunnen e Kilchberg.",
      de: "Tagesablauf, Zweig und Kranz, Bergkranzfeste und die drei Feste mit eidgenössischem Charakter: ESAF, Unspunnen und Kilchberg.",
    },
    coverImage: "/images/schwingen/p05-esaf-2025.webp",
    coverAlt: {
      it: "Arena della Festa federale di lotta svizzera ESAF 2025",
      de: "Arena des Eidgenössischen Schwing- und Älplerfests ESAF 2025",
    },
  },
  {
    key: "values",
    order: 6,
    title: {
      it: "Valori, etica e tradizioni",
      de: "Werte, Ethik und Traditionen",
    },
    shortTitle: {
      it: "Valori",
      de: "Werte",
    },
    seoTitle: {
      it: "Valori, corona e Gabentempel nella lotta svizzera · ATLS",
      de: "Werte, Gabentempel und Siegermuni im Schwingen · TKSV",
    },
    seoDescription: {
      it: "Pulire la segatura dalla schiena, i cinque valori ESV, il Tempio dei premi (Gabentempel), il Siegermuni e il divieto di pubblicità sugli abiti.",
      de: "Sägemehl abwischen, die fünf ESV-Werte, Gabentempel, Siegermuni, Werbeverbot im Ring und die Krönung des Schwingerkönigs.",
    },
    subtitle: {
      it: "Determinazione sul campo, rispetto fuori.",
      de: "Entschlossen im Ring, respektvoll daneben.",
    },
    summary: {
      it: "Pulire la segatura dalla schiena, i cinque valori ESV, il Gabentempel, il divieto di pubblicità sugli abiti e la corona.",
      de: "Sägemehl abwischen, die fünf ESV-Werte, der Gabentempel, das Werbeverbot im Ring und der Kranz.",
    },
    coverImage: "/images/schwingen/p06-rispetto.webp",
    coverAlt: {
      it: "Vincitore che pulisce la segatura dalla schiena dell’avversario",
      de: "Sieger wischt dem unterlegenen Gegner das Sägemehl vom Rücken",
    },
  },
];

export function getChapterMeta(key: ChapterKey): ChapterMeta | undefined {
  return schwingenChapters.find(chapter => chapter.key === key);
}
