import type { IngredientItem } from "../types";

type IngId =
  //// 1. WODA ////
  | "water"
  | "warm_water" // water_warm
  | "sparkling_water" // water_sparkling

  //// 2. OCTY I ZALEWY ////
  | "vinegar"
  | "rice_vinegar" // vinegar_rice
  | "wine_vinegar" // vinegar_wine
  | "balsamic_vinegar" // vinegar_balsamic
  | "pickled_cucumber_brine"

  //// 3. SOSY PŁYNNE I PRZYPRAWOWE ////
  | "soy_sauce"
  | "soy_sauce_dark"
  | "soy_sauce_light"
  | "soy_sauce_kecap_manis"
  | "maggi"

  //// 4. SYROPY, MIÓD I EKSTRAKTY ////
  | "honey"
  | "maple_syrup"
  | "vanilla_extract"
  | "food_coloring"

  //// 5. ALKOHOLE ////
  | "spirit"
  | "vodka"
  | "brandy"
  | "cognac"
  | "dry_red_wine" // wine_red_dry
  | "white_wine" // wine_white

  //// 6. SOKI I NAPOJE OWOCOWE ////
  | "lemon_juice" // juice_lemon
  | "lime_juice" // juice_lime_pure
  | "juice_lime"
  | "juice_multivitamin_green"
  | "juice_cactus"
  | "juice_mango"
  | "tymbark_apple_mint" // juice_tymbark_apple_mint
  | "tymbark_apple_peach" // juice_tymbark_apple_peach
  | "juice_hortex_tropical"

  //// 7. NAPOJE GAZOWANE ////
  | "freeway_cola" // soda_freeway_cola
  | "freeway_orango" // soda_fanta
  | "lemo" // soda_lemo

  //// 8. BULIONY, WYWARY I ZAKWASY ////
  | "rosol" // broth_rosol
  | "beet_broth" // broth_beet
  | "meat_stock" // broth_meat_stock
  | "beef_broth" // broth_beef
  | "chicken_broth" // broth_chicken
  | "vegetable_broth" // broth_vegetable
  | "fish_broth" // broth_fish
  | "white_borscht_sourdough" // sourdough_white_borscht
  | "sour_rye_soup"; // sourdough_sour_rye

