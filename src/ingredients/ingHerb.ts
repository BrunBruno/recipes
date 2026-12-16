import type { IngredientItem } from "../types";

type IngId =
  //// 1. ZIOŁA SUSZONE I PRZYPRAWOWE ////
  | "dill"
  | "thyme"
  | "marjoram"
  | "oregano"
  | "basil"
  | "rosemary"
  | "sage"
  | "tarragon"
  | "savory"
  | "lovage"
  | "coriander"
  | "fennel"
  | "caraway"
  | "bay_leaf"
  | "wild_garlic"

  //// 2. MIESZANKI ZIOŁOWE ////
  | "herbes_de_provence" // herbs_provence
  | "caucasian_herbs" // herbs_caucasian
  | "transylvanian_herbs" // herbs_transylvanian
  | "thai_herbs" // herbs_thai
  | "dalmatian_herbs" // herbs_dalmatian

  //// 3. ZIOŁA ŚWIEŻE I ZIELENINA ////
  | "chives"
  | "parsley"
  | "spring_onion"
  | "fresh_dill" // dill_fresh
  | "fresh_basil" // basil_fresh
  | "fresh_coriander" // coriander_fresh
  | "fresh_mint" // mint_fresh
  | "lemongrass"
  | "cress"
  | "greens_mix"

  //// 4. KIEŁKI ////
  | "radish_sprouts"; // sprouts_radish

