import type { IngredientItem } from "../types";

type IngId =
  //// 1. ORZECHY I KOKOS ////
  | "walnuts"
  | "hazelnuts"
  | "almonds"
  | "cashews"
  | "peanuts"
  | "pistachios"
  | "coconut"
  | "coconut_flakes"

  //// 2. PESTKI I NASIONA ////
  | "sunflower_seeds" // seeds_sunflower
  | "pumpkin_seeds" // seeds_pumpkin
  | "sesame" // seeds_sesame
  | "black_sesame" // seeds_sesame_black

  //// 3. KAKAO I KAWY ////
  | "cocoa"
  | "coffee"
  | "inka_coffee"; // coffee_inka

export const iNUT: Record<IngId, IngredientItem> = {
  //// 1. ORZECHY I KOKOS ////
  walnuts: {
    name: "Orzechy włoskie",
    type: "nut",
    color: "#8D6E63",
    unitWeights: {
      lz: 10,
      opak: 300,
    },
    kcalPer100g: 665,
    nutrientsPer100g: [60, 12, 16],
    price: 66.6,
    verified: true,
  },

  hazelnuts: {
    name: "Orzechy laskowe",
    type: "nut",
    color: "#A0522D",
    unitWeights: {
      lz: 10,
      opak: 200,
    },
    kcalPer100g: 628,
    nutrientsPer100g: [61, 17, 15],
    price: 14,
  },

  almonds: {
    name: "Migdały",
    type: "nut",
    color: "#D2B48C",
    unitWeights: {
      lz: 10,
      opak: 200,
    },
    kcalPer100g: 579,
    nutrientsPer100g: [50, 22, 21],
  },

  cashews: {
    name: "Orzechy nerkowca",
    type: "nut",
    color: "#E6BE8A",
    unitWeights: {
      lz: 10,
      opak: 200,
    },
    kcalPer100g: 553,
    nutrientsPer100g: [44, 30, 18],
  },

  peanuts: {
    name: "Orzeszki ziemne",
    type: "nut",
    color: "#C68642",
    unitWeights: {
      lz: 10,
      opak: 200,
    },
    kcalPer100g: 567,
    nutrientsPer100g: [49, 16, 26],
  },

  pistachios: {
    name: "Pistacje",
    type: "nut",
    color: "#93C572",
    unitWeights: {
      lz: 10,
      opak: 200,
    },
    kcalPer100g: 560,
    nutrientsPer100g: [45, 28, 20],
  },

  coconut: {
    name: "Kokos",
    type: "nut",
    color: "#F5F5DC",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 354,
    nutrientsPer100g: [33, 15, 3],
  },

  coconut_flakes: {
    name: "Wiórki kokosowe",
    type: "nut",
    color: "#F5F5F5",
    unitWeights: {
      lz: 7,
      opak: 200,
    },
    kcalPer100g: 657,
    nutrientsPer100g: [63, 5.9, 5.6],
    price: 25,
    verified: true,
  },

  //// 2. PESTKI I NASIONA ////
  sunflower_seeds: {
    name: "Nasiona Słonecznika",
    type: "nut",
    subType: "see",
    color: "#D7CCC8",
    unitWeights: {
      lz: 10,
      lzi: 3,
    },
    kcalPer100g: 584,
    nutrientsPer100g: [51.5, 20, 20.8],
  },

  pumpkin_seeds: {
    name: "Pestki dyni",
    type: "nut",
    subType: "see",
    color: "#87905A",
    unitWeights: {
      szk: 150,
    },
    kcalPer100g: 559,
    nutrientsPer100g: [49, 11, 30],
  },

  sesame: {
    name: "Sezam",
    type: "nut",
    subType: "see",
    color: "#E8D5A3",
    unitWeights: {
      lzi: 3,
      lz: 10,
    },
    kcalPer100g: 570,
    nutrientsPer100g: [50, 23, 17],
    price: 21,
  },

  black_sesame: {
    name: "Czarny sezam",
    type: "nut",
    subType: "see",
    color: "#4F4F4F",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 573,
    nutrientsPer100g: [50, 23, 18],
  },

  //// 3. KAKAO I KAWY ////
  cocoa: {
    name: "Kakao",
    type: "nut",
    subType: "ben",
    color: "#5D4037",
    unitWeights: {
      lz: 7.5,
      lzi: 2.5,
    },
    kcalPer100g: 309,
    nutrientsPer100g: [11, 13, 24],
    price: 55,
    verified: true,
  },

  coffee: {
    name: "Kawa",
    type: "nut",
    subType: "ben",
    color: "#3E2723",
    unitWeights: {
      lz: 5,
    },
    kcalPer100g: 2,
    nutrientsPer100g: [0, 0.5, 0.1],
  },

  inka_coffee: {
    name: "Kawa Inka",
    type: "nut",
    subType: "ben",
    color: "#A9825A",
    unitWeights: {
      lzi: 2,
      lz: 5,
      szk: 200,
    },
    kcalPer100g: 360,
    nutrientsPer100g: [0.2, 79, 4.8],
    price: 49.9,
    verified: true,
  },
};
