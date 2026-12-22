import type { IngredientItem } from "../types";

type IngId =
  //// 1. CUKRY I SŁODZIKI ////
  | "sugar"
  | "powdered_sugar" // sugar_powdered
  | "vanilla_sugar" // sugar_vanilla
  | "refined_sugar" // sugar_refined
  | "brown_sugar" // sugar_brown
  | "xylitol"

  //// 2. DODATKI DO PIECZENIA I ŻELOWANIA ////
  | "baking_powder"
  | "baking_soda"
  | "yeast"
  | "instant_yeast" // yeast_instant
  | "citric_acid"
  | "gelatin"
  | "gelatin_bloom_220"
  | "vanilla_flavor"
  | "sugar_sprinkles"

  //// 3. DESERY W PROSZKU (BUDYNIE, KISIELE, GALARETKI) ////
  | "vanilla_pudding" // pudding_vanilla
  | "chocolate_pudding" // pudding_chocolate
  | "strawberry_kissel" // kissel_strawberry
  | "lemon_kissel" // kissel_lemon
  | "raspberry_kissel" // kissel_raspberry
  | "forest_strawberry_kissel" // kissel_forest_strawberry
  | "cherry_kissel" // kissel_cherry
  | "raspberry_jelly" // jelly_raspberry
  | "lemon_jelly" // jelly_lemon

  //// 4. ZUPY W PROSZKU ////
  | "powdered_borscht" // soup_borscht_powdered
  | "powdered_zurek" // soup_zurek_powdered

  //// 5. SPECJALNE ////
  | "none";

