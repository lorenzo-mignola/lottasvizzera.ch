import type { OriginsContent } from "../types";
import { schwingenMedia } from "../media";

const { milestones, otherSports } = schwingenMedia.origins;

export const originsDe = {
  intro: "Das Schwingen hat kein einzelnes Gründungsdatum: Es ist aus einer langen regionalen Entwicklung hervorgegangen, von den Alpengemeinschaften bis in die grossen Arenen.",
  milestones: [
    {
      year: "13. Jahrhundert",
      title: "Ein mittelalterliches Zeugnis",
      body: [
        "Die Ursprünge lassen sich nicht auf ein genaues Jahr datieren. In der Kathedrale von Lausanne zeigt eine Darstellung aus dem 13. Jahrhundert zwei Männer, die sich an Kleidung und Gürtel fassen: ein Griff, der an das Schwingen erinnert. Es ist ein historisches Zeugnis, kein Gründungsdatum.",
        "Diese Kampfform wurzelt in der alpinen und bäuerlichen Kultur. Man nannte sie Hosenlupf (das Anheben an den Hosen), und sie gehörte fest zu den Alp- und Dorffesten.",
      ],
      image: milestones.losanna,
      imageAlt: "Darstellung aus dem 13. Jahrhundert in der Kathedrale von Lausanne",
    },
    {
      year: "1805",
      title: "Die Wiederbelebung in Unspunnen",
      body: [
        "Nach einer Phase des Niedergangs organisiert Niklaus Friedrich von Mülinen am 17. August 1805 ein Hirtenfest am Fuss der Ruine Unspunnen. Es vereint Schwingen, Steinstossen und Älplerspiele, um die Traditionen neu zu beleben und das gemeinsame schweizerische Bewusstsein zu stärken.",
      ],
      image: milestones.unspunnen1805,
      imageAlt: "Unspunnenfest 1805, historischer Stich von Niklaus König",
    },
    {
      year: "19. Jahrhundert",
      title: "Von den Alpen in die Städte",
      body: [
        "Im 19. Jahrhundert bringen die Turnvereine das Schwingen in die Städte und helfen mit, es vom Volksbrauch zur organisierten Sportart weiterzuentwickeln.",
        "1855 wird das Schwingen ins Programm des Eidgenössischen Turnfests in Lausanne aufgenommen. 1864 veröffentlicht der Berner Arzt Rudolf Schärer das erste illustrierte Lehrbuch und verbreitet Griffe und Regeln.",
      ],
      image: milestones.neuchatel,
      imageAlt: "Schwingen in Neuenburg Ende des 19. Jahrhunderts",
    },
    {
      year: "1895",
      title: "Gründung des ESV",
      body: [
        "Am 11. März 1895 werden die Statuten im Café Born in Bern beraten. Am 18. August bestätigt die Versammlung in Biel die Gründung des Eidgenössischen Schwingerverbands (ESV).",
        "Erwin Zschokke gehört zu den wichtigsten Initianten, Fritz Flück wird erster Obmann. Der Verband koordiniert Feste und Ausbildung, legt gemeinsame Regeln fest und gibt dem Sport eine nationale Struktur.",
      ],
      image: milestones.zschokke,
      imageAlt: "Porträt von Erwin Zschokke, Mitinitiator des ESV",
    },
    {
      year: "1895-2000",
      title: "Technisches und gesellschaftliches Wachstum",
      body: [
        "Einheitliche Regeln, Leiter- und Kampfrichterkurse sowie regelmässige Wettkämpfe festigen die Sportart. Klubs und Verbände stützen sich auf Freiwilligenarbeit und eine enge regionale Verankerung.",
        "Presse und Radio machen die Feste einem immer breiteren Publikum bekannt. Ende des 20. Jahrhunderts ziehen die wichtigsten Anlässe bereits Zehntausende von Zuschauern an.",
      ],
      image: milestones.esaf1989,
      imageAlt: "Eidgenössisches Schwingfest 1989",
    },
    {
      year: "Seit 2000",
      title: "Medienboom und moderne Entwicklung",
      body: [
        "Seit 2004 wird das Eidgenössische Schwingfest vollständig live im Fernsehen übertragen und erreicht rund eine Million Zuschauerinnen und Zuschauer. Athletik und Technikanalyse entwickeln sich stark weiter: Der Status bleibt amateurhaft, doch die Spitze trainiert oft halbprofessionell.",
        "Diese Dynamik begleitet auch die Verbreitung im Tessin und im Jura und vervollständigt die Präsenz in allen 26 Kantonen.",
      ],
      image: milestones.esaf2022,
      imageAlt: "Fernsehübertragung am Eidgenössischen Schwingfest 2022",
    },
  ],
  otherSports: {
    label: "Die weiteren Nationalsportarten",
    title: "Älplerspiele, Kraft und Präzision.",
    items: [
      {
        title: "Steinstossen",
        body: "Der Athlet stösst einen Stein aus dem Stand oder mit Anlauf möglichst weit. In der Schweiz ist das Steinstossen seit dem Mittelalter belegt und seit 1805 eng mit dem Unspunnenfest verbunden. Der berühmte Unspunnenstein wiegt 83.5 kg.",
        image: otherSports.steinstossen,
        imageAlt: "Athlet beim Steinstossen",
      },
      {
        title: "Hornussen",
        body: "Eine Mannschaft schlägt eine kleine Scheibe, den Nouss, möglichst weit ins gegnerische Ries. Die andere versucht, ihn im Flug mit hölzernen Fangschindeln abzuwehren, bevor er den Boden berührt. Der erste belegte Wettkampf stammt aus dem Jahr 1655.",
        image: otherSports.hornussen,
        imageAlt: "Mannschaft beim Hornussen im Ries",
      },
    ],
  },
} satisfies OriginsContent;
