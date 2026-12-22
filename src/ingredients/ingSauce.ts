import type { IngredientItem } from "../types";

type IngId =
  //// 1. KETCHUPY I MAJONEZY ////
  | "ketchup"
  | "ketchup_spicy"
  | "ketchup_pudliszki" // ketchup_brand_pudliszki
  | "mayonnaise"
  | "winiary_mayonnaise" // mayonnaise_brand_winiary
  | "kielecki_mayonnaise" // mayonnaise_brand_kielecki

  //// 2. MUSZTARDY ////
  | "mustard"
  | "mustard_sarepska"
  | "mustard_delicatessen"
  | "mustard_french"
  | "mustard_honey"
  | "mustard_table"
  | "mustard_dijon"
  | "mustard_russian"
  | "mustard_dessert"
  | "mustard_kremser"
  | "mustard_sun"
  | "mustard_bbq"

  //// 3. SOSY DO BURGERÓW, DAŃ I SAŁATEK ////
  | "garlic_sauce" // sauce_garlic
  | "hamburger_sauce" // sauce_hamburger
  | "american_sauce" // sauce_american
  | "thousand_island" // sauce_thousand_island
  | "remoulade" // sauce_remoulade
  | "horseradish_sauce" // sauce_horseradish
  | "cream_sauce" // sauce_cream
  | "curry_sauce" // sauce_curry
  | "barbecue_sauce" // sauce_bbq

  //// 4. SOSY OSTRE ////
  | "sriracha" // sauce_sriracha
  | "mexican_sauce" // sauce_mexican
  | "wasabi" // sauce_wasabi
  | "trinidad_scorpion_sauce" // sauce_trinidad_scorpion

  //// 5. SOSY AZJATYCKIE I PRZYPRAWOWE ////
  | "sweet_sour_sauce" // sauce_sweet_sour
  | "fish_sauce" // sauce_fish
  | "oyster_sauce" // sauce_oyster
  | "worcestershire_sauce"; // sauce_worcestershire

