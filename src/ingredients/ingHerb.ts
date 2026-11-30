import type { IngredientItem } from "../types";

type IngId =
  //// HERBS ////
  | "dill"
  | "thyme"
  | "marjoram"
  | "herbes_de_provence"
  | "wild_garlic"
  | "bay_leaf"
  | "caraway"
  | "savory"
  | "oregano"
  | "basil"
  | "coriander"
  | "rosemary"
  | "lovage"
  | "caucasian_herbs"
  | "fennel"
  | "transylvanian_herbs"
  | "thai_herbs"
  | "dalmatian_herbs"
  | "sage"
  | "tarragon"

  //// FRESH ////
  | "chives"
  | "parsley"
  | "spring_onion"
  | "cress"
  | "fresh_basil"
  | "lemongrass"
  | "fresh_coriander"
  | "fresh_mint"
  | "fresh_dill"
  | "greens_mix"

  //// SPROUTS ////
  | "radish_sprouts";

export const iHRB: Record<IngId, IngredientItem> = {
  //// HERBS ////

  dill: {
    name: "Koperek",
    type: "hrb",
    color: "#4CAF50",
    kcalPer100g: 43,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [1.1, 7, 3.5],
    price: 326,
  },

  thyme: {
    name: "Tymianek",
    type: "hrb",
    color: "#6D8F4E",
    kcalPer100g: 276,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [7.4, 63, 9],
    price: 311.3,
  },

  marjoram: {
    name: "Majeranek",
    type: "hrb",
    color: "#7CB342",
    kcalPer100g: 271,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [7, 61, 13],
    price: 161.3,
  },

  herbes_de_provence: {
    name: "Zioła prowansalskie",
    type: "hrb",

    color: "#8BC34A",
    kcalPer100g: 241,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [6, 50, 10],
    price: 180,
  },

  wild_garlic: {
    name: "Czosnek niedźwiedzi",
    type: "hrb",
    color: "#66BB6A",
    kcalPer100g: 42,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [0.7, 8, 2.4],
    price: 296,
  },

  bay_leaf: {
    name: "Liść laurowy",
    type: "hrb",
    color: "#5D8C3A",
    kcalPer100g: 313,
    unitWeights: {
      lst: 1,
      szt: 1,
    },
    nutrientsPer100g: [8.4, 75, 8],
    price: 258,
  },

  caraway: {
    name: "Kminek",
    type: "hrb",
    color: "#795548",
    kcalPer100g: 333,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [14.6, 50, 20],
    price: 114,
  },

  savory: {
    name: "Cząber",
    type: "hrb",
    color: "#689F38",
    kcalPer100g: 287,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [5.9, 69, 6.7],
    price: 228,
  },

  oregano: {
    name: "Oregano",
    type: "hrb",
    color: "#558B2F",
    kcalPer100g: 306,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [10, 64, 11],
    price: 143.3,
  },

  basil: {
    name: "Bazylia",
    type: "hrb",
    color: "#2E7D32",
    kcalPer100g: 233,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [4, 61, 23],
    price: 129,
  },

  coriander: {
    name: "Kolendra",
    type: "hrb",
    color: "#81C784",
    kcalPer100g: 298,
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    nutrientsPer100g: [18, 55, 12],
    price: 134,
  },

  rosemary: {
    name: "Rozmaryn",
    type: "hrb",
    color: "#baa067",
    kcalPer100g: 131,
    unitWeights: {
      lzi: 2,
    },
    nutrientsPer100g: [3.3, 21, 5.9],
  },

  lovage: {
    name: "Lubczyk",
    type: "hrb",
    color: "#4F7D32",
    kcalPer100g: 20,
    nutrientsPer100g: [0.4, 4.1, 3.0],
    unitWeights: {
      lzi: 1,
    },
  },

  caucasian_herbs: {
    name: "Zioła kaukaskie",
    type: "hrb",
    color: "#588157",
    kcalPer100g: 265,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [8.5, 52.0, 9.5],
    price: 180,
  },

  fennel: {
    name: "Koper włoski",
    type: "hrb",
    color: "#8FA363",
    kcalPer100g: 345,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [15.8, 52.3, 14.9],
    price: 114,
  },

  transylvanian_herbs: {
    name: "Zioła transylwańskie",
    type: "hrb",
    color: "#795548",
    kcalPer100g: 260,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [8.0, 55.0, 10.0],
    price: 152,
  },

  thai_herbs: {
    name: "Zioła tajskie",
    type: "hrb",
    color: "#4CAF50",
    kcalPer100g: 270,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [9.0, 50.0, 10.0],
    price: 152,
  },

  sage: {
    name: "Szałwia",
    type: "hrb",
    color: "#7CB342",
    kcalPer100g: 315,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [10.6, 60.7, 12.8],
    price: 253,
  },

  dalmatian_herbs: {
    name: "Zioła dalmatyńskie",
    type: "hrb",
    color: "#689F38",
    kcalPer100g: 260,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [8.0, 55.0, 10.0],
    price: 253,
  },

  tarragon: {
    name: "Estragon",
    type: "hrb",
    color: "#558B2F",
    kcalPer100g: 295,
    unitWeights: {
      lzi: 1,
    },
    nutrientsPer100g: [22.8, 50.2, 7.2],
    price: 289,
  },

  //// FRESH ////

  chives: {
    name: "Szczypiorek",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4CAF50",
    kcalPer100g: 30,
    unitWeights: {
      lz: 3,
      peto: 50,
    },
    nutrientsPer100g: [0.7, 4.4, 3.3],
    price: 100,
  },

  parsley: {
    name: "Natka Pietruszki",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#2E7D32",
    kcalPer100g: 36,
    unitWeights: {
      peto: 30,
      lst: 1,
      lzi: 3,
      lz: 9,
    },
    nutrientsPer100g: [0.8, 6.3, 3],
    price: 100,
  },

  spring_onion: {
    name: "Cebulka zielona",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#81C784",
    kcalPer100g: 32,
    unitWeights: {
      peto: 100,
    },
    nutrientsPer100g: [1.8, 7.3, 2.6],
  },

  cress: {
    name: "Rzeżucha",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#66BB6A",
    kcalPer100g: 32,
    nutrientsPer100g: [0.7, 5.5, 2.6],
  },

  fresh_basil: {
    name: "Liście bazylii",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#43A047",
    kcalPer100g: 23,
    unitWeights: {
      lst: 0.5,
      lz: 2,
      peto: 30,
    },
    nutrientsPer100g: [0.6, 2.7, 3.2],
    price: 260,
  },

  lemongrass: {
    name: "Trawa cytrynowa",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#8BC34A",
    kcalPer100g: 99,
    unitWeights: {
      szt: 20,
    },
    nutrientsPer100g: [0.5, 25.3, 1.8],
    price: 106.5,
  },

  fresh_coriander: {
    name: "Świeża kolendra",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4CAF50",
    kcalPer100g: 23,
    unitWeights: {
      lz: 1,
      peto: 30,
    },
    nutrientsPer100g: [0.5, 3.7, 2.1],
    price: 260,
  },

  fresh_mint: {
    name: "Świeża mięta",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4A7C32",
    kcalPer100g: 70,
    nutrientsPer100g: [0.9, 14.9, 3.8],
    unitWeights: {
      peto: 25,
      lst: 0.5,
      lz: 2,
    },
    price: 100,
  },

  fresh_dill: {
    name: "Świeży koperek",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4CAF50",
    kcalPer100g: 43,
    unitWeights: {
      szk: 10,
    },
    nutrientsPer100g: [1, 7, 4],
  },

  greens_mix: {
    name: "Mix zieleniny",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#66BB6A",
    kcalPer100g: 35,
    unitWeights: {
      szk: 10,
    },
    nutrientsPer100g: [1, 6, 3],
    price: 66.7,
  },

  //// SPROUTS ////

  radish_sprouts: {
    name: "Kiełki rzodkiewki",
    type: "hrb",
    isVeg: true,
    subType: "spr",
    color: "#D8B7B7",
    kcalPer100g: 43,
    nutrientsPer100g: [0.7, 4.1, 3.8],
  },
};