export const iOTH: Record<IngId, IngredientItem> = {
  //// 1. CUKRY I SŁODZIKI ////
  sugar: {
    name: "Cukier",
    type: "oth",
    subType: "sug",
    color: "#FAFAFA",
    unitWeights: {
      lzi: 4,
      lz: 12,
      szk: 250,
    },
    kcalPer100g: 400,
    nutrientsPer100g: [0, 100, 0],
    price: 2,
    verified: true,
  },

  powdered_sugar: {
    name: "Cukier puder",
    type: "oth",
    subType: "sug",
    color: "#FFFFFF",
    unitWeights: {
      lzi: 4,
      lz: 12,
      szk: 160,
    },
    kcalPer100g: 400,
    nutrientsPer100g: [0, 100, 0],
    price: 4.8,
    verified: true,
  },

  vanilla_sugar: {
    name: "Cukier wanilinowy",
    type: "oth",
    subType: "sug",
    color: "#FFF8E1",
    unitWeights: {
      lz: 12,
      lzi: 4,
      opak: 30,
    },
    kcalPer100g: 398,
    nutrientsPer100g: [0, 99, 0],
    verified: true,
  },

  refined_sugar: {
    name: "Rafinada",
    type: "oth",
    subType: "sug",
    color: "#FFFFFF",
    unitWeights: {
      lz: 12,
    },
    kcalPer100g: 400,
    nutrientsPer100g: [0, 100, 0],
  },

  brown_sugar: {
    name: "Cukier trzcinowy",
    type: "oth",
    subType: "sug",
    color: "#B77B45",
    unitWeights: {
      lzi: 4,
      lz: 12,
      szk: 250,
    },
    kcalPer100g: 380,
    nutrientsPer100g: [0, 98, 0],
    price: 6.8,
  },

  xylitol: {
    name: "Ksylitol",
    type: "oth",
    subType: "sug",
    color: "#FAFAFA",
    unitWeights: {
      lzi: 4,
      lz: 12,
      szk: 250,
    },
    kcalPer100g: 240,
    nutrientsPer100g: [0, 60, 0],
    price: 36,
  },

  //// 2. DODATKI DO PIECZENIA I ŻELOWANIA ////
  baking_powder: {
    name: "Proszek do pieczenia",
    type: "oth",
    color: "#F5F5F5",
    unitWeights: {
      lzi: 5,
      opak: 30,
    },
    kcalPer100g: 62,
    nutrientsPer100g: [0.3, 13, 1.9],
    verified: true,
  },

  baking_soda: {
    name: "Soda oczyszczona",
    type: "oth",
    color: "#ECEFF1",
    unitWeights: {
      lzi: 5,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 13.9,
    verified: true,
  },

  yeast: {
    name: "Drożdże",
    type: "oth",
    color: "#D7A86E",
    unitWeights: {
      opak: 7,
      kst: 100,
    },
    kcalPer100g: 105,
    nutrientsPer100g: [1, 10, 8],
  },

  instant_yeast: {
    name: "Drożdże błyskawiczne",
    type: "oth",
    color: "#C49A6C",
    unitWeights: {
      lzi: 3,
      opak: 7,
    },
    kcalPer100g: 325,
    nutrientsPer100g: [3, 35, 26],
  },

  citric_acid: {
    name: "Kwasek cytrynowy",
    type: "oth",
    color: "#E0F7FA",
    unitWeights: {
      lzi: 5,
      opak: 20,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 66.5,
    verified: true,
  },

  gelatin: {
    name: "Żelatyna",
    type: "oth",
    color: "#E0E0E0",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 0, 85],
    verified: true,
  },

  gelatin_bloom_220: {
    name: "Żelatyna Bloom 220",
    type: "oth",
    color: "#F5F5F5",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 340,
    nutrientsPer100g: [0, 0, 85],
  },

  vanilla_flavor: {
    name: "Aromat waniliowy",
    type: "oth",
    color: "#F3E5AB",
    unitWeights: {
      lzi: 5,
      lz: 15,
      ml: 1,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 233,
  },

  sugar_sprinkles: {
    name: "Posypka cukrowa",
    type: "oth",
    subType: "sug",
    color: "#F8BBD0",
    unitWeights: {
      lzi: 4,
      opak: 50,
    },
    kcalPer100g: 398,
    nutrientsPer100g: [1, 97, 0],
  },

  //// 3. DESERY W PROSZKU (BUDYNIE, KISIELE, GALARETKI) ////
  vanilla_pudding: {
    name: "Budyń waniliowy",
    type: "oth",
    color: "#FFF3C4",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [1, 80, 0],
  },

  chocolate_pudding: {
    name: "Budyń czekoladowy",
    type: "oth",
    color: "#5D4037",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [2.2, 78, 3.8],
  },

  strawberry_kissel: {
    name: "Kisiel truskawkowy",
    type: "oth",
    color: "#F8BBD0",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 0],
  },

  lemon_kissel: {
    name: "Kisiel cytrynowy",
    type: "oth",
    color: "#FFF9C4",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 0],
  },

  raspberry_kissel: {
    name: "Kisiel malinowy",
    type: "oth",
    color: "#F48FB1",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 0],
  },

  forest_strawberry_kissel: {
    name: "Kisiel poziomkowy",
    type: "oth",
    color: "#F8BBD0",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 0],
  },

  cherry_kissel: {
    name: "Kisiel wiśniowy",
    type: "oth",
    color: "#D81B60",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 0],
  },

  raspberry_jelly: {
    name: "Galaretka malinowa",
    type: "oth",
    color: "#EF9A9A",
    unitWeights: {
      opak: 75,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 8],
  },

  lemon_jelly: {
    name: "Galaretka cytrynowa",
    type: "oth",
    color: "#FFF176",
    unitWeights: {
      opak: 75,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0, 85, 8],
  },

  //// 4. ZUPY W PROSZKU ////
  powdered_borscht: {
    name: "Barszcz w proszku",
    type: "oth",
    color: "#a00e16",
    unitWeights: {
      lzi: 5,
      lz: 15,
      opak: 60,
    },
    kcalPer100g: 264,
    nutrientsPer100g: [1.2, 61.2, 2.4],
    price: 50,
  },

  powdered_zurek: {
    name: "Żurek z proszku",
    type: "oth",
    color: "#D4AC0D",
    unitWeights: {
      opak: 50,
      lz: 10,
    },
    kcalPer100g: 320,
    nutrientsPer100g: [2, 62, 10],
    price: 62.3,
  },

  //// 5. SPECJALNE ////
  none: {
    name: "NIC",
    type: "oth",
    subType: "non",
    unitWeights: {
      krom: 0,
      kst: 0,
      lst: 0,
      lz: 0,
      lzi: 0,
      ml: 0,
      opak: 0,
      peto: 0,
      plas: 0,
      szk: 0,
      szt: 0,
      zbk: 0,
      ziar: 0,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 0,
    verified: true,
  },
};
