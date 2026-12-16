import type { IngredientItem } from "../types";

type IngId =
  //// 1. CHIPSY, CHRUPKI I POPCORN ////
  | "snack_day_paprika"
  | "snack_day_cream"
  | "lays_pepper_sweet" // lays_paprika_sweet
  | "lays_green_onion"
  | "crunchips_sticks_ketchup"
  | "cheese_snacks"
  | "ready_popcorn" // popcorn_ready

  //// 2. CZEKOLADY I KREMY CZEKOLADOWE ////
  | "chocolate_white"
  | "chocolate_white_28"
  | "chocolate_milk"
  | "chocolate_dark"
  | "chocolate_dark_80"
  | "chocolate_shavings"
  | "chocolate_cream"
  | "nutella"

  //// 3. CIASTKA, WAFELKI I BATONY ////
  | "tea_biscuits" // biscuits_tea
  | "ladyfingers" // biscuits_ladyfingers
  | "delicje"
  | "milka_choco_cookies"
  | "gingerbread_with_icing"
  | "pryncypalki"
  | "wafers_cream"
  | "prince_polo"
  | "stroopwafel"
  | "snickers"
  | "twix"
  | "vanilla_halva" // halva_vanilla
  | "mini_croissant"

  //// 4. LODY I SORBETY ////
  | "vanilla_ice_cream" // ice_cream_vanilla
  | "cone_strawberry" // ice_cream_cone_strawberry
  | "raspberry_sorbet"; // sorbet_raspberry

