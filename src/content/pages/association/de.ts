import type { AssociationPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { associationMedia } from "./schema";

const { stats, foundedYear, training } = clubInfo;

export const associationDe = {
  meta: {
    title: "Verein und Vorstand · Tessiner Kantonal-Schwingerverband",
    description: `Über uns, Mannschaft, Vorstand, Ehrenmitglieder sowie ISV- und ESV-Zugehörigkeit des ${foundedYear} gegründeten Tessiner Kantonal-Schwingerverbands (TKSV).`,
    ogImage: {
      url: associationMedia.team,
      alt: "Mannschaft und Leiter des Tessiner Kantonal-Schwingerverbands",
    },
  },
  label: "Über uns",
  title: "Ein Verband, viele Menschen, eine Leidenschaft.",
  lead: "Der TKSV fördert und verbreitet das Schwingen im Tessin und begleitet Jung- und Aktivschwinger in einem Sport voller Technik, Mut und Respekt.",
  bodyParagraphs: [
    `Am 13. August ${foundedYear} gegründet, pflegt der Tessiner Kantonal-Schwingerverband den Sportbetrieb und die Verbundenheit mit der Region. Wir gehören dem Innerschweizer Schwingerverband (ISV) und dem Eidgenössischen Schwingerverband (ESV) an.`,
    `Heute zählen wir ${stats.activeWrestlers} Aktivschwinger, ${stats.youthWrestlers} Jungschwinger, ${stats.committeeMembers} Vorstandsmitglieder, ${stats.honourMembers} Ehrenmitglieder und ${stats.passiveMembers} Passivmitglieder.`,
  ],
  milestonesSummary: "Vom Neubeginn in Tenero über zwei Tessiner Kantonalschwingfeste bis zur eigenen Schwinghalle in Sigirino 2026.",
  clubNumbers: [
    {
      value: String(foundedYear),
      label: "Gründung im Tessin",
    },
    {
      value: training.sawdustAreaShort,
      label: "Sägemehlplatz",
    },
    {
      value: String(stats.activeWrestlers + stats.youthWrestlers),
      label: "Aktiv- und Jungschwinger",
    },
    {
      value: String(stats.passiveMembers),
      label: "Passivmitglieder",
    },
  ],
  teamHeading: "Unser Team",
  teamBody: "Jung- und Aktivschwinger trainieren jeden Donnerstag gemeinsam in der Schwinghalle Sigirino, vereint durch Technik, Einsatz und Kameradschaft.",
  images: {
    flag: {
      src: associationMedia.flag,
      alt: "Fahne des Tessiner Kantonal-Schwingerverbands",
    },
    team: {
      src: associationMedia.team,
      alt: "Jung- und Aktivschwinger des TKSV",
    },
  },
  committeeLabel: "Die Menschen hinter dem Verband",
  committeeHeading: "Der Vorstand",
  committeeLead: "Gesichter, Aufgaben und direkte Kontakte. Wir helfen dir gerne weiter bei Fragen zu Training, Mitgliedschaft, Anlässen oder Partnerschaften.",
  writeViaClub: "Über den TKSV schreiben",
  honourHeading: "Ehrenmitglieder",
  historyCta: "Geschichte des TKSV von 1895 bis 2026 lesen",
} satisfies AssociationPageContent;
