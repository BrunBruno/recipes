import type { IngredientItem } from "../types";

type IngId =
  //// LIQUIDS ////
  | "water"
  | "warm_water"
  | "sparkling_water"
  | "vinegar"
  | "rice_vinegar"
  | "wine_vinegar"
  | "balsamic_vinegar"
  | "spirit"
  | "vodka"
  | "brandy"
  | "cognac"
  | "dry_red_wine"
  | "white_wine"
  | "maple_syrup"
  | "food_coloring"
  | "vanilla_extract"
  | "honey"
  | "maggi"
  | "soy_sauce"
  | "soy_sauce_dark"
  | "soy_sauce_light"
  | "pickled_cucumber_brine"

  //// JUICES ////
  | "lemon_juice"
  | "lime_juice"
  | "juice_multivitamin_green"
  | "juice_cactus"
  | "juice_mango"
  | "juice_lime"
  | "tymbark_apple_mint"
  | "tymbark_apple_peach"
  | "juice_hortex_tropical"

  //// SODAS ////
  | "freeway_cola"
  | "freeway_orango"
  | "lemo"

  //// DECOCTION ////
  | "rosol"
  | "beet_broth"
  | "meat_stock"
  | "beef_broth"
  | "chicken_broth"
  | "vegetable_broth"
  | "white_borscht_sourdough"
  | "fish_broth"
  | "sour_rye_soup";