export const iHRB: Record<IngId, IngredientItem> = {
  //// 1. ZIOŁA SUSZONE I PRZYPRAWOWE ////
  dill: {
    name: "Koperek",
    type: "hrb",
    color: "#4CAF50",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [1.1, 7, 3.5],
    price: 326,
  },

  thyme: {
    name: "Tymianek",
    type: "hrb",
    color: "#6D8F4E",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 276,
    nutrientsPer100g: [7.4, 63, 9],
    price: 311.3,
  },

  marjoram: {
    name: "Majeranek",
    type: "hrb",
    color: "#7CB342",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 271,
    nutrientsPer100g: [7, 61, 13],
    price: 161.3,
  },

  oregano: {
    name: "Oregano",
    type: "hrb",
    color: "#558B2F",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 306,
    nutrientsPer100g: [10, 64, 11],
    price: 143.3,
  },

  basil: {
    name: "Bazylia",
    type: "hrb",
    color: "#2E7D32",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 233,
    nutrientsPer100g: [4, 61, 23],
    price: 129,
  },

  rosemary: {
    name: "Rozmaryn",
    type: "hrb",
    color: "#baa067",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 131,
    nutrientsPer100g: [3.3, 21, 5.9],
  },

  sage: {
    name: "Szałwia",
    type: "hrb",
    color: "#7CB342",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 315,
    nutrientsPer100g: [10.6, 60.7, 12.8],
    price: 253,
  },

  tarragon: {
    name: "Estragon",
    type: "hrb",
    color: "#558B2F",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 295,
    nutrientsPer100g: [22.8, 50.2, 7.2],
    price: 289,
  },

  savory: {
    name: "Cząber",
    type: "hrb",
    color: "#689F38",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 287,
    nutrientsPer100g: [5.9, 69, 6.7],
    price: 228,
  },

  lovage: {
    name: "Lubczyk",
    type: "hrb",
    color: "#4F7D32",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 20,
    nutrientsPer100g: [0.4, 4.1, 3.0],
  },

  coriander: {
    name: "Kolendra",
    type: "hrb",
    color: "#81C784",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 298,
    nutrientsPer100g: [18, 55, 12],
    price: 134,
  },

  fennel: {
    name: "Koper włoski",
    type: "hrb",
    color: "#8FA363",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 345,
    nutrientsPer100g: [15.8, 52.3, 14.9],
    price: 114,
  },

  caraway: {
    name: "Kminek",
    type: "hrb",
    color: "#795548",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 333,
    nutrientsPer100g: [14.6, 50, 20],
    price: 114,
  },

  bay_leaf: {
    name: "Liść laurowy",
    type: "hrb",
    color: "#5D8C3A",
    unitWeights: {
      lst: 1,
      szt: 1,
    },
    kcalPer100g: 313,
    nutrientsPer100g: [8.4, 75, 8],
    price: 258,
  },

  wild_garlic: {
    name: "Czosnek niedźwiedzi",
    type: "hrb",
    color: "#66BB6A",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0.7, 8, 2.4],
    price: 296,
  },

  //// 2. MIESZANKI ZIOŁOWE ////
  herbes_de_provence: {
    name: "Zioła prowansalskie",
    type: "hrb",
    color: "#8BC34A",
    unitWeights: {
      lzi: 1,
      lz: 3,
    },
    kcalPer100g: 241,
    nutrientsPer100g: [6, 50, 10],
    price: 180,
  },

  caucasian_herbs: {
    name: "Zioła kaukaskie",
    type: "hrb",
    color: "#588157",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 265,
    nutrientsPer100g: [8.5, 52.0, 9.5],
    price: 180,
  },

  transylvanian_herbs: {
    name: "Zioła transylwańskie",
    type: "hrb",
    color: "#795548",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [8.0, 55.0, 10.0],
    price: 152,
  },

  thai_herbs: {
    name: "Zioła tajskie",
    type: "hrb",
    color: "#4CAF50",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 270,
    nutrientsPer100g: [9.0, 50.0, 10.0],
    price: 152,
  },

  dalmatian_herbs: {
    name: "Zioła dalmatyńskie",
    type: "hrb",
    color: "#689F38",
    unitWeights: {
      lzi: 1,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [8.0, 55.0, 10.0],
    price: 253,
  },

  //// 3. ZIOŁA ŚWIEŻE I ZIELENINA ////
  chives: {
    name: "Szczypiorek",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4CAF50",
    unitWeights: {
      lz: 3,
      peto: 50,
    },
    kcalPer100g: 30,
    nutrientsPer100g: [0.7, 4.4, 3.3],
    price: 100,
  },

  parsley: {
    name: "Natka Pietruszki",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#2E7D32",
    unitWeights: {
      peto: 30,
      lst: 1,
      lzi: 3,
      lz: 9,
    },
    kcalPer100g: 36,
    nutrientsPer100g: [0.8, 6.3, 3],
    price: 100,
  },

  spring_onion: {
    name: "Cebulka zielona",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#81C784",
    unitWeights: {
      peto: 100,
    },
    kcalPer100g: 32,
    nutrientsPer100g: [1.8, 7.3, 2.6],
  },

  fresh_dill: {
    name: "Świeży koperek",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4CAF50",
    unitWeights: {
      szk: 10,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [1, 7, 4],
  },

  fresh_basil: {
    name: "Liście bazylii",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#43A047",
    unitWeights: {
      lst: 0.5,
      lz: 2,
      peto: 30,
    },
    kcalPer100g: 23,
    nutrientsPer100g: [0.6, 2.7, 3.2],
    price: 260,
  },

  fresh_coriander: {
    name: "Świeża kolendra",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4CAF50",
    unitWeights: {
      lz: 1,
      peto: 30,
    },
    kcalPer100g: 23,
    nutrientsPer100g: [0.5, 3.7, 2.1],
    price: 260,
  },

  fresh_mint: {
    name: "Świeża mięta",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#4A7C32",
    unitWeights: {
      peto: 25,
      lst: 0.5,
      lz: 2,
    },
    kcalPer100g: 70,
    nutrientsPer100g: [0.9, 14.9, 3.8],
    price: 100,
  },

  lemongrass: {
    name: "Trawa cytrynowa",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#8BC34A",
    unitWeights: {
      szt: 20,
    },
    kcalPer100g: 99,
    nutrientsPer100g: [0.5, 25.3, 1.8],
    price: 106.5,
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

  greens_mix: {
    name: "Mix zieleniny",
    type: "hrb",
    isVeg: true,
    subType: "fhr",
    color: "#66BB6A",
    unitWeights: {
      szk: 10,
    },
    kcalPer100g: 35,
    nutrientsPer100g: [1, 6, 3],
    price: 66.7,
  },

  //// 4. KIEŁKI ////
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