export const iSAU: Record<IngId, IngredientItem> = {
  //// 1. KETCHUPY I MAJONEZY ////
  ketchup: {
    name: "Ketchup",
    type: "sau",
    color: "#D32F2F",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 109,
    nutrientsPer100g: [0, 25, 1.7],
    price: 16.2,
    verified: true,
  },

  ketchup_spicy: {
    name: "Pikantny ketchup",
    type: "sau",
    color: "#C62828",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 110,
    nutrientsPer100g: [0, 25, 1.8],
  },

  ketchup_pudliszki: {
    name: "Ketchup Pudliszki",
    type: "sau",
    color: "#D32F2F",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 109,
    nutrientsPer100g: [0.1, 24, 1.3],
    price: 13,
  },

  mayonnaise: {
    name: "Majonez",
    type: "sau",
    color: "#FFFDE7",
    unitWeights: {
      lz: 15,
      lzi: 5,
      opak: 500,
    },
    kcalPer100g: 631,
    nutrientsPer100g: [68, 2.3, 1.9],
    verified: true,
  },

  winiary_mayonnaise: {
    name: "Majonez Winiary",
    type: "sau",
    color: "#F4E8B1",
    unitWeights: {
      ml: 0.95,
      lzi: 4.8,
      lz: 14.2,
      opak: 400,
    },
    kcalPer100g: 683,
    nutrientsPer100g: [75.0, 3.0, 1.3],
    price: 20,
  },

  kielecki_mayonnaise: {
    name: "Majonez Kielecki",
    type: "sau",
    color: "#F2E3A0",
    unitWeights: {
      ml: 0.95,
      lzi: 4.8,
      lz: 14.2,
      opak: 400,
    },
    kcalPer100g: 631,
    nutrientsPer100g: [68, 2.3, 1.9],
    price: 18,
    verified: true,
  },

  //// 2. MUSZTARDY ////
  mustard: {
    name: "Musztarda",
    type: "sau",
    color: "#FBC02D",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 96,
    nutrientsPer100g: [5.5, 3.1, 5.2],
    price: 20,
    verified: true,
  },

  mustard_sarepska: {
    name: "Musztarda sarepska",
    type: "sau",
    color: "#E1AD01",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 101,
    nutrientsPer100g: [5.1, 8.3, 3.7],
    price: 20,
    verified: true,
  },

  mustard_delicatessen: {
    name: "Musztarda delikatesowa",
    type: "sau",
    color: "#F4C430",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 100,
    nutrientsPer100g: [4.4,10,3.3],
    price: 20,
    verified:true
  },

  mustard_french: {
    name: "Musztarda francuska",
    type: "sau",
    color: "#D4AF37",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 135,
    nutrientsPer100g: [6.8, 12.0, 5.5],
    price: 20,
  },

  mustard_honey: {
    name: "Musztarda miodowa",
    type: "sau",
    color: "#E6A817",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 165,
    nutrientsPer100g: [4.2, 26.0, 3.8],
    price: 20,
  },

  mustard_table: {
    name: "Musztarda stołowa",
    type: "sau",
    color: "#D9B84A",
    unitWeights: {
      lzi: 5,
      lz: 15,
      opak: 200,
    },
    kcalPer100g: 140,
    nutrientsPer100g: [7, 8, 6],
    price: 14.2,
  },

  mustard_dijon: {
    name: "Musztarda Dijon",
    type: "sau",
    color: "#E2CA73",
    unitWeights: {
      lz: 15,
      lzi: 5,
      opak: 165,
    },
    kcalPer100g: 174,
    nutrientsPer100g: [11, 8.4, 7.7],
    price: 17,
    verified: true,
  },

  mustard_russian: {
    name: "Musztarda rosyjska",
    type: "sau",
    color: "#C78C06",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 150,
    nutrientsPer100g: [6.0, 6.5, 7.0],
    price: 20,
  },

  mustard_dessert: {
    name: "Musztarda deserowa",
    type: "sau",
    color: "#FDD835",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 120,
    nutrientsPer100g: [4.5, 4.0, 10.0],
    price: 20,
  },

  mustard_kremser: {
    name: "Musztarda Kremser",
    type: "sau",
    color: "#F9A825",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 150,
    nutrientsPer100g: [9, 6, 7],
    price: 20,
  },

  mustard_sun: {
    name: "Musztarda słoneczna",
    type: "sau",
    color: "#FBC02D",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 160,
    nutrientsPer100g: [5, 8, 10],
  },

  mustard_bbq: {
    name: "Musztarda barbecue",
    type: "sau",
    color: "#CD7A00",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 123,
    nutrientsPer100g: [1.8, 24.5, 1.8],
    price: 32,
    verified: true,
  },

  //// 3. SOSY DO BURGERÓW, DAŃ I SAŁATEK ////
  garlic_sauce: {
    name: "Sos czosnkowy",
    type: "sau",
    color: "#F5F5DC",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 371,
    nutrientsPer100g: [35, 11, 1.9],
    price: 32,
    verified: true,
  },

  hamburger_sauce: {
    name: "Sos hamburgerowy",
    type: "sau",
    color: "#D49B57",
    unitWeights: {
      ml: 1.0,
      lzi: 5,
      lz: 15,
      opak: 400,
    },
    kcalPer100g: 310,
    nutrientsPer100g: [30.0, 10.0, 1.2],
    price: 13.4,
  },

  american_sauce: {
    name: "Sos amerykański",
    type: "sau",
    color: "#FF8B00",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 150,
    nutrientsPer100g: [1.5, 20, 10],
  },

  thousand_island: {
    name: "Sos 1000 wysp",
    type: "sau",
    color: "#F5A97F",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 370,
    nutrientsPer100g: [1, 15, 35],
  },

  remoulade: {
    name: "Remoulada",
    type: "sau",
    color: "#F5E6A3",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 480,
    nutrientsPer100g: [1, 6, 50],
    price: 32,
  },

  horseradish_sauce: {
    name: "Sos chrzanowy",
    type: "sau",
    color: "#F8F9FA",
    unitWeights: {
      lzi: 15,
      opak: 200,
    },
    kcalPer100g: 148,
    nutrientsPer100g: [9.4, 11, 2.7],
    verified: true,
  },

  cream_sauce: {
    name: "Sos śmietanowy",
    type: "sau",
    color: "#F2E4C8",
    kcalPer100g: 280,
    nutrientsPer100g: [27.0, 5.0, 2.0],
  },

  curry_sauce: {
    name: "Sos curry",
    type: "sau",
    color: "#FFB300",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 328,
    nutrientsPer100g: [28, 18, 1.6],
    verified: true,
  },

  barbecue_sauce: {
    name: "Sos barbecue",
    type: "sau",
    color: "#5D4037",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 142,
    nutrientsPer100g: [0.2, 34, 0.8],
    verified: true,
  },

  //// 4. SOSY OSTRE ////
  sriracha: {
    name: "Sos sriracha",
    type: "sau",
    color: "#C62828",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 87,
    nutrientsPer100g: [0.5, 19, 1.6],
    price: 24,
    verified: true,
  },

  mexican_sauce: {
    name: "Sos meksykański",
    type: "sau",
    color: "#E53935",
    unitWeights: {
      lz: 15,
      lzi: 5,
    },
    kcalPer100g: 90,
    nutrientsPer100g: [2, 18, 1],
  },

  wasabi: {
    name: "Wasabi",
    type: "sau",
    color: "#8BAE45",
    unitWeights: {
      lzi: 5,
    },
    kcalPer100g: 110,
    nutrientsPer100g: [0, 24, 4],
  },

  trinidad_scorpion_sauce: {
    name: "Sos Trinidad Scorpion",
    type: "sau",
    subType: "hot",
    color: "#C94A32",
    kcalPer100g: 40,
    nutrientsPer100g: [0.5, 8, 1],
  },

  //// 5. SOSY AZJATYCKIE I PRZYPRAWOWE ////
  sweet_sour_sauce: {
    name: "Słodko-kwaśny",
    type: "sau",
    color: "#E85D2A",
    kcalPer100g: 160,
    nutrientsPer100g: [0.2, 38.0, 0.5],
  },

  fish_sauce: {
    name: "Sos rybny",
    type: "sau",
    color: "#7A3B1E",
    unitWeights: {
      ml: 0.8,
      lzi: 4,
      lz: 12,
      opak: 360,
    },
    kcalPer100g: 36,
    nutrientsPer100g: [0, 2.9, 6],
    price: 38.6,
    verified: true,
  },

  oyster_sauce: {
    name: "Sos ostrygowy",
    type: "sau",
    color: "#2C1D0C",
    unitWeights: {
      ml: 1.2,
      lzi: 6,
      lz: 18,
      opak: 230,
    },
    kcalPer100g: 110,
    nutrientsPer100g: [0, 24.0, 0],
    price: 30.4,
    verified: true,
  },

  worcestershire_sauce: {
    name: "Sos Worcestershire",
    type: "sau",
    color: "#3A1F04",
    unitWeights: {
      ml: 1.15,
      lzi: 5.7,
      lz: 17.2,
      opak: 250,
    },
    kcalPer100g: 78,
    nutrientsPer100g: [0.2, 18.0, 0.7],
  },
};
