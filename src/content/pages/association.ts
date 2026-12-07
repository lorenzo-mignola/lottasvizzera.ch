import type { Locale, Localized } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { localize } from "@/types/locale";

const { stats, foundedYear, training } = clubInfo;

const associationPageData = {
  meta: {
    title: {
      it: "Associazione Ticinese di Lotta Svizzera e Comitato · ATLS",
      de: "Verein und Vorstand · Tessiner Kantonal-Schwingerverband",
    },
    description: {
      it: `Chi siamo, squadra, Comitato, Membri d’onore e affiliazione ISV ed ESV dell’Associazione Ticinese di Lotta Svizzera fondata nel ${foundedYear}.`,
      de: `Über uns, Mannschaft, Vorstand, Ehrenmitglieder sowie ISV- und ESV-Zugehörigkeit des ${foundedYear} gegründeten Tessiner Kantonal-Schwingerverbands (TKSV).`,
    },
    ogImage: {
      url: "/images/site/squadra.webp",
      alt: {
        it: "Squadra e monitori dell'Associazione Ticinese di Lotta Svizzera",
        de: "Mannschaft und Leiter des Tessiner Kantonal-Schwingerverbands",
      },
    },
  },
  label: { it: "Chi siamo", de: "Über uns" },
  title: {
    it: "Un’associazione, tante persone, una passione.",
    de: "Ein Verband, viele Menschen, eine Leidenschaft.",
  },
  lead: {
    it: "L’ATLS promuove e diffonde la lotta svizzera in Ticino, accompagnando giovani e attivi in uno sport di tecnica, coraggio e rispetto.",
    de: "Der TKSV fördert und verbreitet das Schwingen im Tessin und begleitet Jung- und Aktivschwinger in einem Sport voller Technik, Mut und Respekt.",
  },
  bodyParagraphs: [
    {
      it: `Fondata il 13 agosto ${foundedYear}, l’Associazione Ticinese di Lotta Svizzera cura la pratica sportiva e mantiene vivo il legame con il territorio. Siamo affiliati all’associazione regionale della Svizzera centrale (ISV) e alla federazione nazionale (ESV).`,
      de: `Am 13. August ${foundedYear} gegründet, pflegt der Tessiner Kantonal-Schwingerverband den Sportbetrieb und die Verbundenheit mit der Region. Wir gehören dem Innerschweizer Schwingerverband (ISV) und dem Eidgenössischen Schwingerverband (ESV) an.`,
    },
    {
      it: `Oggi contiamo ${stats.activeWrestlers} lottatori attivi, ${stats.youthWrestlers} giovani lottatori, ${stats.committeeMembers} membri di Comitato, ${stats.honourMembers} membri d’onore e ${stats.passiveMembers} membri passivi che sostengono la nostra attività tutto l’anno.`,
      de: `Heute zählen wir ${stats.activeWrestlers} Aktivschwinger, ${stats.youthWrestlers} Jungschwinger, ${stats.committeeMembers} Vorstandsmitglieder, ${stats.honourMembers} Ehrenmitglieder und ${stats.passiveMembers} Passivmitglieder.`,
    },
  ],
  milestonesSummary: {
    it: "Dalle prime prove al CST di Tenero fino alle due Feste cantonali e alla palestra di Sigirino aperta nel 2026.",
    de: "Vom Neubeginn in Tenero über zwei Tessiner Kantonalschwingfeste bis zur eigenen Schwinghalle in Sigirino 2026.",
  },
  clubNumbers: [
    {
      value: String(foundedYear),
      label: { it: "Fondazione in Ticino", de: "Gründung im Tessin" },
    },
    {
      value: training.sawdustAreaShort,
      label: { it: "Campo in segatura", de: "Sägemehlplatz" },
    },
    {
      value: String(stats.activeWrestlers + stats.youthWrestlers),
      label: { it: "Lottatori attivi e giovani", de: "Aktiv- und Jungschwinger" },
    },
    {
      value: String(stats.passiveMembers),
      label: { it: "Membri passivi", de: "Passivmitglieder" },
    },
  ],
  teamHeading: { it: "La nostra squadra", de: "Unser Team" },
  teamBody: {
    it: "Giovani e attivi si allenano insieme ogni giovedì nella palestra di Sigirino, condividendo fatica, tecnica e amicizia.",
    de: "Jung- und Aktivschwinger trainieren jeden Donnerstag gemeinsam in der Schwinghalle Sigirino, vereint durch Technik, Einsatz und Kameradschaft.",
  },
  images: {
    flag: {
      src: "/images/site/bandiera-atls.webp",
      alt: {
        it: "Bandiera dell’Associazione Ticinese di Lotta Svizzera",
        de: "Fahne des Tessiner Kantonal-Schwingerverbands",
      },
    },
    team: {
      src: "/images/site/squadra.webp",
      alt: {
        it: "Il gruppo di giovani e attivi dell’ATLS",
        de: "Jung- und Aktivschwinger des TKSV",
      },
    },
  },
  committeeLabel: {
    it: "Le persone dietro l’associazione",
    de: "Die Menschen hinter dem Verband",
  },
  committeeHeading: { it: "Il Comitato", de: "Der Vorstand" },
  committeeLead: {
    it: "Volti, ruoli e contatti diretti. Siamo a disposizione per qualsiasi domanda su allenamenti, iscrizioni, eventi o collaborazioni.",
    de: "Gesichter, Aufgaben und direkte Kontakte. Wir helfen dir gerne weiter bei Fragen zu Training, Mitgliedschaft, Anlässen oder Partnerschaften.",
  },
  writeViaClub: { it: "Scrivi tramite ATLS", de: "Über den TKSV schreiben" },
  honourHeading: { it: "Membri d’onore", de: "Ehrenmitglieder" },
  historyCta: {
    it: "Scopri la storia dell’ATLS dal 1895 al 2026",
    de: "Geschichte des TKSV von 1895 bis 2026 lesen",
  },
};

export type AssociationPageContent = Localized<typeof associationPageData>;

export function getAssociationPageContent(locale: Locale): AssociationPageContent {
  return localize(associationPageData, locale);
}
