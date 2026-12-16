import type { IngredientItem } from "../types";

type IngId =
  //// 1. MLEKO ////
  | "milk"
  | "skim_milk" // milk_skim
  | "whole_milk" // milk_whole
  | "condensed_milk" // milk_condensed
  | "powdered_milk" // milk_powdered

  //// 2. NAPOJE MLECZNE, JOGURTY I SKYRY ////
  | "buttermilk"
  | "kefir"
  | "yogurt_natural"
  | "greek_yogurt" // yogurt_greek
  | "strawberry_yogurt" // yogurt_strawberry
  | "vanilla_skyr" // skyr_vanilla
  | "strawberry_skyr" // skyr_strawberry
  | "drinkable_skyr_strawberry_and_kiwi" // skyr_drinkable_strawberry_kiwi
  | "drinkable_skyr_blueberry" // skyr_drinkable_blueberry
  | "drinkable_skyr_vanilla" // skyr_drinkable_vanilla
  | "drinkable_skyr_mango" // skyr_drinkable_mango
  | "drinkable_skyr_cherry" // skyr_drinkable_cherry

  //// 3. ŚMIETANY I ŚMIETANKI ////
  | "cream_12"
  | "cream_18"
  | "cream_30"
  | "cream_36"
  | "sour_cream" // cream_sour
  | "whipped_cream" // cream_whipped

  //// 4. TWAROGI I SERKI ŚMIETANKOWE ////
  | "quark" // cheese_quark
  | "cottage_cheese" // cheese_cottage
  | "ricotta" // cheese_ricotta
  | "cream_cheese" // cheese_cream
  | "cream_cheese_horseradish" // cheese_cream_horseradish
  | "mascarpone" // cheese_mascarpone

  //// 5. SERY ŚWIEŻE, SAŁATKOWE I PLEŚNIOWE ////
  | "mozzarella" // cheese_mozzarella
  | "mozzarella_mini" // cheese_mozzarella_mini
  | "yellow_mozzarella" // cheese_mozzarella_yellow
  | "burrata" // cheese_burrata
  | "feta" // cheese_feta
  | "salad_cheese" // cheese_salad
  | "halloumi" // cheese_halloumi
  | "camembert" // cheese_camembert
  | "blue_cheese" // cheese_blue
  | "oscypek" // cheese_oscypek

  //// 6. SERY ŻÓŁTE I TWARDE ////
  | "yellow_cheese" // cheese_yellow
  | "gouda_cheese" // cheese_gouda
  | "edam_cheese" // cheese_edam
  | "tylzycki_cheese" // cheese_tylzycki
  | "lilliputian_cheese" // cheese_liliput
  | "royal_cheese" // cheese_royal
  | "cheddar_cheese" // cheese_cheddar
  | "cheese_mimolette"
  | "parmigiano_reggiano" // cheese_parmigiano_reggiano
  | "parmesan" // cheese_parmesan
  | "hard_cheese" // cheese_hard

  //// 7. ROŚLINNE ////
  | "tofu";

