import type { IngredientItem } from "../types";

type IngId =
  //// 1. RYBY ŚWIEŻE I FILETY ////
  | "pollock"
  | "hake"
  | "halibut"
  | "panga"
  | "carp"
  | "rainbow_trout"
  | "dorada"
  | "cod_fillet" // fillet_cod
  | "salmon_fillet" // fillet_salmon
  | "rainbow_trout_fillet" // fillet_rainbow_trout

  //// 2. RYBY WĘDZONE, PRZETWORZONE I Z PUSZKI ////
  | "smoked_salmon" // salmon_smoked
  | "smoked_mackerel" // mackerel_smoked
  | "fish_sticks"
  | "canned_tuna" // tuna_canned
  | "sardines_in_oil"
  | "herring_in_oil"
  | "herring_in_tomato_sauce"
  | "herring_in_vinegar"
  | "pickled_herring" // herring_pickled
  | "mackerel_in_tomato_sauce"
  | "anchovies"

  //// 3. OWOCE MORZA ////
  | "shrimp"
  | "surimi"
  | "frozen_squid" // squid_frozen
  | "squid_frozen_ready" // squid_breaded_frozen
  | "frozen_octopus" // octopus_frozen
  | "frozen_seafood_mix"; // seafood_mix_frozen

export const iFSH: Record<IngId, IngredientItem> = {
  //// 1. RYBY ŚWIEŻE I FILETY ////
  pollock: {
    name: "Mintaj",
    type: "fsh",
    color: "#ECEFF1",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 68,
    nutrientsPer100g: [0.8, 0, 15.1],
    price: 54.9,
    verified: true,
  },

  hake: {
    name: "Morszczuk",
    type: "fsh",
    color: "#ECEFF1",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 90,
    nutrientsPer100g: [0.8, 1, 18],
  },

  halibut: {
    name: "Halibut",
    type: "fsh",
    color: "#E0E0E0",
    unitWeights: {
      szt: 400,
    },
    kcalPer100g: 140,
    nutrientsPer100g: [0, 8, 20],
  },

  panga: {
    name: "Panga",
    type: "fsh",
    color: "#ECEFF1",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 92,
    nutrientsPer100g: [0, 2, 16],
  },

  carp: {
    name: "Karp",
    type: "fsh",
    color: "#A1887F",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 127,
    nutrientsPer100g: [5, 3, 20],
  },

  rainbow_trout: {
    name: "Pstrąg tęczowy",
    type: "fsh",
    color: "#FF8A65",
    unitWeights: {
      szt: 350,
      opak: 700,
    },
    kcalPer100g: 162,
    nutrientsPer100g: [10, 0, 18.1],
    price: 36.9,
    verified: true,
  },

  dorada: {
    name: "Dorada",
    type: "fsh",
    color: "#FFB74D",
    unitWeights: {
      szt: 400,
      opak: 800,
    },
    kcalPer100g: 115,
    nutrientsPer100g: [3.5, 0, 20],
    price: 54.9,
  },

  cod_fillet: {
    name: "Filet z dorsza",
    type: "fsh",
    color: "#F5F5F5",
    unitWeights: {
      szt: 200,
    },
    kcalPer100g: 82,
    nutrientsPer100g: [0.5, 0.2, 18],
    price: 80,
  },

  salmon_fillet: {
    name: "Filet z łososia",
    type: "fsh",
    color: "#FF7043",
    unitWeights: {
      szt: 200,
      opak: 500,
    },
    kcalPer100g: 242,
    nutrientsPer100g: [18, 0, 20],
    price: 80,
    verified: true,
  },

  rainbow_trout_fillet: {
    name: "Filet z pstrąga tęczowego",
    type: "fsh",
    color: "#FF8A65",
    unitWeights: {
      szt: 350,
      opak: 700,
    },
    kcalPer100g: 148,
    nutrientsPer100g: [7, 0, 20],
    price: 60,
  },

  //// 2. RYBY WĘDZONE, PRZETWORZONE I Z PUSZKI ////
  smoked_salmon: {
    name: "Łosoś wędzony",
    type: "fsh",
    color: "#FF8A65",
    unitWeights: {
      opak: 100,
      plas: 30,
    },
    kcalPer100g: 176,
    nutrientsPer100g: [11, 0, 19],
    price: 120,
    verified: true,
  },

  smoked_mackerel: {
    name: "Makrela wędzona",
    type: "fsh",
    color: "#78909C",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 305,
    nutrientsPer100g: [25, 0, 19],
  },

  fish_sticks: {
    name: "Paluszki rybne",
    type: "fsh",
    color: "#F76707",
    unitWeights: {
      szt: 30,
    },
    kcalPer100g: 220,
    nutrientsPer100g: [12, 10, 13],
  },

  canned_tuna: {
    name: "Tuńczyk w sosie własnym",
    type: "fsh",
    subType: "can",
    color: "#B79268",
    unitWeights: {
      opak: 160,
    },
    kcalPer100g: 120,
    nutrientsPer100g: [1, 0, 26],
  },

  sardines_in_oil: {
    name: "Sardynki w oleju",
    type: "fsh",
    subType: "can",
    color: "#FCC419",
    unitWeights: {
      opak: 120,
    },
    kcalPer100g: 208,
    nutrientsPer100g: [11, 11, 25],
  },

  herring_in_oil: {
    name: "Śledź w oleju",
    type: "fsh",
    subType: "can",
    color: "#FCC419",
    unitWeights: {
      opak: 150,
    },
    kcalPer100g: 230,
    nutrientsPer100g: [17, 20, 16],
  },

  herring_in_tomato_sauce: {
    name: "Śledź w sosie pomidorowym",
    type: "fsh",
    subType: "can",
    color: "#D84315",
    unitWeights: {
      opak: 150,
    },
    kcalPer100g: 165,
    nutrientsPer100g: [12, 8, 12],
  },

  herring_in_vinegar: {
    name: "Śledź w occie",
    type: "fsh",
    subType: "can",
    color: "#CFD8DC",
    unitWeights: {
      opak: 150,
    },
    kcalPer100g: 120,
    nutrientsPer100g: [13, 2, 10],
  },

  pickled_herring: {
    name: "Śledzie w occie",
    type: "fsh",
    subType: "can",
    color: "#90A4AE",
    unitWeights: {
      szt: 40,
      opak: 500,
    },
    kcalPer100g: 170,
    nutrientsPer100g: [11, 2, 15],
  },

  mackerel_in_tomato_sauce: {
    name: "Makrela w sosie pomidorowym",
    type: "fsh",
    subType: "can",
    color: "#D84315",
    unitWeights: {
      opak: 175,
    },
    kcalPer100g: 180,
    nutrientsPer100g: [12, 5.1, 13],
    verified: true,
  },

  anchovies: {
    name: "Anchovies",
    type: "fsh",
    subType: "can",
    color: "#8C6F55",
    unitWeights: {
      szt: 3,
    },
    kcalPer100g: 210,
    nutrientsPer100g: [10, 0, 29],
  },

  //// 3. OWOCE MORZA ////
  shrimp: {
    name: "Krewetki",
    type: "fsh",
    subType: "sea",
    color: "#F6A58A",
    unitWeights: {
      szt: 15,
      opak: 250,
    },
    kcalPer100g: 85,
    nutrientsPer100g: [1.1, 0, 21],
    price: 110,
    verified: true,
  },

  surimi: {
    name: "Surimi",
    type: "fsh",
    subType: "sea",
    color: "#E58B72",
    unitWeights: {
      szt: 15,
      opak: 350,
    },
    kcalPer100g: 136,
    nutrientsPer100g: [4.9, 15.3, 8.3],
    price: 22.8,
    verified: true,
  },

  frozen_squid: {
    name: "Kalmary mrożone",
    type: "fsh",
    subType: "sea",
    color: "#E8D8CC",
    kcalPer100g: 45,
    nutrientsPer100g: [0.6, 0.1, 9.9],
    price: 57.3,
    verified: true,
  },

  squid_frozen_ready: {
    name: "Panierowane krążki kalmarowe",
    type: "fsh",
    subType: "sea",
    color: "#E09A66",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 225,
    nutrientsPer100g: [9.7, 28, 5.8],
    price: 32,
    verified: true,
  },

  frozen_octopus: {
    name: "Ośmiornica mrożona",
    type: "fsh",
    subType: "sea",
    color: "#4A148C",
    unitWeights: {
      opak: 500,
      szt: 300,
    },
    kcalPer100g: 82,
    nutrientsPer100g: [1.4, 2, 15],
  },

  frozen_seafood_mix: {
    name: "Mrożone owoce morza",
    type: "fsh",
    subType: "sea",
    color: "#E0C4BC",
    kcalPer100g: 85,
    nutrientsPer100g: [1.6, 2, 16],
    price: 62.5,
    verified: true,
  },
};
