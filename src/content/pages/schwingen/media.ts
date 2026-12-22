export const schwingenMedia = {
  overview: {
    ogImage: "/images/site/mani-segatura.webp",
  },
  origins: {
    milestones: {
      losanna: "/images/schwingen/p01-losanna-medievale.webp",
      unspunnen1805: "/images/schwingen/p01-unspunnen-1805.webp",
      neuchatel: "/images/schwingen/p01-neuchatel.webp",
      zschokke: "/images/schwingen/p01-erwin-zschokke.webp",
      esaf1989: "/images/schwingen/p01-esaf-1989.webp",
      esaf2022: "/images/schwingen/p01-esaf-2022.webp",
    },
    otherSports: {
      steinstossen: "/images/schwingen/p01-lancio-pietra.webp",
      hornussen: "/images/schwingen/p01-hornussen.webp",
    },
  },
  rules: {
    basics: {
      goal: "/images/site/schiena-segatura.webp",
      schwinghosen: "/images/schwingen/p02-schwinghosen.webp",
      ring: "/images/schwingen/p02-cerchio-segatura.webp",
      clothing: "/images/schwingen/p02-abbigliamento.webp",
    },
    startingGrip: {
      step1: "/images/schwingen/p02-presa-1.webp",
      step2: "/images/schwingen/p02-presa-2.webp",
      step3: "/images/schwingen/p02-presa-3.webp",
    },
    scores: {
      perfectWin: { score: "10.00", symbol: "+" },
      win: { score: "9.75", symbol: "+" },
      strongDraw: { score: "9.00", symbol: "−" },
      draw: { score: "8.75", symbol: "−" },
      goodLoss: { score: "8.75", symbol: "0" },
      loss: { score: "8.50", symbol: "0" },
    },
    backContact: {
      nape: "/images/schwingen/p02-schiena-nuca.webp",
      pelvis: "/images/schwingen/p02-schiena-bacino.webp",
      leftShoulder: "/images/schwingen/p02-schiena-sinistra.webp",
      rightShoulder: "/images/schwingen/p02-schiena-destra.webp",
    },
  },
  techniques: {
    sequences: {
      kurz: {
        id: "kurz",
        images: [
          "/images/schwingen/p03-kurz-1.webp",
          "/images/schwingen/p03-kurz-2.webp",
          "/images/schwingen/p03-kurz-3.webp",
          "/images/schwingen/p03-kurz-4.webp",
        ],
      },
      uebersprung: {
        id: "uebersprung",
        images: [
          "/images/schwingen/p03-uebersprung-1.webp",
          "/images/schwingen/p03-uebersprung-2.webp",
          "/images/schwingen/p03-uebersprung-3.webp",
          "/images/schwingen/p03-uebersprung-4.webp",
        ],
      },
      huefter: {
        id: "huefter",
        images: [
          "/images/schwingen/p03-huefter-1.webp",
          "/images/schwingen/p03-huefter-2.webp",
          "/images/schwingen/p03-huefter-3.webp",
          "/images/schwingen/p03-huefter-4.webp",
        ],
      },
      brienzer: {
        id: "brienzer",
        images: [
          "/images/schwingen/p03-brienzer-1.webp",
          "/images/schwingen/p03-brienzer-2.webp",
          "/images/schwingen/p03-brienzer-3.webp",
          "/images/schwingen/p03-brienzer-4.webp",
        ],
      },
      bur: {
        id: "bur",
        images: [
          "/images/schwingen/p03-bur-1.webp",
          "/images/schwingen/p03-bur-2.webp",
          "/images/schwingen/p03-bur-3.webp",
        ],
      },
      combinazione: {
        id: "combinazione",
        images: [
          "/images/schwingen/p03-combinazione-1.webp",
          "/images/schwingen/p03-combinazione-2.webp",
          "/images/schwingen/p03-combinazione-3.webp",
          "/images/schwingen/p03-combinazione-4.webp",
        ],
      },
    },
    gripChange: "/images/schwingen/p03-cambio-presa.webp",
    bridge: [
      "/images/schwingen/p03-ponte-1.webp",
      "/images/schwingen/p03-ponte-2.webp",
    ],
  },
  federation: {
    regions: {
      bksv: {
        code: "BKSV",
        logo: "/images/schwingen/p04-logo-bksv.png",
      },
      isv: {
        code: "ISV",
        logo: "/images/schwingen/p04-logo-isv.png",
        isTicinoRegion: true,
      },
      nosv: {
        code: "NOSV",
        logo: "/images/schwingen/p04-logo-nosv.png",
      },
      nwsv: {
        code: "NWSV",
        logo: "/images/schwingen/p04-logo-nwsv.png",
      },
      swsv: {
        code: "SWSV",
        logo: "/images/schwingen/p04-logo-swsv.png",
      },
    },
    stats: {
      active: "2’811",
      youth: "3’359",
      clubs: "133",
    },
  },
  festivals: {
    awards: {
      zweig: "/images/schwingen/p05-zweig.webp",
      corona: "/images/schwingen/p05-corona.webp",
    },
    levels: {
      indoor: "/images/schwingen/p05-festa-indoor.webp",
      cantonal: "/images/schwingen/p05-biasca-cantonale.webp",
      regional: "/images/schwingen/p05-berna-burgdorf.webp",
      mountain: "/images/schwingen/p05-rigi-staffel.webp",
    },
    federal: {
      esaf: "/images/schwingen/p05-esaf-2025.webp",
      unspunnen: "/images/schwingen/p05-unspunnen-2017.webp",
      kilchberg: "/images/schwingen/p05-kilchberg-originale.webp",
    },
  },
  values: {
    coreGesture: [
      "/images/schwingen/p06-rispetto.webp",
      "/images/site/rispetto-giovani.webp",
    ],
    community: "/images/site/comunita-giovani.webp",
    gabentempel: [
      "/images/schwingen/p06-premi-sangallo.webp",
      "/images/schwingen/p06-siegermuni.webp",
    ],
    neutrality: "/images/schwingen/p06-gara.webp",
    crown: "/images/schwingen/p06-incoronazione.webp",
  },
} as const;
