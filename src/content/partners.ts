import type { LocalizedText } from "@/types/locale";

export interface PartnerItem {
  id: string;
  name: string;
  tier: "main" | "supporter";
  logo: string;
  url: string;
  description: LocalizedText;
}

export const partners: PartnerItem[] = [
  {
    id: "cetra",
    name: "Cetra Alimentari SA",
    tier: "main",
    logo: "/images/partners/cetra.png",
    url: "https://cetra.ch/",
    description: {
      it: "Azienda alimentare ticinese che sostiene l'attività sportiva e la crescita dei giovani lottatori.",
      de: "Das Tessiner Lebensmittelunternehmen unterstützt den Schwingbetrieb und die Nachwuchsförderung.",
    },
  },
  {
    id: "bulloni",
    name: "Bulloni Costruzioni Sagl",
    tier: "supporter",
    logo: "/images/partners/bulloni-costruzioni.png",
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
    url: "https://www.local.ch/it/d/biasca/6710/podologo/podologo-infermiere-podoli-di-angelo-lini-a18k-0_wbjNTjrFGbGKP2Q",
    description: {
      it: "Ambulatorio di podologia · Biasca",
      de: "Podologiepraxis · Biasca",
    },
  },
];