export const iSNK: Record<IngId, IngredientItem> = {
  //// 1. CHIPSY, CHRUPKI I POPCORN ////
  snack_day_paprika: {
    name: "Snack Day Papryka",
    type: "snk",
    subType: "bag",
    color: "#D32F2F",
    unitWeights: {
      opak: 175,
    },
    kcalPer100g: 551,
    nutrientsPer100g: [34, 56, 3.5],
    price: 40,
    verified: true,
  },

  snack_day_cream: {
    name: "Snack Day Śmietana i Cebula",
    type: "snk",
    subType: "bag",
    color: "#F5E6B3",
    unitWeights: {
      opak: 175,
    },
    kcalPer100g: 556,
    nutrientsPer100g: [35, 55, 3.6],
    price: 40,
    verified: true,
  },

  lays_pepper_sweet: {
    name: "Lay's Słodka Papryka",
    type: "snk",
    subType: "bag",
    color: "#E67E22",
    unitWeights: {
      opak: 130,
    },
    kcalPer100g: 530,
    nutrientsPer100g: [33, 52, 6],
    price: 66,
  },

  lays_green_onion: {
    name: "Lay's Cebulka Zielona",
    type: "snk",
    subType: "bag",
    color: "#8BC34A",
    unitWeights: {
      opak: 130,
    },
    kcalPer100g: 516,
    nutrientsPer100g: [30, 52, 6.1],
    price: 66,
    verified: true,
  },

  crunchips_sticks_ketchup: {
    name: "Crunchips Sticks ketchupowe",
    type: "snk",
    subType: "bag",
    color: "#E8A05B",
    unitWeights: {
      opak: 70,
    },
    kcalPer100g: 510,
    nutrientsPer100g: [29, 54, 5.9],
    verified: true,
  },

  cheese_snacks: {
    name: "Chrupki serowe",
    type: "snk",
    subType: "bag",
    color: "#FFCA28",
    unitWeights: {
      opak: 130,
    },
    kcalPer100g: 513,
    nutrientsPer100g: [28, 58, 5.8],
    verified: true,
  },

  ready_popcorn: {
    name: "Popcorn",
    type: "snk",
    subType: "bag",
    color: "#FFF176",
    unitWeights: {
      opak: 100,
    },
    kcalPer100g: 480,
    nutrientsPer100g: [24, 55, 7],
    price: 21.5,
  },

  //// 2. CZEKOLADY I KREMY CZEKOLADOWE ////
  chocolate_white: {
    name: "Biała czekolada",
    type: "snk",
    subType: "cho",
    color: "#FFFDE7",
    unitWeights: {
      kst: 5,
      opak: 80,
    },
    kcalPer100g: 564,
    nutrientsPer100g: [35, 56, 6.1],
    price: 100,
    verified: true,
  },

  chocolate_white_28: {
    name: "Czekolada biała 28%",
    type: "snk",
    subType: "cho",
    color: "#FFF8E7",
    unitWeights: {
      kst: 100,
    },
    kcalPer100g: 540,
    nutrientsPer100g: [32, 58, 6],
  },

  chocolate_milk: {
    name: "Czekolada mleczna",
    type: "snk",
    subType: "cho",
    color: "#8D6E63",
    unitWeights: {
      kst: 100,
    },
    kcalPer100g: 534,
    nutrientsPer100g: [31, 55, 6.3],
    price: 100,
    verified: true,
  },

  chocolate_dark: {
    name: "Gorzka czekolada",
    type: "snk",
    subType: "cho",
    color: "#3E2723",
    unitWeights: {
      kst: 5,
      opak: 80,
    },
    kcalPer100g: 555,
    nutrientsPer100g: [45, 21, 11],
    price: 100,
    verified: true,
  },

  chocolate_dark_80: {
    name: "Gorzka czekolada 80%",
    type: "snk",
    subType: "cho",
    color: "#3E2723",
    unitWeights: {
      kst: 5,
      opak: 80,
    },
    kcalPer100g: 555,
    nutrientsPer100g: [45, 21, 10],
    price: 100,
    verified: true,
  },

  chocolate_shavings: {
    name: "Wiórki czekoladowe",
    type: "snk",
    subType: "cho",
    color: "#5A3825",
    unitWeights: {
      lzi: 1,
      lz: 8,
    },
    kcalPer100g: 550,
    nutrientsPer100g: [35, 50, 5],
  },

  chocolate_cream: {
    name: "Krem czekoladowy",
    type: "snk",
    subType: "cho",
    color: "#6D4C41",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 550,
    nutrientsPer100g: [34, 56.8, 2.9],
    verified: true,
  },

  nutella: {
    name: "Nutella",
    type: "snk",
    subType: "cho",
    color: "#5A3A2E",
    unitWeights: {
      lzi: 5,
      lz: 15,
      szk: 300,
    },
    kcalPer100g: 539,
    nutrientsPer100g: [30.9, 57.5, 6.3],
    price: 36.8,
    verified: true,
  },

  //// 3. CIASTKA, WAFELKI I BATONY ////
  tea_biscuits: {
    name: "Herbatniki",
    type: "snk",
    subType: "bis",
    color: "#D7B48A",
    unitWeights: {
      szt: 5,
      opak: 100,
    },
    kcalPer100g: 435,
    nutrientsPer100g: [11, 75, 7.5],
  },

  ladyfingers: {
    name: "Biszkopty",
    type: "snk",
    subType: "bis",
    color: "#E6B98C",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 378,
    nutrientsPer100g: [3.8, 76.5, 8.5],
    price: 20,
    verified: true,
  },

  delicje: {
    name: "Delicje",
    type: "snk",
    subType: "bis",
    color: "#8B5A2B",
    unitWeights: {
      szt: 13,
      opak: 147,
    },
    kcalPer100g: 389,
    nutrientsPer100g: [7.3, 74.2, 4.4],
  },

  milka_choco_cookies: {
    name: "Milka Choco Cookies",
    type: "snk",
    subType: "bis",
    color: "#6B3F99",
    unitWeights: {
      szt: 13,
      opak: 135,
    },
    kcalPer100g: 499,
    nutrientsPer100g: [25, 62, 6.3],
    price: 52,
    verified: true,
  },

  gingerbread_with_icing: {
    name: "Pierniczki z lukrem",
    type: "snk",
    subType: "bis",
    color: "#A1887F",
    unitWeights: {
      opak: 100,
    },
    kcalPer100g: 390,
    nutrientsPer100g: [8, 72, 6],
  },

  pryncypalki: {
    name: "Pryncypałki",
    type: "snk",
    subType: "bis",
    color: "#8B4513",
    unitWeights: {
      szt: 33,
      opak: 235,
    },
    kcalPer100g: 553,
    nutrientsPer100g: [32, 60, 5.1],
    price: 29,
    verified: true,
  },

  wafers_cream: {
    name: "Wafelki z kremem",
    type: "snk",
    subType: "bis",
    color: "#84563c",
    unitWeights: {
      szt: 25,
      opak: 250,
    },
    kcalPer100g: 533,
    nutrientsPer100g: [31.2, 52.3, 8.1],
    price: 30,
    verified: true,
  },

  prince_polo: {
    name: "Prince Polo",
    type: "snk",
    subType: "bis",
    color: "#7B4A2F",
    unitWeights: {
      szt: 35,
    },
    kcalPer100g: 560,
    nutrientsPer100g: [36.0, 53.0, 8.0],
    price: 59.8,
  },

  stroopwafel: {
    name: "Stroopwafel",
    type: "snk",
    subType: "bis",
    color: "#C59A6F",
    unitWeights: {
      szt: 39,
      opak: 390,
    },
    kcalPer100g: 458,
    nutrientsPer100g: [21.0, 63.0, 3.5],
    verified: true,
  },

  snickers: {
    name: "Snickers",
    type: "snk",
    subType: "bis",
    color: "#6B3E26",
    unitWeights: {
      opak: 75,
    },
    kcalPer100g: 489,
    nutrientsPer100g: [23, 60, 8.6],
    verified: true,
  },

  twix: {
    name: "Twix",
    type: "snk",
    subType: "bis",
    color: "#C68642",
    unitWeights: {
      opak: 75,
    },
    kcalPer100g: 493,
    nutrientsPer100g: [24, 65, 4.5],
    verified: true,
  },

  vanilla_halva: {
    name: "Chałwa waniliowa",
    type: "snk",
    subType: "bis",
    color: "#F5E6C8",
    unitWeights: {
      kst: 100,
    },
    kcalPer100g: 520,
    nutrientsPer100g: [32, 52, 12],
  },

  mini_croissant: {
    name: "Rogalik",
    type: "snk",
    subType: "bis",
    color: "#D4A373",
    unitWeights: {
      szt: 48,
      opak: 240,
    },
    kcalPer100g: 230,
    nutrientsPer100g: [28.5, 46.9, 7.2],
    price: 29.2,
    verified: true,
  },

  //// 4. LODY I SORBETY ////
  vanilla_ice_cream: {
    name: "Lody waniliowe",
    type: "snk",
    subType: "ice",
    color: "#FFF8DC",
    unitWeights: {
      ml: 0.65,
      opak: 475,
    },
    kcalPer100g: 172,
    nutrientsPer100g: [9, 20, 2.5],
  },

  cone_strawberry: {
    name: "Rożek truskawkowy",
    type: "snk",
    subType: "ice",
    color: "#dfb2b2",
    unitWeights: {
      ml: 0.9,
    },
    kcalPer100g: 133,
    nutrientsPer100g: [4, 21, 2],
    price: 12.4,
  },

  raspberry_sorbet: {
    name: "Sorbet malinowy",
    type: "snk",
    subType: "ice",
    color: "#E57373",
    unitWeights: {
      ml: 0.9,
      opak: 600,
    },
    kcalPer100g: 104,
    nutrientsPer100g: [0.1, 25, 0.4],
  },
};
