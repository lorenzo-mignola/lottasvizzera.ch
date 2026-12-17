import type { OriginsContent } from "../types";
import { schwingenMedia } from "../media";

const { milestones, otherSports } = schwingenMedia.origins;

export const originsIt = {
  intro: "Lo Schwingen non ha una singola data di nascita: è il risultato di una lunga evoluzione regionale, passata dalle comunità alpine alle grandi arene.",
  milestones: [
    {
      year: "XIII secolo",
      title: "Una testimonianza medievale",
      body: [
        "Le origini non hanno una data precisa. Nella cattedrale di Losanna una raffigurazione del XIII secolo mostra due uomini afferrati agli abiti e alla cintura: una presa che ricorda la lotta svizzera. È una testimonianza storica, non una data di nascita.",
        "Questa forma di lotta si radica nella cultura alpina e pastorale. Era chiamata Hosenlupf, cioè «sollevamento per i pantaloni», e trovava spazio nelle feste alpine e rurali.",
      ],
      image: milestones.losanna,
      imageAlt: "Raffigurazione del XIII secolo nella cattedrale di Losanna",
    },
    {
      year: "1805",
      title: "La rinascita di Unspunnen",
      body: [
        "Dopo una fase di declino, il 17 agosto 1805 Niklaus Friedrich von Mülinen organizza una festa alpestre ai piedi della rovina di Unspunnen. Riunisce lotta svizzera, lancio della pietra e giochi alpestri per far rivivere le tradizioni e rafforzare un’identità svizzera condivisa.",
      ],
      image: milestones.unspunnen1805,
      imageAlt: "Festa alpestre di Unspunnen del 1805, stampa storica di Niklaus König",
    },
    {
      year: "XIX secolo",
      title: "Dalle Alpi alle città",
      body: [
        "Nel XIX secolo le società di ginnastica portano la lotta svizzera nelle città, contribuendo a trasformarla da tradizione popolare in disciplina sportiva organizzata.",
        "Nel 1855 entra nel programma della Festa federale di ginnastica di Losanna. Nel 1864 il medico bernese Rudolf Schärer pubblica il primo manuale illustrato, che diffonde tecniche e regole.",
      ],
      image: milestones.neuchatel,
      imageAlt: "Incontro di lotta svizzera a Neuchâtel alla fine del XIX secolo",
    },
    {
      year: "1895",
      title: "Nasce la federazione ESV",
      body: [
        "L’11 marzo 1895 si discutono gli statuti al Café Born di Berna. Il 18 agosto l’assemblea di Bienne conferma la fondazione dell’Associazione federale di lotta svizzera, l’ESV.",
        "Erwin Zschokke è fra i principali promotori; Fritz Flück diventa il primo presidente. L’associazione coordina feste e formazione e stabilisce regole comuni, dando allo sport una struttura nazionale.",
      ],
      image: milestones.zschokke,
      imageAlt: "Ritratto di Erwin Zschokke, promotore della fondazione dell’ESV",
    },
    {
      year: "1895-2000",
      title: "Crescita tecnica e popolare",
      body: [
        "Regole condivise, corsi per monitori e giudici e gare regolari consolidano lo sport. Club e associazioni si fondano sull’impegno dei volontari e sul legame con il territorio.",
        "Stampa e radio fanno conoscere le feste a un pubblico sempre più vasto. Alla fine del Novecento, le manifestazioni più importanti richiamano decine di migliaia di spettatori.",
      ],
      image: milestones.esaf1989,
      imageAlt: "Festa federale di lotta svizzera del 1989",
    },
    {
      year: "Dal 2000",
      title: "Boom mediatico",
      body: [
        "Dal 2004 la Festa federale viene trasmessa integralmente in diretta, con ascolti vicini al milione. Preparazione atletica e analisi tecnica crescono: lo statuto resta dilettantistico, mentre l’élite si allena spesso in modo semiprofessionale.",
        "Il boom accompagna anche la diffusione in Ticino e nel Giura, completando la presenza nei 26 cantoni.",
      ],
      image: milestones.esaf2022,
      imageAlt: "Produzione televisiva alla Festa federale di lotta svizzera 2022",
    },
  ],
  otherSports: {
    label: "Gli altri sport nazionali",
    title: "Giochi alpini, forza e precisione.",
    items: [
      {
        title: "Steinstossen · lancio della pietra",
        body: "L’atleta spinge una pietra il più lontano possibile, da fermo oppure con rincorsa. In Svizzera è documentato dal Medioevo e dal 1805 è legato alla festa di Unspunnen. La celebre pietra pesa 83,5 kg.",
        image: otherSports.steinstossen,
        imageAlt: "Atleta durante il lancio della pietra (Steinstossen)",
      },
      {
        title: "Hornussen · attacco e difesa",
        body: "Una squadra colpisce un disco, il Nouss, lanciandolo il più lontano possibile nel campo avversario. L’altra cerca di fermarlo in volo con apposite pale, le Schindeln, prima che tocchi terra. La prima gara documentata risale al 1655.",
        image: otherSports.hornussen,
        imageAlt: "Squadra impegnata in una partita di Hornussen",
      },
    ],
  },
} satisfies OriginsContent;
