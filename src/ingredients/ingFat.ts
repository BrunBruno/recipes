import type { IngredientItem } from "../types";

type IngId =
  //// 1. OLEJE ROŚLINNE I OLIWY ////
  | "oil"
  | "rapeseed_oil" // oil_rapeseed
  | "sunflower_oil" // oil_sunflower
  | "olive_oil" // oil_olive
  | "olive_oil_extra_virgin" // oil_olive_extra_virgin
  | "sesame_oil" // oil_sesame
  | "avocado_oil" // oil_avocado
  | "pumpkin_seed_oil" // oil_pumpkin_seed
  | "sun_dried_tomato_oil" // oil_sun_dried_tomato

  //// 2. MASŁA, MARGARYNY I TŁUSZCZE ZWIERZĘCE ////
  | "butter"
  | "butter_salted"
  | "garlic_butter" // butter_garlic
  | "liquid_butter" // butter_liquid
  | "clarified_butter" // butter_clarified
  | "margarine"
  | "lard"
  | "rendered_lard" // lard_rendered

  //// 3. PASTY I MASŁA ORZECHOWE ////
  | "peanut_butter"
  | "hazelnut_paste";

export const iFAT: Record<IngId, IngredientItem> = {
  //// 1. OLEJE ROŚLINNE I OLIWY ////
  oil: {
    name: "Olej roślinny",
    group: "oil",
    type: "fat",
    color: "#E6C65B",
    unitWeights: {
      lz: 10,
      lzi: 4,
      ml: 0.9,
      szk: 220,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
    price: 6,
    verified: true,
  },

  rapeseed_oil: {
    name: "Olej rzepakowy",
    group: "oil",
    type: "fat",
    color: "#F2D16B",
    unitWeights: {
      lz: 10,
      lzi: 4,
      ml: 0.9,
      szk: 220,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
    price: 6,
    verified: true,
  },

  sunflower_oil: {
    name: "Olej słonecznikowy",
    group: "oil",
    type: "fat",
    color: "#F5C542",
    unitWeights: {
      lz: 10,
      lzi: 4,
      ml: 0.9,
      szk: 220,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
  },

  olive_oil: {
    name: "Oliwa z oliwek",
    type: "fat",
    color: "#556B2F",
    unitWeights: {
      lz: 10,
      lzi: 4,
      ml: 0.9,
      szk: 220,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [99, 0, 0],
    price: 46,
  },

  olive_oil_extra_virgin: {
    name: "Oliwa z oliwek extra virgin",
    type: "fat",
    color: "#C9B458",
    unitWeights: {
      lz: 10,
      szk: 220,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
  },

  sesame_oil: {
    name: "Olej sezamowy",
    type: "fat",
    subType: "oil",
    color: "#C99A32",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 828,
    nutrientsPer100g: [92, 0, 0],
    price: 60,
    verified: true,
  },

  avocado_oil: {
    name: "Olej z awokado",
    type: "fat",
    color: "#5B7533",
    unitWeights: {
      ml: 0.92,
      lzi: 4.6,
      lz: 13.8,
      opak: 500,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
  },

  pumpkin_seed_oil: {
    name: "Olej z nasion dyni",
    type: "fat",
    color: "#558B2F",
    unitWeights: {
      lzi: 10,
      lz: 14,
      ml: 1,
      opak: 250,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
    price: 80,
  },

  sun_dried_tomato_oil: {
    name: "Olej z suszonych pomidorów",
    type: "fat",
    color: "#FFB300",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 884,
    nutrientsPer100g: [100, 0, 0],
  },

  //// 2. MASŁA, MARGARYNY I TŁUSZCZE ZWIERZĘCE ////
  butter: {
    name: "Masło",
    type: "fat",
    subType: "but",
    color: "#F6E27A",
    unitWeights: {
      kst: 200,
      lzi: 5,
      lz: 14,
    },
    kcalPer100g: 744,
    nutrientsPer100g: [82, 0.7, 0.7],
    price: 25,
    verified: true,
  },

  butter_salted: {
    name: "Masło solone",
    type: "fat",
    subType: "but",
    color: "#F7E27E",
    unitWeights: {
      kst: 200,
      plas: 10,
    },
    kcalPer100g: 717,
    nutrientsPer100g: [81, 0.9, 0.9],
  },

  garlic_butter: {
    name: "Masło czosnkowe",
    type: "fat",
    subType: "but",
    color: "#F3E28A",
    unitWeights: {
      plas: 10,
      opak: 100,
    },
    kcalPer100g: 720,
    nutrientsPer100g: [80, 2, 1],
  },

  liquid_butter: {
    name: "Roztopione masło",
    type: "fat",
    color: "#F6E27A",
    unitWeights: {
      lzi: 5,
      lz: 14,
    },
    kcalPer100g: 744,
    nutrientsPer100g: [82, 0.7, 0.7],
    price: 25,
    verified: true,
  },

  clarified_butter: {
    name: "Masło klarowane",
    type: "fat",
    subType: "but",
    color: "#FFD54F",
    unitWeights: {
      lzi: 5,
      lz: 14,
      opak: 500,
    },
    kcalPer100g: 898,
    nutrientsPer100g: [99.8, 0, 0],
    verified: true,
  },

  margarine: {
    name: "Margaryna",
    type: "fat",
    subType: "but",
    color: "#FFF176",
    unitWeights: {
      lzi: 5,
      lz: 14,
      kst: 200,
    },
    kcalPer100g: 657,
    nutrientsPer100g: [73, 0, 0],
  },

  lard: {
    name: "Słonina",
    type: "fat",
    subType: "but",
    color: "#F5E6D3",
    unitWeights: {
      lzi: 5,
      lz: 14,
      plas: 30,
      opak: 250,
    },
    kcalPer100g: 818,
    nutrientsPer100g: [90, 1, 1],
  },

  rendered_lard: {
    name: "Smalec",
    type: "fat",
    subType: "but",
    color: "#EED9C4",
    unitWeights: {
      lzi: 5,
      lz: 14,
      kst: 200,
    },
    kcalPer100g: 900,
    nutrientsPer100g: [100, 0, 0],
  },

  //// 3. PASTY I MASŁA ORZECHOWE ////
  peanut_butter: {
    name: "Masło orzechowe",
    type: "fat",
    subType: "jar",
    color: "#C68642",
    unitWeights: {
      lz: 16,
      szk: 250,
      opak: 450,
    },
    kcalPer100g: 603,
    nutrientsPer100g: [48, 13, 26],
    verified: true,
  },

  hazelnut_paste: {
    name: "Pasta z orzechów laskowych",
    type: "fat",
    subType: "jar",
    color: "#8D6E63",
    unitWeights: {
      lz: 15,
    },
    kcalPer100g: 630,
    nutrientsPer100g: [55, 17, 15],
  },
};