export const iDIR: Record<IngId, IngredientItem> = {
  //// 1. MLEKO ////
  milk: {
    name: "Mleko",
    type: "dir",
    color: "#FAFAFA",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
      szk: 250,
      opak: 1000,
    },
    kcalPer100g: 60,
    nutrientsPer100g: [3.2, 4.7, 3.2],
    price: 2.5,
    verified: true,
  },

  skim_milk: {
    name: "Mleko odtłuszczone",
    type: "dir",
    color: "#FAFAFA",
    unitWeights: {
      ml: 1,
      szk: 250,
    },
    kcalPer100g: 34,
    nutrientsPer100g: [0.1, 5, 3.4],
  },

  whole_milk: {
    name: "Mleko pełne",
    type: "dir",
    color: "#FFFDF7",
    unitWeights: {
      ml: 1,
      szk: 250,
    },
    kcalPer100g: 64,
    nutrientsPer100g: [3.6, 4.8, 3.3],
  },

  condensed_milk: {
    name: "Mleko skondensowane",
    type: "dir",
    color: "#FFF3C4",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 134,
    nutrientsPer100g: [7.5, 9.4, 6.5],
    price: 11.9,
    verified: true,
  },

  powdered_milk: {
    name: "Mleko w proszku",
    type: "dir",
    color: "#F4F1DA",
    unitWeights: {
      lz: 8,
      szk: 100,
    },
    kcalPer100g: 496,
    nutrientsPer100g: [27, 38, 26],
  },

  //// 2. NAPOJE MLECZNE, JOGURTY I SKYRY ////
  buttermilk: {
    name: "Maślanka",
    type: "dir",
    color: "#F1F8E9",
    unitWeights: {
      szk: 250,
      opak: 1000,
    },
    kcalPer100g: 48,
    nutrientsPer100g: [1.5, 5, 3.5],
    price: 4.7,
  },

  kefir: {
    name: "Kefir",
    type: "dir",
    color: "#F0F4C3",
    unitWeights: {
      ml: 1,
      szk: 250,
      lz: 15,
      opak: 400,
    },
    kcalPer100g: 46,
    nutrientsPer100g: [1.5, 4.6, 3.6],
    verified: true,
  },

  yogurt_natural: {
    name: "Jogurt naturalny",
    type: "dir",
    color: "#F5F5F5",
    unitWeights: {
      ml: 1,
      opak: 180,
      lz: 25,
      lzi: 12,
    },
    kcalPer100g: 67,
    nutrientsPer100g: [3.1, 4, 4.8],
    price: 12.2,
    verified: true,
  },

  greek_yogurt: {
    name: "Jogurt grecki",
    type: "dir",
    color: "#EEEEEE",
    unitWeights: {
      lz: 20,
    },
    kcalPer100g: 97,
    nutrientsPer100g: [5, 3.6, 9],
  },

  strawberry_yogurt: {
    name: "Jogurt truskawkowy",
    type: "dir",
    color: "#F8BBD0",
    unitWeights: {
      opak: 150,
      szk: 250,
    },
    kcalPer100g: 88,
    nutrientsPer100g: [2.8, 12.6, 3.1],
    price: 6.6,
    verified: true,
  },

  vanilla_skyr: {
    name: "Skyr waniliowy",
    type: "dir",
    color: "#F0F4C3",
    unitWeights: {
      opak: 150,
      szt: 150,
    },
    kcalPer100g: 82,
    nutrientsPer100g: [0, 10, 9.6],
    price: 24.6,
    verified: true,
  },

  strawberry_skyr: {
    name: "Skyr truskawkowy",
    type: "dir",
    color: "#F8BBD0",
    unitWeights: {
      opak: 150,
    },
    kcalPer100g: 78,
    nutrientsPer100g: [0, 11, 9.6],
    price: 24.6,
    verified: true,
  },

  drinkable_skyr_strawberry_and_kiwi: {
    name: "Skyr pitny truskawka i kiwi",
    type: "dir",
    color: "#F8BBD0",
    unitWeights: {
      opak: 350,
    },
    kcalPer100g: 70,
    nutrientsPer100g: [1.1, 9, 6.5],
    price: 17,
    verified: true,
  },

  drinkable_skyr_blueberry: {
    name: "Skyr pitny borówkowy",
    type: "dir",
    color: "#9FA8DA",
    unitWeights: {
      opak: 350,
    },
    kcalPer100g: 73,
    nutrientsPer100g: [1.5, 8.4, 6.5],
    price: 17,
    verified: true,
  },

  drinkable_skyr_vanilla: {
    name: "Skyr pitny waniliowy",
    type: "dir",
    color: "#FFF8DC",
    unitWeights: {
      opak: 350,
    },
    kcalPer100g: 78,
    nutrientsPer100g: [1.5, 9.5, 6.5],
    price: 17,
    verified: true,
  },

  drinkable_skyr_mango: {
    name: "Skyr pitny mango",
    type: "dir",
    color: "#FFD54F",
    unitWeights: {
      opak: 350,
    },
    kcalPer100g: 77,
    nutrientsPer100g: [1.5, 9, 6.5],
    price: 17,
    verified: true,
  },

  drinkable_skyr_cherry: {
    name: "Skyr pitny wiśniowy",
    type: "dir",
    color: "#F8BBD0",
    unitWeights: {
      opak: 350,
    },
    kcalPer100g: 80,
    nutrientsPer100g: [1.1, 10, 6.5],
    price: 17,
    verified: true,
  },

  //// 3. ŚMIETANY I ŚMIETANKI ////
  cream_12: {
    name: "Śmietana 12%",
    type: "dir",
    color: "#FFFDE7",
    unitWeights: {
      ml: 1,
      lz: 15,
    },
    kcalPer100g: 136,
    nutrientsPer100g: [12, 4, 3],
  },

  cream_18: {
    name: "Śmietana 18%",
    type: "dir",
    color: "#FFFDE7",
    unitWeights: {
      ml: 1,
      lz: 15,
    },
    kcalPer100g: 188,
    nutrientsPer100g: [18, 3.8, 2.6],
    price: 11.5,
    verified: true,
  },

  cream_30: {
    name: "Śmietanka 30%",
    type: "dir",
    color: "#FFFDE7",
    unitWeights: {
      ml: 1,
      lzi: 5,
      lz: 15,
      opak: 200,
    },
    kcalPer100g: 293,
    nutrientsPer100g: [30, 3.4, 2.3],
    price: 24,
    verified: true,
  },

  cream_36: {
    name: "Śmietanka 36%",
    type: "dir",
    color: "#FFFDE7",
    unitWeights: {
      ml: 1,
      lz: 15,
    },
    kcalPer100g: 344,
    nutrientsPer100g: [36, 3, 2],
  },

  sour_cream: {
    name: "Kwaśna śmietana",
    type: "dir",
    color: "#FFFDE7",
    unitWeights: {
      lz: 12,
    },
    kcalPer100g: 206,
    nutrientsPer100g: [20, 3.5, 2.5],
  },

  whipped_cream: {
    name: "Bita śmietana",
    type: "dir",
    color: "#FFF8F0",
    unitWeights: {
      lz: 15,
      szk: 120,
    },
    kcalPer100g: 340,
    nutrientsPer100g: [30, 3, 2],
    price: 28.6,
  },

  //// 4. TWAROGI I SERKI ŚMIETANKOWE ////
  quark: {
    name: "Twaróg",
    type: "dir",
    subType: "che",
    color: "#F5F5F5",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 133,
    nutrientsPer100g: [4.5, 3.3, 18],
  },

  cottage_cheese: {
    name: "Serek wiejski",
    type: "dir",
    subType: "che",
    color: "#F8F8F8",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 98,
    nutrientsPer100g: [4, 3, 11],
  },

  ricotta: {
    name: "Ricotta",
    type: "dir",
    subType: "che",
    color: "#FFFDF7",
    unitWeights: {
      lz: 15,
    },
    kcalPer100g: 174,
    nutrientsPer100g: [11, 3, 13],
  },

  cream_cheese: {
    name: "Serek kremowy",
    type: "dir",
    subType: "che",
    color: "#F5F5F0",
    unitWeights: {
      opak: 150,
    },
    kcalPer100g: 240,
    nutrientsPer100g: [22, 3.2, 7.2],
    price: 27.4,
    verified: true,
  },

  cream_cheese_horseradish: {
    name: "Serek śmietankowy z chrzanem",
    type: "dir",
    subType: "che",
    color: "#E0E0E0",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 240,
    nutrientsPer100g: [10, 3, 7],
  },

  mascarpone: {
    name: "Serek mascarpone",
    type: "dir",
    subType: "che",
    color: "#FFF8E7",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 396,
    nutrientsPer100g: [40, 4.5, 4.5],
    price: 28,
    verified: true,
  },

  //// 5. SERY ŚWIEŻE, SAŁATKOWE I PLEŚNIOWE ////
  mozzarella: {
    name: "Mozzarella",
    type: "dir",
    subType: "che",
    color: "#FDFDFD",
    unitWeights: {
      opak: 125,
    },
    kcalPer100g: 220,
    nutrientsPer100g: [16, 2, 17],
    price: 24,
    verified: true,
  },

  mozzarella_mini: {
    name: "Mozzarella mini",
    type: "dir",
    subType: "che",
    color: "#FDFDFD",
    unitWeights: {
      opak: 125,
    },
    kcalPer100g: 220,
    nutrientsPer100g: [16, 2, 17],
    price: 34.5,
  },

  yellow_mozzarella: {
    name: "Mozzarella żółta",
    type: "dir",
    subType: "che",
    color: "#F4D03F",
    unitWeights: {
      opak: 300,
    },
    kcalPer100g: 297,
    nutrientsPer100g: [22, 0, 24],
    price: 28,
    verified: true,
  },

  burrata: {
    name: "Burrata",
    type: "dir",
    subType: "che",
    color: "#FFFDF8",
    unitWeights: {
      szt: 125,
    },
    kcalPer100g: 300,
    nutrientsPer100g: [25, 2, 12],
  },

  feta: {
    name: "Ser feta",
    type: "dir",
    subType: "che",
    color: "#FFFDFC",
    unitWeights: {
      kst: 200,
    },
    kcalPer100g: 287,
    nutrientsPer100g: [24, 0.2, 17.6],
    price: 54,
    verified: true,
  },

  salad_cheese: {
    name: "Ser sałatkowy",
    type: "dir",
    subType: "che",
    color: "#FFF9C4",
    unitWeights: {
      opak: 200,
      kst: 100,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [21, 4, 14],
    price: 32,
  },

  halloumi: {
    name: "Halloumi",
    type: "dir",
    subType: "che",
    color: "#FFF7D6",
    unitWeights: {
      plas: 30,
      opak: 225,
    },
    kcalPer100g: 321,
    nutrientsPer100g: [25, 2, 22],
    price: 52.4,
  },

  camembert: {
    name: "Camembert",
    type: "dir",
    subType: "che",
    color: "#F5E6A8",
    unitWeights: {
      szt: 120,
      plas: 30,
    },
    kcalPer100g: 300,
    nutrientsPer100g: [24, 0.5, 20],
  },

  blue_cheese: {
    name: "Ser pleśniowy",
    type: "dir",
    subType: "che",
    color: "#D9D0B8",
    unitWeights: {},
    kcalPer100g: 350,
    nutrientsPer100g: [29, 2, 21],
  },

  oscypek: {
    name: "Oscypek",
    type: "dir",
    subType: "che",
    color: "#E8C76A",
    unitWeights: {
      szt: 600,
      plas: 25,
    },
    kcalPer100g: 386,
    nutrientsPer100g: [32, 2, 24],
  },

  //// 6. SERY ŻÓŁTE I TWARDE ////
  yellow_cheese: {
    name: "Ser żółty",
    group: "yellow_cheese",
    type: "dir",
    subType: "che",
    color: "#FFCA28",
    unitWeights: {
      plas: 20,
      kst: 250,
      opak: 300,
    },
    kcalPer100g: 338,
    nutrientsPer100g: [26, 1.1, 25],
    price: 30,
    verified: true,
  },

  gouda_cheese: {
    name: "Ser gouda",
    group: "yellow_cheese",
    type: "dir",
    subType: "che",
    color: "#FFB300",
    unitWeights: {
      plas: 20,
      kst: 250,
      opak: 300,
    },
    kcalPer100g: 338,
    nutrientsPer100g: [26, 1.1, 25],
    price: 30,
    verified: true,
  },

  edam_cheese: {
    name: "Ser Edam",
    group: "yellow_cheese",
    type: "dir",
    subType: "che",
    color: "#FFD54F",
    unitWeights: {
      plas: 20,
      kst: 250,
      opak: 500,
    },
    kcalPer100g: 347,
    nutrientsPer100g: [27, 0, 26],
    price: 32,
    verified: true,
  },

  tylzycki_cheese: {
    name: "Ser tylżycki",
    group: "yellow_cheese",
    type: "dir",
    subType: "che",
    color: "#FFE8A3",
    unitWeights: {
      plas: 20,
      opak: 150,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [28, 1, 25],
    price: 33.3,
  },

  lilliputian_cheese: {
    name: "Ser Liliput",
    type: "dir",
    subType: "che",
    color: "#FFD95A",
    unitWeights: {
      opak: 350,
      plas: 90,
    },
    kcalPer100g: 343,
    nutrientsPer100g: [27, 0, 25],
  },

  royal_cheese: {
    name: "Ser królewski",
    type: "dir",
    subType: "che",
    color: "#F3D77A",
    unitWeights: {
      opak: 135,
      plas: 20,
    },
    kcalPer100g: 352,
    nutrientsPer100g: [27, 1.2, 26],
    verified: true,
  },

  cheddar_cheese: {
    name: "Ser cheddar",
    type: "dir",
    subType: "che",
    color: "#FFD35A",
    unitWeights: {
      plas: 20,
    },
    kcalPer100g: 392,
    nutrientsPer100g: [32, 0, 26],
    price: 36,
    verified: true,
  },

  cheese_mimolette: {
    name: "Ser Mimolette",
    group: "yellow_cheese",
    type: "dir",
    subType: "che",
    color: "#FF8F00",
    unitWeights: {
      plas: 20,
      opak: 150,
    },
    kcalPer100g: 345,
    nutrientsPer100g: [27, 0, 26],
    price: 55.9,
  },

  parmigiano_reggiano: {
    name: "Ser Parmigiano Reggiano",
    group: "hard_cheese",
    type: "dir",
    subType: "che",
    color: "#F9A825",
    unitWeights: {
      plas: 10,
    },
    kcalPer100g: 402,
    nutrientsPer100g: [30, 0, 32],
  },

  parmesan: {
    name: "Parmezan",
    group: "hard_cheese",
    type: "dir",
    subType: "che",
    color: "#F9E79F",
    unitWeights: {
      lz: 10,
    },
    kcalPer100g: 431,
    nutrientsPer100g: [29, 4, 36],
    price: 53,
  },

  hard_cheese: {
    name: "Ser twardy",
    group: "hard_cheese",
    type: "dir",
    subType: "che",
    color: "#F5D77A",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 380,
    nutrientsPer100g: [29, 0, 32],
    price: 53,
    verified: true,
  },

  //// 7. ROŚLINNE ////
  tofu: {
    name: "Tofu",
    type: "dir",
    subType: "che",
    color: "#E0E0E0",
    kcalPer100g: 144,
    nutrientsPer100g: [8, 2, 15],
    price: 22.2,
  },
};