export const iLIQ: Record<IngId, IngredientItem> = {
  //// LIQUIDS ////
  water: {
    name: "Woda",
    type: "liq",
    color: "#64B5F6",
    kcalPer100g: 0,
    unitWeights: {
      ml: 1,
      l: 1000,
      szk: 250,
      lz: 15,
      lzi: 5,
    },
    nutrientsPer100g: [0, 0, 0], // fat-carb-prot
    price: 0.01,
    verified: true,
  },

  warm_water: {
    name: "Ciepła woda",
    type: "liq",
    color: "#64B5F6",
    kcalPer100g: 0,
    unitWeights: {
      ml: 1,
      szk: 250,
      lz: 15,
      lzi: 5,
    },
    nutrientsPer100g: [0, 0, 0],
    price: 0.01,
    verified: true,
  },

  sparkling_water: {
    name: "Woda gazowana",
    type: "liq",
    color: "#A8D8E8",
    kcalPer100g: 0,
    unitWeights: {
      ml: 1,
    },
    nutrientsPer100g: [0, 0, 0],
  },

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
    kcalPer100g: 15,
    unitWeights: {
      opak: 250,
      ml: 1,
      lz: 15,
    },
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

  spirit: {
    name: "Spirytus",
    type: "liq",
    color: "#BBDEFB",
    kcalPer100g: 657,
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
    },
    nutrientsPer100g: [0, 0, 0],
  },

  vodka: {
    name: "Wódka",
    type: "liq",
    color: "#E3F2FD",
    kcalPer100g: 231,
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
    },
    nutrientsPer100g: [0, 0, 0],
  },

  brandy: {
    name: "Brandy",
    type: "liq",
    color: "#9E4F18",
    kcalPer100g: 225,
    nutrientsPer100g: [0.0, 0.1, 0.0],
    unitWeights: {
      ml: 0.95,
      lzi: 4,
      lz: 12,
      opak: 700,
    },
  },

  cognac: {
    name: "Koniak",
    type: "liq",
    color: "#8B4513",
    kcalPer100g: 239,
    nutrientsPer100g: [0.0, 1.5, 0.0],
    unitWeights: {
      ml: 0.95,
      lzi: 4,
      lz: 12,
      opak: 700,
    },
  },

  dry_red_wine: {
    name: "Czerwone wino wytrawne",
    type: "liq",
    color: "#8B0000",
    kcalPer100g: 82,
    unitWeights: {
      ml: 1,
      szk: 150,
    },
    nutrientsPer100g: [0, 2.5, 0],
  },

  white_wine: {
    name: "Białe wino",
    type: "liq",
    color: "#E6D68F",
    kcalPer100g: 82,
    nutrientsPer100g: [0.0, 2.6, 0.1],
    unitWeights: {
      ml: 1.0,
      lzi: 5,
      lz: 15,
      szk: 150,
      opak: 750,
    },
  },

  vanilla_extract: {
    name: "Ekstrakt waniliowy",
    type: "liq",
    color: "#6D4C41",
    kcalPer100g: 288,
    unitWeights: {
      ml: 1,
      lzi: 5,
    },
    nutrientsPer100g: [0, 12, 0],
  },

  maple_syrup: {
    name: "Syrop klonowy",
    type: "liq",
    color: "#D9A066",
    kcalPer100g: 260,
    unitWeights: {
      lz: 20,
      szk: 320,
    },
    nutrientsPer100g: [0, 67, 0],
  },

  food_coloring: {
    name: "Barwnik spożywczy",
    type: "liq",
    color: "#d6336c",
    kcalPer100g: 0,
    unitWeights: {
      ml: 1,
    },
    nutrientsPer100g: [0, 0, 0],
  },

  maggi: {
    name: "Maggi",
    type: "liq",
    color: "#4F3834",
    kcalPer100g: 16,
    unitWeights: {
      ml: 1,
      lz: 15,
    },
    nutrientsPer100g: [0, 3, 1],
    price: 17.4,
  },

  soy_sauce: {
    name: "Sos sojowy",
    type: "liq",
    color: "#5D4037",
    kcalPer100g: 53,
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
    },
    nutrientsPer100g: [0.6, 4.9, 8],
    price: 43.3,
  },

  soy_sauce_dark: {
    name: "Sos sojowy ciemny",
    type: "liq",
    color: "#5C4033",
    kcalPer100g: 70,
    unitWeights: { lz: 15 },
    nutrientsPer100g: [0, 5, 8],
    price: 43.3,
  },

  soy_sauce_light: {
    name: "Sos sojowy jasny",
    type: "liq",
    color: "#A67C52",
    kcalPer100g: 53,
    unitWeights: { lz: 15 },
    nutrientsPer100g: [0, 4, 6],
    price: 43.3,
  },

  pickled_cucumber_brine: {
    name: "Woda z kiszonych ogórków",
    type: "liq",
    color: "#D9D9A5",
    kcalPer100g: 5,
    unitWeights: {
      ml: 1,
      lz: 15,
      szk: 250,
    },
    nutrientsPer100g: [0, 1, 0.2],
  },

  honey: {
    name: "Miód",
    type: "liq",
    color: "#F9A825",
    kcalPer100g: 304,
    unitWeights: {
      lzi: 7,
      lz: 25,
    },
    nutrientsPer100g: [0, 82, 0.3],
  },

  //// JUICES ////
  lemon_juice: {
    name: "Sok z cytryny",
    type: "liq",
    color: "#FFF176",
    kcalPer100g: 21,
    unitWeights: {
      ml: 1,
      lz: 15,
      lzi: 5,
    },
    nutrientsPer100g: [0, 0.4, 0.1],
    price: 20,
    verified: true,
  },

  lime_juice: {
    name: "Sok z limonki",
    type: "liq",
    color: "#B2FF59",
    kcalPer100g: 25,
    unitWeights: {
      ml: 1,
      lz: 15,
      lzi: 5,
    },
    nutrientsPer100g: [0.1, 8, 0.4],
    price: 56,
  },

  juice_multivitamin_green: {
    name: "Sok multiwitamina (zielony)",
    type: "liq",
    color: "#66BB6A",
    kcalPer100g: 45,
    unitWeights: {
      ml: 1,
      lz: 15,
      lzi: 5,
    },
    nutrientsPer100g: [0.3, 10, 0.6],
    price: 4.3,
  },

  juice_cactus: {
    name: "Sok kaktus",
    type: "liq",
    color: "#587217",
    kcalPer100g: 21,
    nutrientsPer100g: [0.5, 5, 0.5],
    unitWeights: {
      szk: 250,
    },
    price: 4,
    verified: true,
  },

  juice_mango: {
    name: "Sok mango",
    type: "liq",
    color: "#F3B900",
    kcalPer100g: 21,
    nutrientsPer100g: [0.5, 5, 0.5],
    unitWeights: {
      szk: 250,
    },
    price: 4,
    verified: true,
  },

  juice_lime: {
    name: "Sok limonkowy",
    type: "liq",
    color: "#8AAE38",
    kcalPer100g: 15,
    nutrientsPer100g: [0, 4.5, 0],
    unitWeights: {
      szk: 250,
    },
    verified: true,
  },

  tymbark_apple_mint: {
    name: "Tymbark Jabłko-Mięta",
    type: "liq",
    color: "#A5D66A",
    kcalPer100g: 42,
    unitWeights: {
      ml: 1,
      szk: 250,
      opak: 1000,
    },
    nutrientsPer100g: [0, 10, 0],
    price: 2.4,
  },

  tymbark_apple_peach: {
    name: "Tymbark Jabłko-Brzoskwinia",
    type: "liq",
    color: "#FFB74D",
    kcalPer100g: 42,
    unitWeights: {
      ml: 1,
      szk: 250,
      opak: 1000,
    },
    nutrientsPer100g: [0, 10, 0],
    price: 2.4,
  },

  juice_hortex_tropical: {
    name: "Hortex Owoce Tropikalne",
    type: "liq",
    color: "#FFCA70",
    kcalPer100g: 48,
    unitWeights: {
      ml: 1,
      szk: 250,
      opak: 1000,
    },
    nutrientsPer100g: [0, 11, 0],
    price: 3.5,
  },

  //// ////

  freeway_cola: {
    name: "Freeway Cola",
    type: "liq",
    color: "#360103",
    kcalPer100g: 43,
    nutrientsPer100g: [0, 10, 0],
    unitWeights: {
      ml: 1,
    },
  },

  freeway_orango: {
    name: "Fanta",
    type: "liq",
    color: "#FF9800",
    kcalPer100g: 25,
    nutrientsPer100g: [0, 6, 0],
    unitWeights: {
      ml: 1,
    },
  },

  lemo: {
    name: "Lemo",
    type: "liq",
    color: "#FFF176",
    kcalPer100g: 40,
    unitWeights: {
      ml: 1,
      szk: 250,
    },
    nutrientsPer100g: [0, 10, 0],
    price: 1.9,
  },

  //// DECOCTION ////

  rosol: {
    name: "Rosół",
    type: "liq",
    color: "#FFD54F",
    kcalPer100g: 35,
    unitWeights: {
      ml: 1,
      l: 1000,
    },
    nutrientsPer100g: [5, 1.5, 1],
  },

  beet_broth: {
    name: "Wywar z buraków",
    type: "liq",
    color: "#8B1A2B",
    kcalPer100g: 8,
    unitWeights: {
      szk: 250,
      ml: 1,
    },
    nutrientsPer100g: [0, 1.5, 0.3],
  },

  meat_stock: {
    name: "Wywar mięsny",
    type: "liq",
    color: "#BCAAA4",
    kcalPer100g: 5,
    unitWeights: {
      ml: 1,
      szk: 250,
    },
    nutrientsPer100g: [0.2, 0.6, 0.2],
    price: 2.2,
    verified: true,
  },

  beef_broth: {
    name: "Bulion wołowy",
    type: "liq",
    color: "#C47C3B",
    kcalPer100g: 116,
    nutrientsPer100g: [4.6, 14, 4.6],
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
      opak: 160,
    },
    price: 48,
    verified: true,
  },

  chicken_broth: {
    name: "Bulion drobiowy",
    type: "liq",
    color: "#D4A359",
    kcalPer100g: 85,
    nutrientsPer100g: [8.5, 3.1, 5.2],
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
      opak: 160,
    },
  },

  vegetable_broth: {
    name: "Bulion warzywny",
    type: "liq",
    color: "#D8B15A",
    kcalPer100g: 12,
    nutrientsPer100g: [0.3, 1.5, 0.5],
    unitWeights: {
      lzi: 5,
      lz: 15,
      opak: 160,
    },
    price: 41.4,
  },

  white_borscht_sourdough: {
    name: "Zakwas na barszcz biały",
    type: "liq",
    color: "#E8DCC8",
    kcalPer100g: 45,
    unitWeights: {
      opak: 500,
      ml: 1,
      l: 1000,
    },
    nutrientsPer100g: [0.2, 9, 1.5],
  },

  fish_broth: {
    name: "Bulion rybny",
    type: "liq",
    color: "#D4B07C",
    kcalPer100g: 35,
    nutrientsPer100g: [1.2, 1.5, 4.5],
    unitWeights: {
      ml: 1.0,
      lzi: 5,
      lz: 15,
      opak: 160,
    },
  },

  sour_rye_soup: {
    name: "Zakwas na żur",
    type: "liq",
    color: "#D7CCC8",
    kcalPer100g: 99,
    unitWeights: {
      ml: 1,
      l: 1000,
      szk: 250,
      lz: 15,
      lzi: 5,
    },
    nutrientsPer100g: [0.6, 22.4, 2.4],
    price: 25.6,
    verified: true,
  },
};