export const iLIQ: Record<IngId, IngredientItem> = {
  //// 1. WODA ////
  water: {
    name: "Woda",
    type: "liq",
    color: "#64B5F6",
    unitWeights: {
      ml: 1,
      l: 1000,
      szk: 250,
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 0.01,
    verified: true,
  },

  warm_water: {
    name: "Ciepła woda",
    type: "liq",
    color: "#64B5F6",
    unitWeights: {
      ml: 1,
      szk: 250,
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 0.01,
    verified: true,
  },

  sparkling_water: {
    name: "Woda gazowana",
    type: "liq",
    color: "#A8D8E8",
    unitWeights: {
      ml: 1,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
  },

  //// 2. OCTY I ZALEWY ////
  vinegar: {
    name: "Ocet",
    type: "liq",
    color: "#BBDEFB",
    kcalPer100g: 20,
    nutrientsPer100g: [0, 0.5, 0],
  },

  rice_vinegar: {
    name: "Ocet ryżowy",
    type: "liq",
    color: "#E7D7B5",
    unitWeights: {
      opak: 250,
      ml: 1,
      lz: 15,
    },
    kcalPer100g: 15,
    nutrientsPer100g: [0, 0, 0],
    price: 24,
    verified: true,
  },

  wine_vinegar: {
    name: "Ocet winny",
    type: "liq",
    color: "#B86B54",
    kcalPer100g: 19,
    nutrientsPer100g: [0, 0.3, 0],
  },

  balsamic_vinegar: {
    name: "Ocet balsamiczny",
    type: "liq",
    color: "#4C3028",
    kcalPer100g: 88,
    nutrientsPer100g: [0, 17, 0.5],
  },

  pickled_cucumber_brine: {
    name: "Woda z kiszonych ogórków",
    type: "liq",
    color: "#D9D9A5",
    unitWeights: {
      ml: 1,
      lz: 15,
      szk: 250,
    },
    kcalPer100g: 5,
    nutrientsPer100g: [0, 1, 0.2],
  },

  //// 3. SOSY PŁYNNE I PRZYPRAWOWE ////
  soy_sauce: {
    name: "Sos sojowy",
    type: "liq",
    color: "#5D4037",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
    },
    kcalPer100g: 53,
    nutrientsPer100g: [0.6, 4.9, 8],
    price: 43.3,
  },

  soy_sauce_dark: {
    name: "Sos sojowy ciemny",
    type: "liq",
    color: "#5C4033",
    unitWeights: {
      lz: 15,
    },
    kcalPer100g: 70,
    nutrientsPer100g: [0, 5, 8],
    price: 43.3,
  },

  soy_sauce_light: {
    name: "Sos sojowy jasny",
    type: "liq",
    color: "#A67C52",
    unitWeights: {
      lz: 15,
    },
    kcalPer100g: 53,
    nutrientsPer100g: [0, 4, 6],
    price: 43.3,
  },

  soy_sauce_kecap_manis: {
    name: "Kecap manis",
    type: "liq",
    color: "#3B2114",
    unitWeights: {
      lz: 18,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [0, 60, 0],
  },

  maggi: {
    name: "Maggi",
    type: "liq",
    color: "#4F3834",
    unitWeights: {
      ml: 1,
      lz: 15,
    },
    kcalPer100g: 16,
    nutrientsPer100g: [0, 3, 1],
    price: 17.4,
  },

  //// 4. SYROPY, MIÓD I EKSTRAKTY ////
  honey: {
    name: "Miód",
    type: "liq",
    color: "#F9A825",
    unitWeights: {
      lzi: 7,
      lz: 25,
    },
    kcalPer100g: 304,
    nutrientsPer100g: [0, 82, 0.3],
  },

  maple_syrup: {
    name: "Syrop klonowy",
    type: "liq",
    color: "#D9A066",
    unitWeights: {
      lz: 20,
      szk: 320,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [0, 67, 0],
  },

  vanilla_extract: {
    name: "Ekstrakt waniliowy",
    type: "liq",
    color: "#6D4C41",
    unitWeights: {
      ml: 1,
      lzi: 5,
    },
    kcalPer100g: 288,
    nutrientsPer100g: [0, 12, 0],
  },

  food_coloring: {
    name: "Barwnik spożywczy",
    type: "liq",
    color: "#d6336c",
    unitWeights: {
      ml: 1,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
  },

  //// 5. ALKOHOLE ////
  spirit: {
    name: "Spirytus",
    type: "liq",
    color: "#BBDEFB",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
    },
    kcalPer100g: 657,
    nutrientsPer100g: [0, 0, 0],
  },

  vodka: {
    name: "Wódka",
    type: "liq",
    color: "#E3F2FD",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
    },
    kcalPer100g: 231,
    nutrientsPer100g: [0, 0, 0],
  },

  brandy: {
    name: "Brandy",
    type: "liq",
    color: "#9E4F18",
    unitWeights: {
      ml: 0.95,
      lzi: 4,
      lz: 12,
      opak: 700,
    },
    kcalPer100g: 225,
    nutrientsPer100g: [0.0, 0.1, 0.0],
  },

  cognac: {
    name: "Koniak",
    type: "liq",
    color: "#8B4513",
    unitWeights: {
      ml: 0.95,
      lzi: 4,
      lz: 12,
      opak: 700,
    },
    kcalPer100g: 239,
    nutrientsPer100g: [0.0, 1.5, 0.0],
  },

  dry_red_wine: {
    name: "Czerwone wino wytrawne",
    type: "liq",
    color: "#8B0000",
    unitWeights: {
      ml: 1,
      szk: 150,
    },
    kcalPer100g: 82,
    nutrientsPer100g: [0, 2.5, 0],
  },

  white_wine: {
    name: "Białe wino",
    type: "liq",
    color: "#E6D68F",
    unitWeights: {
      ml: 1.0,
      lzi: 5,
      lz: 15,
      szk: 150,
      opak: 750,
    },
    kcalPer100g: 82,
    nutrientsPer100g: [0.0, 2.6, 0.1],
  },

  //// 6. SOKI I NAPOJE OWOCOWE ////
  lemon_juice: {
    name: "Sok z cytryny",
    type: "liq",
    color: "#FFF176",
    unitWeights: {
      ml: 1,
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 21,
    nutrientsPer100g: [0, 0.4, 0.1],
    price: 20,
    verified: true,
  },

  lime_juice: {
    name: "Sok z limonki",
    type: "liq",
    color: "#B2FF59",
    unitWeights: {
      ml: 1,
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 25,
    nutrientsPer100g: [0.1, 8, 0.4],
    price: 56,
  },

  juice_lime: {
    name: "Sok limonkowy",
    type: "liq",
    color: "#8AAE38",
    unitWeights: {
      szk: 250,
    },
    kcalPer100g: 15,
    nutrientsPer100g: [0, 4.5, 0],
    verified: true,
  },

  juice_multivitamin_green: {
    name: "Sok multiwitamina (zielony)",
    type: "liq",
    color: "#66BB6A",
    unitWeights: {
      ml: 1,
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 45,
    nutrientsPer100g: [0.3, 10, 0.6],
    price: 4.3,
  },

  juice_cactus: {
    name: "Sok kaktus",
    type: "liq",
    color: "#587217",
    unitWeights: {
      szk: 250,
    },
    kcalPer100g: 21,
    nutrientsPer100g: [0.5, 5, 0.5],
    price: 4,
    verified: true,
  },

  juice_mango: {
    name: "Sok mango",
    type: "liq",
    color: "#F3B900",
    unitWeights: {
      szk: 250,
    },
    kcalPer100g: 21,
    nutrientsPer100g: [0.5, 5, 0.5],
    price: 4,
    verified: true,
  },

  tymbark_apple_mint: {
    name: "Tymbark Jabłko-Mięta",
    type: "liq",
    color: "#A5D66A",
    unitWeights: {
      ml: 1,
      szk: 250,
      opak: 1000,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0, 10, 0],
    price: 2.4,
  },

  tymbark_apple_peach: {
    name: "Tymbark Jabłko-Brzoskwinia",
    type: "liq",
    color: "#FFB74D",
    unitWeights: {
      ml: 1,
      szk: 250,
      opak: 1000,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0, 10, 0],
    price: 2.4,
  },

  juice_hortex_tropical: {
    name: "Hortex Owoce Tropikalne",
    type: "liq",
    color: "#FFCA70",
    unitWeights: {
      ml: 1,
      szk: 250,
      opak: 1000,
    },
    kcalPer100g: 48,
    nutrientsPer100g: [0, 11, 0],
    price: 3.5,
  },

  //// 7. NAPOJE GAZOWANE ////
  freeway_cola: {
    name: "Freeway Cola",
    type: "liq",
    color: "#360103",
    unitWeights: {
      ml: 1,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [0, 10, 0],
  },

  freeway_orango: {
    name: "Fanta",
    type: "liq",
    color: "#FF9800",
    unitWeights: {
      ml: 1,
    },
    kcalPer100g: 25,
    nutrientsPer100g: [0, 6, 0],
  },

  lemo: {
    name: "Lemo",
    type: "liq",
    color: "#FFF176",
    unitWeights: {
      ml: 1,
      szk: 250,
    },
    kcalPer100g: 40,
    nutrientsPer100g: [0, 10, 0],
    price: 1.9,
  },

  //// 8. BULIONY, WYWARY I ZAKWASY ////
  rosol: {
    name: "Rosół",
    type: "liq",
    color: "#FFD54F",
    unitWeights: {
      ml: 1,
      l: 1000,
    },
    kcalPer100g: 35,
    nutrientsPer100g: [5, 1.5, 1],
  },

  beet_broth: {
    name: "Wywar z buraków",
    type: "liq",
    color: "#8B1A2B",
    unitWeights: {
      szk: 250,
      ml: 1,
    },
    kcalPer100g: 8,
    nutrientsPer100g: [0, 1.5, 0.3],
  },

  meat_stock: {
    name: "Wywar mięsny",
    type: "liq",
    color: "#BCAAA4",
    unitWeights: {
      ml: 1,
      szk: 250,
    },
    kcalPer100g: 5,
    nutrientsPer100g: [0.2, 0.6, 0.2],
    price: 2.2,
    verified: true,
  },

  beef_broth: {
    name: "Bulion wołowy",
    type: "liq",
    color: "#C47C3B",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
      opak: 160,
    },
    kcalPer100g: 116,
    nutrientsPer100g: [4.6, 14, 4.6],
    price: 48,
    verified: true,
  },

  chicken_broth: {
    name: "Bulion drobiowy",
    type: "liq",
    color: "#D4A359",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
      opak: 160,
    },
    kcalPer100g: 85,
    nutrientsPer100g: [8.5, 3.1, 5.2],
  },

  vegetable_broth: {
    name: "Bulion warzywny",
    type: "liq",
    color: "#D8B15A",
    unitWeights: {
      lzi: 5,
      lz: 15,
      opak: 160,
    },
    kcalPer100g: 12,
    nutrientsPer100g: [0.3, 1.5, 0.5],
    price: 41.4,
  },

  fish_broth: {
    name: "Bulion rybny",
    type: "liq",
    color: "#D4B07C",
    unitWeights: {
      ml: 1.0,
      lzi: 5,
      lz: 15,
      opak: 160,
    },
    kcalPer100g: 35,
    nutrientsPer100g: [1.2, 1.5, 4.5],
  },

  white_borscht_sourdough: {
    name: "Zakwas na barszcz biały",
    type: "liq",
    color: "#E8DCC8",
    unitWeights: {
      opak: 500,
      ml: 1,
      l: 1000,
    },
    kcalPer100g: 45,
    nutrientsPer100g: [0.2, 9, 1.5],
  },

  sour_rye_soup: {
    name: "Zakwas na żur",
    type: "liq",
    color: "#D7CCC8",
    unitWeights: {
      ml: 1,
      l: 1000,
      szk: 250,
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 99,
    nutrientsPer100g: [0.6, 22.4, 2.4],
    price: 25.6,
    verified: true,
  },
};
