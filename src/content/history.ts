import type { LocalizedText } from "@/types/locale";

export interface HistoryMilestone {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  image: string;
  alt: LocalizedText;
}

export const historyMilestones: HistoryMilestone[] = [
  {
    id: "1895-1971",
    period: { it: "1895-1971", de: "1895-1971" },
    title: {
      it: "Le prime tracce in Ticino",
      de: "Die ersten Spuren im Tessin",
    },
    body: {
      it: "A Bellinzona nasce nel 1895 un club formato soprattutto da lavoratori germanofoni della ferrovia del Gottardo; si scioglie nel 1904. Nel 1920 lo Schwingklub Airolo si affilia all'associazione urana, ma l'esperienza dura poco. Le feste dimostrative di Bellinzona del 1937 e Sementina del 1971 mantengono visibile la disciplina, senza creare ancora una struttura stabile.",
      de: "1895 entsteht in Bellinzona ein Klub, vorwiegend getragen von deutschsprachigen Arbeitern der Gotthardbahn; 1904 wird er aufgelöst. 1920 schliesst sich der Schwingklub Airolo dem Urner Verband an, doch auch diese Initiative ist nur von kurzer Dauer. Vorführungen in Bellinzona 1937 und Sementina 1971 halten den Sport sichtbar, ohne bereits eine dauerhafte Struktur zu schaffen.",
    },
    image: "/images/history/storia-tappa-1.webp",
    alt: {
      it: "Festa dimostrativa di Sementina nel 1971",
      de: "Schwingvorführung in Sementina 1971",
    },
  },
  {
    id: "2009-2011",
    period: { it: "2009-2011", de: "2009-2011" },
    title: {
      it: "Si ricomincia a Tenero",
      de: "Neubeginn in Tenero",
    },
    body: {
      it: "Dopo quasi quarant'anni torna la lotta svizzera. Sportissima a Tenero, Edi Ritter e lo Schwingklub Erstfeld fanno conoscere la disciplina. Il 21 settembre 2011 il gruppo svolge il primo allenamento ufficiale al Centro sportivo nazionale della gioventù di Tenero.",
      de: "Nach fast vierzig Jahren kehrt das Schwingen zurück. An der Sportissima in Tenero machen Edi Ritter und der Schwingklub Erstfeld den Sport bekannt. Am 21. September 2011 absolviert die Gruppe im Nationalen Jugendsportzentrum Tenero ihr erstes offizielles Training.",
    },
    image: "/images/history/storia-tappa-2.webp",
    alt: {
      it: "Il primo gruppo di allenamento al CST di Tenero nel 2011",
      de: "Die erste Trainingsgruppe am CST Tenero 2011",
    },
  },
  {
    id: "2012-04",
    period: { it: "23 aprile 2012", de: "23. April 2012" },
    title: {
      it: "La prima gara, il primo rametto",
      de: "Erstes Schwingfest, erster Zweig",
    },
    body: {
      it: "Tre giovani ticinesi partecipano alla festa di Attinghausen. Robin Crotta conquista il primo Zweig del gruppo: inizia il percorso agonistico della futura associazione.",
      de: "Drei Tessiner Jungschwinger nehmen am Schwingfest in Attinghausen teil. Robin Crotta gewinnt den ersten Zweig der Gruppe - der sportliche Weg des späteren Verbands beginnt.",
    },
    image: "/images/history/storia-tappa-3.webp",
    alt: {
      it: "I tre giovani lottatori ticinesi ad Attinghausen nel 2012",
      de: "Die drei Tessiner Jungschwinger in Attinghausen 2012",
    },
  },
  {
    id: "2012-08",
    period: { it: "13 agosto 2012", de: "13. August 2012" },
    title: {
      it: "Nasce l'ATLS",
      de: "Der TKSV entsteht",
    },
    body: {
      it: "L'assemblea costitutiva di Camorino dà al movimento una struttura stabile. Edi Ritter è il primo presidente; allenamenti, trasferte e formazione vengono coordinati come associazione.",
      de: "Die Gründungsversammlung in Camorino gibt der Bewegung eine dauerhafte Struktur. Edi Ritter wird erster Präsident; Training, Reisen und Ausbildung werden fortan als Verband koordiniert.",
    },
    image: "/images/history/storia-tappa-4.webp",
    alt: {
      it: "Il gruppo iniziale di giovani lottatori e fondatori dell'ATLS nel 2012",
      de: "Die erste Gruppe aus Jungschwingern und Gründungsmitgliedern des TKSV 2012",
    },
  },
  {
    id: "2014-2019",
    period: { it: "2014-2019", de: "2014-2019" },
    title: {
      it: "La lotta incontra il territorio",
      de: "Das Schwingen erreicht die Region",
    },
    body: {
      it: "Dopo gli appuntamenti giovanili di Tenero e Lugano, ATLS organizza due feste per lottatori non coronati a Gudo, con circa 100 partecipanti. Nel 2019 entra nell'ISV e nella struttura ESV: i Giochi tradizionali svizzeri di Vezia riuniscono circa 150 lottatori e complessivamente circa 5’000 spettatori.",
      de: "Nach Jungschwingeranlässen in Tenero und Lugano organisiert der TKSV in Gudo zwei Schwingfeste für Nichtkranzer mit rund 100 Teilnehmenden. 2019 wird der TKSV Teil des ISV und damit der ESV-Struktur. Die traditionellen Schweizer Spiele in Vezia vereinen rund 150 Schwinger und etwa 5’000 Zuschauer.",
    },
    image: "/images/history/storia-tappa-5.webp",
    alt: {
      it: "Giochi tradizionali svizzeri a Vezia nel 2019",
      de: "Traditionelle Schweizer Spiele in Vezia 2019",
    },
  },
  {
    id: "2022",
    period: { it: "17 settembre 2022", de: "17. September 2022" },
    title: {
      it: "La prima Festa cantonale",
      de: "Das erste Tessiner Kantonalschwingfest",
    },
    body: {
      it: "Cadenazzo ospita la prima Festa cantonale ticinese con corona: circa 200 lottatori e 3’500 spettatori. Sven Schurtenberger vince l'incontro finale contro Dario Gwerder.",
      de: "Cadenazzo ist Gastgeber des ersten Tessiner Kantonalschwingfests mit Kranzabgabe: rund 200 Schwinger und 3’500 Zuschauer. Sven Schurtenberger gewinnt den Schlussgang gegen Dario Gwerder.",
    },
    image: "/images/history/storia-tappa-6.webp",
    alt: {
      it: "Prima Festa cantonale ticinese di lotta svizzera a Cadenazzo nel 2022",
      de: "Erstes Tessiner Kantonalschwingfest in Cadenazzo 2022",
    },
  },
  {
    id: "2025",
    period: { it: "20 settembre 2025", de: "20. September 2025" },
    title: {
      it: "La seconda Festa cantonale",
      de: "Das zweite Tessiner Kantonalschwingfest",
    },
    body: {
      it: "Biasca riunisce 206 lottatori e 4’990 spettatori e assegna 29 corone. Joel Wicki vince con 59.25 punti: la lotta svizzera conferma il proprio pubblico in Ticino.",
      de: "In Biasca treten 206 Schwinger vor 4’990 Zuschauern an; 29 Kränze werden abgegeben. Joel Wicki gewinnt mit 59.25 Punkten - das Schwingen bestätigt seine starke Verankerung im Tessin.",
    },
    image: "/images/history/storia-tappa-7.webp",
    alt: {
      it: "Seconda Festa cantonale ticinese di lotta svizzera a Biasca nel 2025",
      de: "Zweites Tessiner Kantonalschwingfest in Biasca 2025",
    },
  },
  {
    id: "2026",
    period: { it: "Settembre 2026", de: "September 2026" },
    title: {
      it: "Una casa a Sigirino",
      de: "Ein Zuhause in Sigirino",
    },
    body: {
      it: "Alla CMFG Arena apre la prima palestra ticinese interamente dedicata alla lotta svizzera. Uno spazio stabile con un campo in segatura di 60 m² per allenare giovani e attivi tutto l'anno. L'ATLS compie un passo storico nella sua missione: coltivare, far conoscere e tramandare lo sport nazionale svizzero anche a sud delle Alpi.",
      de: "In der CMFG Arena eröffnet die erste Tessiner Halle, die vollständig dem Schwingen gewidmet ist. Ein dauerhafter Trainingsort mit 60 m² Sägemehlplatz für Jung- und Aktivschwinger während des ganzen Jahres. Damit macht der TKSV einen historischen Schritt für den Schweizer Nationalsport südlich der Alpen.",
    },
    image: "/images/history/storia-tappa-8.webp",
    alt: {
      it: "Giovani lottatori in allenamento nella nuova palestra ATLS alla CMFG Arena di Sigirino davanti al gruppo seduto sulle panche",
      de: "Jungschwinger beim Training in der neuen TKSV-Schwinghalle in der CMFG Arena Sigirino vor der zuschauenden Vereinsgruppe",
    },
  },
];
