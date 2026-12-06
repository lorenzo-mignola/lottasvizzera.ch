import type { LocalizedText } from "@/types/locale";

export interface PartnerItem {
  id: string;
  name: string;
  tier: "main" | "supporter";
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoSurface: "dark" | "white" | "blue";
  url: string;
  description: LocalizedText;
}

export const partners: PartnerItem[] = [
  {
    id: "cetra",
    name: "Cetra Alimentari SA",
    tier: "main",
    logo: "/images/partners/cetra.png",
    logoWidth: 899,
    logoHeight: 628,
    logoSurface: "white",
    url: "https://cetra.ch/",
    description: {
      it: "Sponsor principale dell'ATLS: sostiene in modo decisivo l'attività sportiva, la palestra e la crescita dei giovani lottatori in Ticino.",
      de: "Hauptsponsor des TKSV: unterstützt massgeblich den Trainingsbetrieb, die Schwinghalle und die Nachwuchsförderung im Tessin.",
    },
  },
  {
    id: "bulloni",
    name: "Bulloni Costruzioni Sagl",
    tier: "supporter",
    logo: "/images/partners/bulloni-costruzioni.png",
    logoWidth: 494,
    logoHeight: 245,
    logoSurface: "white",
    url: "https://www.bullonicostruzioni.ch/servizi-ristrutturazioni",
    description: {
      it: "Costruzioni e ristrutturazioni · Isone",
      de: "Bau und Renovationen · Isone",
    },
  },
  {
    id: "podoli",
    name: "Podolí di Angelo Lini",
    tier: "supporter",
    logo: "/images/partners/podoli-angelo-lini.png",
    logoWidth: 144,
    logoHeight: 88,
    logoSurface: "blue",
    url: "https://www.local.ch/it/d/biasca/6710/podologo/podologo-infermiere-podoli-di-angelo-lini-a18k-0_wbjNTjrFGbGKP2Q",
    description: {
      it: "Ambulatorio infermieristico e podologico · Biasca",
      de: "Podologie- und Pflegepraxis · Biasca",
    },
  },
];
