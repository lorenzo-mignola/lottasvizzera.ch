import type { GlossaryContent } from "../types";

export const glossaryIt = {
  title: "Glossario dello Schwingen",
  shortTitle: "Glossario",
  intro: "I termini ufficiali in tedesco della lotta svizzera spiegati in italiano: utili per seguire una festa dal vivo, in televisione o in palestra.",
  seoTitle: "Glossario dello Schwingen · ATLS",
  seoDescription: "I termini ufficiali in tedesco della lotta svizzera spiegati in italiano: abbigliamento, campo di gara, incontri, punteggi, feste e titoli.",
  calloutAction: "Apri il glossario",
  calloutPreview: [
    "Zwilchhosen",
    "Sägemehlring",
    "Plattwurf",
    "Kranz",
    "Schwingerkönig",
  ],
  groups: [
    {
      heading: "Abbigliamento e campo di gara",
      items: [
        {
          term: "Schwinghosen · Zwilchhosen",
          translation: "Pantaloni di tela robusta",
          definition: "I pantaloni da lotta in tela pesante a trama diagonale (traliccio, Zwilch) con cintura in cuoio (Ledergurt) e risvolti arrotolati (Gestösse). Si indossano sopra gli abiti e offrono le prese regolamentari.",
        },
        {
          term: "Sägemehlring",
          translation: "Cerchio di segatura",
          definition: "Il campo circolare coperto da almeno 15 cm di segatura di abete pressata. Misura 12 m alle feste con corona e 14 m alle feste federali.",
        },
        {
          term: "Sennenschwinger",
          translation: "Lottatore alpigiano",
          definition: "Indossa una camicia resistente colorata (non sgargiante) e pantaloni lunghi scuri.",
        },
        {
          term: "Turnerschwinger",
          translation: "Lottatore ginnasta",
          definition: "Proveniente da una società di ginnastica, indossa maglia bianca a maniche corte e pantaloni lunghi bianchi.",
        },
      ],
    },
    {
      heading: "Incontro, prese e giudizio",
      items: [
        {
          term: "Gang",
          translation: "Incontro",
          definition: "Un singolo combattimento tra due lottatori, della durata minima di 5 minuti per gli attivi (4 minuti per i giovani).",
        },
        {
          term: "Hosenlupf",
          translation: "Sollevamento per i pantaloni",
          definition: "Termine tradizionale con cui si indica un incontro di lotta svizzera.",
        },
        {
          term: "Schwung (pl. Schwünge)",
          translation: "Tecnica / proiezione",
          definition: "Una mossa codificata del repertorio (es. Kurz, Brienzer, Hüfter, Übersprung, Bur). Il manuale ESV documenta oltre 120 tecniche e varianti.",
        },
        {
          term: "Plattwurf",
          translation: "Vittoria diretta (nota 10.00)",
          definition: "Proiezione pulita e diretta sulla schiena in un solo movimento fluido senza spinta successiva: assegna il punteggio massimo di 10.00.",
        },
        {
          term: "Gestellter",
          translation: "Incontro pareggiato (−)",
          definition: "Incontro terminato senza che nessun lottatore abbia ottenuto un contatto valido delle scapole entro il tempo regolamentare (nota 8.75 o 9.00).",
        },
        {
          term: "Notenblatt",
          translation: "Foglio dei punteggi",
          definition: "La scheda individuale che registra avversari, segni (+, −, 0), note di ogni incontro e punteggio totale del lottatore durante la festa.",
        },
        {
          term: "Platzkampfrichter · Tischkampfrichter",
          translation: "Giudice di campo e giudici di tavolo",
          definition: "I tre giudici di ogni cerchio: il Platzkampfrichter dirige l’incontro nel cerchio («Gut», «Halt», «Fertig»); i due Tischkampfrichter controllano gli abiti, collaborano al giudizio e tengono i punteggi.",
        },
        {
          term: "Einteilungskampfgericht",
          translation: "Commissione degli abbinamenti",
          definition: "L’organo che definisce gli accoppiamenti prima di ogni turno in base alla qualifica e alla classifica provvisoria e designa lo Schlussgang.",
        },
      ],
    },
    {
      heading: "Feste, titoli e tradizioni",
      items: [
        {
          term: "Anschwingen · Ausschwingen · Ausstich",
          translation: "Le tre fasi della festa",
          definition: "La giornata di gara si divide in apertura (1°–2° incontro), selezione (3°–4°) e fase conclusiva (5°–6°, o 5°–8° all’ESAF).",
        },
        {
          term: "Schlussgang",
          translation: "Incontro finale",
          definition: "L’ultimo incontro tra i due migliori classificati dopo il 5° turno (o 7° all’ESAF). Non è a eliminazione diretta: conta sempre il punteggio complessivo.",
        },
        {
          term: "Kranz · Kranzschwinger",
          translation: "Corona · Lottatore coronato",
          definition: "Corona di foglie di quercia assegnata al 15–18% dei migliori attivi nelle feste con corona. Chi la conquista diventa Kranzschwinger.",
        },
        {
          term: "Zweig",
          translation: "Rametto di quercia",
          definition: "Distinzione assegnata ai migliori giovani lottatori (in genere il 30–40% dei partecipanti) nelle feste giovanili.",
        },
        {
          term: "Eidgenosse · «die Bösen»",
          translation: "Coronato federale · L’élite",
          definition: "Eidgenosse è chi ha conquistato almeno una corona federale all’ESAF. Nel gergo dello sport, «die Bösen» (letteralmente «i cattivi», in senso sportivo «i temibili») indica i migliori lottatori della Svizzera.",
        },
        {
          term: "Schwingerkönig",
          translation: "Re della lotta svizzera",
          definition: "Titolo a vita conferito al vincitore dell’Eidgenössisches Schwing- und Älplerfest (ESAF), disputato ogni tre anni.",
        },
        {
          term: "Gabentempel · Siegermuni",
          translation: "Tempio dei premi · Toro vincitore",
          definition: "Esposizione dei premi in natura offerti da donatori e aziende, scelti in ordine di classifica. Il Siegermuni è il toro tradizionalmente destinato al vincitore delle grandi feste.",
        },
      ],
    },
  ],
} satisfies GlossaryContent;
