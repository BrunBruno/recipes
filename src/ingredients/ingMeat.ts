import type { IngredientItem } from "../types";

type IngId =
  //// 1. JAJA ////
  | "egg"
  | "egg_yolk"
  | "egg_white"
  | "eggs_quail" // egg_quail
  | "eggs_duck" // egg_duck
  | "eggs_guinea_fowl" // egg_guinea_fowl
  | "eggs_goose" // egg_goose

  //// 2. DRÓB - KURCZAK ////
  | "chicken_breast"
  | "chicken_tenderloin"
  | "chicken_quarters"
  | "chicken_drums"
  | "chicken_thigh"
  | "chicken_whole"
  | "chicken_soup_portion"
  | "chicken_ground"
  | "chicken_liver"

  //// 3. DRÓB - INDYK ////
  | "turkey_breast"
  | "turkey_wing"
  | "turkey_neck"
  | "turkey_soup_portion"

  //// 4. WIEPRZOWINA ////
  | "pork_loin"
  | "pork_neck"
  | "pork_ham"
  | "pork_tenderloin"
  | "pork_shoulder"
  | "pork_stew"
  | "pork_ribs"
  | "pork_ground"
  | "pork_ground_with_beef"

  //// 5. WOŁOWINA I JAGNIĘCINA ////
  | "beef_stew"
  | "beef_ground"
  | "beef_steak"
  | "beef_sirloin_steak"
  | "beef_round"
  | "beef_shoulder"
  | "beef_shank"
  | "beef_soup_cut"
  | "mutton"

  //// 6. WĘDLINY, SZYNKI I BOCZKI ////
  | "ham_slices"
  | "ham_cooked"
  | "polendwica" // ham_loin
  | "chicken_ham" // ham_chicken
  | "turkey_ham" // ham_turkey
  | "smoked_ham" // ham_smoked
  | "ham_canned"
  | "mortadella"
  | "salami"
  | "mini_salami" // salami_mini
  | "pepperoni"
  | "chorizo"
  | "bacon_slices"
  | "bacon_block"
  | "smoked_bacon" // bacon_smoked
  | "brewed_bacon" // bacon_brewed

  //// 7. KIEŁBASY, PARÓWKI I PASZTETY ////
  | "sausage"
  | "smoked_sausage" // sausage_smoked
  | "white_sausage" // sausage_white
  | "white_sausages" // sausages_white
  | "cooked_kabanos" // kabanos_cooked
  | "sausages" // frankfurters_basic
  | "sausages_pork"
  | "sausages_chicken"
  | "sausages_berlinki"
  | "sausages_ham"
  | "serdelki"
  | "frankfurters"
  | "meat_spread"
  | "liver_sausage"

  //// 8. GOTOWE PRODUKTY MIĘSNE ////
  | "chicken_breaded_fillets"
  | "spicy_tenderloins" // chicken_spicy_tenderloins
  | "spicy_wings" // chicken_spicy_wings
  | "chicken_nuggets"
  | "rotisserie_chicken" // chicken_rotisserie
  | "burger_patties"
  | "pork_knuckle_ready";

export const iMET: Record<IngId, IngredientItem> = {
  //// 1. JAJA ////
  egg: {
    name: "Jajko",
    type: "met",
    subType: "egg",
    color: "#FFEC99",
    unitWeights: {
      szt: 60,
    },
    kcalPer100g: 151,
    nutrientsPer100g: [10.9, 0.9, 12.4],
    price: 19.2,
  },

  egg_yolk: {
    name: "Żółtko",
    type: "met",
    subType: "egg",
    color: "#FBC02D",
    unitWeights: {
      szt: 17,
    },
    kcalPer100g: 322,
    nutrientsPer100g: [16, 0.6, 16],
  },

  egg_white: {
    name: "Białko",
    type: "met",
    subType: "egg",
    color: "#FAFAFA",
    unitWeights: {
      szt: 43,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 0.7, 10.9],
  },

  eggs_quail: {
    name: "Jaja przepiórcze",
    type: "met",
    subType: "egg",
    color: "#D7CCC8",
    unitWeights: {
      szt: 10,
      opak: 180,
    },
    kcalPer100g: 158,
    nutrientsPer100g: [11, 0.4, 13],
  },

  eggs_duck: {
    name: "Jaja kacze",
    type: "met",
    subType: "egg",
    color: "#EFEBE9",
    unitWeights: {
      szt: 70,
      opak: 420,
    },
    kcalPer100g: 185,
    nutrientsPer100g: [13.8, 0.8, 12.8],
  },

  eggs_guinea_fowl: {
    name: "Jaja perlicze",
    type: "met",
    subType: "egg",
    color: "#D7CCC8",
    unitWeights: {
      szt: 40,
      opak: 400,
    },
    kcalPer100g: 160,
    nutrientsPer100g: [12, 0.5, 13],
  },

  eggs_goose: {
    name: "Jaja gęsie",
    type: "met",
    subType: "egg",
    color: "#FAFAFA",
    unitWeights: {
      szt: 140,
      opak: 700,
    },
    kcalPer100g: 185,
    nutrientsPer100g: [13.5, 0.7, 13.9],
  },

  //// 2. DRÓB - KURCZAK ////
  chicken_breast: {
    name: "Pierś z kurczaka",
    type: "met",
    subType: "pou",
    color: "#F5D7B2",
    unitWeights: {
      opak: 400,
      szt: 200,
    },
    kcalPer100g: 164,
    nutrientsPer100g: [1.5, 0, 23.1],
    price: 26,
  },

  chicken_tenderloin: {
    name: "Polędwiczki z kurczaka",
    type: "met",
    subType: "pou",
    color: "#F5D7B2",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 120,
    nutrientsPer100g: [1.2, 0, 22],
  },

  chicken_quarters: {
    name: "Ćwiartka kurczaka",
    type: "met",
    subType: "pou",
    color: "#E8C4A2",
    unitWeights: {
      szt: 250,
      opak: 500,
    },
    kcalPer100g: 190,
    nutrientsPer100g: [12, 0, 18],
    price: 9,
  },

  chicken_drums: {
    name: "Pałki z kurczaka",
    type: "met",
    subType: "pou",
    color: "#E0B89A",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 190,
    nutrientsPer100g: [12, 0, 18],
    price: 13,
  },

  chicken_thigh: {
    name: "Udo kurczaka",
    type: "met",
    subType: "pou",
    color: "#D9A98F",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 215,
    nutrientsPer100g: [15, 0, 17],
    price: 14,
  },

  chicken_whole: {
    name: "Kurczak cały",
    type: "met",
    subType: "pou",
    color: "#E6C2A6",
    unitWeights: {
      szt: 1200,
    },
    kcalPer100g: 165,
    nutrientsPer100g: [9, 0, 20],
  },

  chicken_soup_portion: {
    name: "Porcja rosołowa z kurczaka",
    type: "met",
    subType: "pou",
    color: "#DDBBA0",
    unitWeights: {
      szt: 400,
    },
    kcalPer100g: 190,
    nutrientsPer100g: [13, 0, 19],
    price: 7,
  },

  chicken_ground: {
    name: "Mięso mielone z kurczaka",
    type: "met",
    subType: "pou",
    color: "#EED3C2",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 143,
    nutrientsPer100g: [8, 0, 17],
  },

  chicken_liver: {
    name: "Wątroba drobiowa",
    type: "met",
    subType: "pou",
    color: "#8D3B3B",
    unitWeights: {
      opak: 450,
    },
    kcalPer100g: 119,
    nutrientsPer100g: [4.8, 1.5, 17],
    price: 11.1,
  },

  //// 3. DRÓB - INDYK ////
  turkey_breast: {
    name: "Pierś z indyka",
    type: "met",
    subType: "pou",
    color: "#F2D6C9",
    unitWeights: {
      opak: 600,
      szt: 150,
    },
    kcalPer100g: 135,
    nutrientsPer100g: [3, 0, 29],
  },

  turkey_wing: {
    name: "Skrzydło z indyka",
    type: "met",
    subType: "pou",
    color: "#E5C2B8",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 203,
    nutrientsPer100g: [14, 0, 27],
  },

  turkey_neck: {
    name: "Szyja z indyka",
    type: "met",
    subType: "pou",
    color: "#D4A6A0",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 170,
    nutrientsPer100g: [11, 0, 18],
  },

  turkey_soup_portion: {
    name: "Porcja rosołowa z indyka",
    type: "met",
    subType: "pou",
    color: "#E0A080",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 145,
    nutrientsPer100g: [9, 0, 16],
    price: 13,
  },

  //// 4. WIEPRZOWINA ////
  pork_loin: {
    name: "Schab wieprzowy",
    type: "met",
    color: "#F2A7A0",
    unitWeights: {
      plas: 72,
      opak: 360,
    },
    kcalPer100g: 190,
    nutrientsPer100g: [10, 0, 22],
    price: 33,
  },

  pork_neck: {
    name: "Karkówka",
    type: "met",
    color: "#D97C7C",
    unitWeights: {
      plas: 100,
      opak: 500,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [22, 0, 18],
    price: 30,
  },

  pork_ham: {
    name: "Szynka ze schabu",
    type: "met",
    color: "#E57373",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 145,
    nutrientsPer100g: [6, 1, 21],
  },

  pork_tenderloin: {
    name: "Polędwica wieprzowa",
    type: "met",
    color: "#F5B5B0",
    unitWeights: {
      plas: 60,
      opak: 600,
    },
    kcalPer100g: 143,
    nutrientsPer100g: [4, 0, 26],
  },

  pork_shoulder: {
    name: "Łopatka wieprzowa",
    type: "met",
    color: "#C97A7A",
    unitWeights: {},
    kcalPer100g: 250,
    nutrientsPer100g: [20, 0, 17],
  },

  pork_stew: {
    name: "Mięso wieprzowe na gulasz",
    type: "met",
    color: "#C96F6F",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 242,
    nutrientsPer100g: [20, 0, 18],
    price: 26,
  },

  pork_ribs: {
    name: "Żeberka wieprzowe",
    type: "met",
    color: "#B85C5C",
    unitWeights: {
      szt: 80,
    },
    kcalPer100g: 291,
    nutrientsPer100g: [24, 0, 17],
    price: 24,
  },

  pork_ground: {
    name: "Mięso mielone wieprzowe",
    type: "met",
    color: "#E8A0A0",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 263,
    nutrientsPer100g: [23, 0, 17],
    price: 24,
  },

  pork_ground_with_beef: {
    name: "Mięso mielone wieprzowo-wołowe",
    type: "met",
    color: "#C38A8A",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 191,
    nutrientsPer100g: [13, 0.5, 18],
    price: 24,
    verified: true,
  },

  //// 5. WOŁOWINA I JAGNIĘCINA ////
  beef_stew: {
    name: "Mięso wołowe na gulasz",
    type: "met",
    color: "#8B3A3A",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 215,
    nutrientsPer100g: [15, 0, 21],
    price: 55,
  },

  beef_ground: {
    name: "Mięso mielone wołowe",
    type: "met",
    color: "#A94442",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [20, 0, 17],
    price: 42.5,
  },

  beef_steak: {
    name: "Stek wołowy",
    group: "steak",
    type: "met",
    color: "#7B2D2D",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [20, 0, 18],
    price: 70,
  },

  beef_sirloin_steak: {
    name: "Stek rostbef",
    group: "steak",
    type: "met",
    color: "#9E3F32",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 220,
    nutrientsPer100g: [27, 0, 12],
    price: 69.9,
  },

  beef_round: {
    name: "Wołowina z udźca",
    type: "met",
    color: "#8D6E63",
    kcalPer100g: 154,
    nutrientsPer100g: [7.0, 0, 21.0],
  },

  beef_shoulder: {
    name: "Łopatka wołowa",
    type: "met",
    color: "#8D4E3D",
    kcalPer100g: 180,
    nutrientsPer100g: [12, 0, 20],
  },

  beef_shank: {
    name: "Pręga wołowa",
    type: "met",
    color: "#A85C4B",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 190,
    nutrientsPer100g: [12, 0, 20],
    price: 45,
  },

  beef_soup_cut: {
    name: "Porcja rosołowa wołowa",
    type: "met",
    color: "#B56A52",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 180,
    nutrientsPer100g: [12, 0, 18],
    price: 27.9,
  },

  mutton: {
    name: "Jagnięcina",
    type: "met",
    color: "#B71C1C",
    kcalPer100g: 294,
    nutrientsPer100g: [21, 0, 25],
  },

  //// 6. WĘDLINY, SZYNKI I BOCZKI ////
  ham_slices: {
    name: "Szynka",
    type: "met",
    subType: "crd",
    color: "#F28B82",
    unitWeights: {
      plas: 15,
      opak: 140,
    },
    kcalPer100g: 102,
    nutrientsPer100g: [2, 3, 18],
    price: 40,
    verified: true,
  },

  ham_cooked: {
    name: "Szynka gotowana",
    type: "met",
    subType: "crd",
    color: "#F6A6A1",
    unitWeights: {
      plas: 15,
      opak: 140,
    },
    kcalPer100g: 108,
    nutrientsPer100g: [2, 4, 18],
    price: 40,
  },

  polendwica: {
    name: "Polędwica",
    type: "met",
    subType: "crd",
    color: "#E9967A",
    unitWeights: {
      plas: 12,
      opak: 100,
    },
    kcalPer100g: 99,
    nutrientsPer100g: [2.6, 1, 18],
    price: 50,
    verified: true,
  },

  chicken_ham: {
    name: "Szynka z kurczaka",
    type: "met",
    subType: "crd",
    color: "#F4B6A6",
    unitWeights: {
      plas: 15,
      opak: 250,
    },
    kcalPer100g: 110,
    nutrientsPer100g: [4, 2, 16],
    price: 40,
    verified: true,
  },

  turkey_ham: {
    name: "Szynka z indyka",
    type: "met",
    subType: "crd",
    color: "#F6C1B4",
    unitWeights: {
      plas: 15,
      opak: 250,
    },
    kcalPer100g: 126,
    nutrientsPer100g: [5, 2, 18],
    price: 40,
  },

  smoked_ham: {
    name: "Szynka zawędzana",
    type: "met",
    subType: "crd",
    color: "#D97B66",
    unitWeights: {
      plas: 15,
      opak: 250,
    },
    kcalPer100g: 121,
    nutrientsPer100g: [4, 2.8, 18],
    price: 40,
    verified: true,
  },

  ham_canned: {
    name: "Szynka konserwowa",
    type: "met",
    subType: "crd",
    color: "#E07A73",
    unitWeights: {
      plas: 15,
      opak: 140,
    },
    kcalPer100g: 145,
    nutrientsPer100g: [3, 9, 13],
  },

  mortadella: {
    name: "Mortadela",
    type: "met",
    subType: "crd",
    color: "#F4A6A6",
    unitWeights: {
      plas: 30,
      szt: 500,
      opak: 500,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [23, 3, 12],
  },

  salami: {
    name: "Salami",
    type: "met",
    subType: "crd",
    color: "#A63D40",
    unitWeights: {
      plas: 10,
      opak: 160,
    },
    kcalPer100g: 413,
    nutrientsPer100g: [36, 1.5, 20],
    price: 52.5,
    verified: true,
  },

  mini_salami: {
    name: "Salami mini",
    type: "met",
    subType: "crd",
    color: "#A63D40",
    unitWeights: {
      plas: 2.5,
      opak: 80,
    },
    kcalPer100g: 413,
    nutrientsPer100g: [36, 1.5, 20],
  },

  pepperoni: {
    name: "Pepperoni",
    type: "met",
    subType: "crd",
    color: "#B71C1C",
    unitWeights: {
      plas: 5,
      opak: 100,
    },
    kcalPer100g: 460,
    nutrientsPer100g: [40, 1, 23],
  },

  chorizo: {
    name: "Chorizo",
    type: "met",
    subType: "crd",
    color: "#C62828",
    unitWeights: {
      plas: 6,
      opak: 100,
    },
    kcalPer100g: 455,
    nutrientsPer100g: [38, 1, 24],
    price: 133,
  },

  bacon_slices: {
    name: "Boczek w plastrach",
    type: "met",
    subType: "crd",
    color: "#B56576",
    unitWeights: {
      plas: 15,
      opak: 120,
    },
    kcalPer100g: 274,
    nutrientsPer100g: [23, 0.6, 16],
    price: 58.5,
    verified: true,
  },

  bacon_block: {
    name: "Boczek w kostce",
    type: "met",
    subType: "crd",
    color: "#8D4A43",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 301,
    nutrientsPer100g: [27, 0.5, 14],
    price: 28.9,
    verified: true,
  },

  smoked_bacon: {
    name: "Boczek wędzony",
    type: "met",
    subType: "crd",
    color: "#D98C6B",
    unitWeights: {
      plas: 15,
    },
    kcalPer100g: 274,
    nutrientsPer100g: [23, 0.6, 16],
    price: 58.5,
    verified: true,
  },

  brewed_bacon: {
    name: "Boczek parzony",
    type: "met",
    subType: "crd",
    color: "#E7A07A",
    unitWeights: {
      plas: 15,
    },
    kcalPer100g: 400,
    nutrientsPer100g: [38, 0, 14],
  },

  //// 7. KIEŁBASY, PARÓWKI I PASZTETY ////
  sausage: {
    name: "Kiełbasa",
    type: "met",
    subType: "crd",
    color: "#C06C5B",
    unitWeights: {
      peto: 250,
      opak: 500,
    },
    kcalPer100g: 227,
    nutrientsPer100g: [18.4, 2, 13.1],
    price: 23.8,
    verified: true,
  },

  smoked_sausage: {
    name: "Kiełbasa wędzona",
    type: "met",
    subType: "crd",
    color: "#8D6E63",
    unitWeights: {
      szt: 120,
      opak: 400,
    },
    kcalPer100g: 320,
    nutrientsPer100g: [27, 1, 18],
  },

  white_sausage: {
    name: "Biała kiełbasa",
    type: "met",
    subType: "crd",
    color: "#BFAE9A",
    kcalPer100g: 270,
    nutrientsPer100g: [23, 2, 14],
    price: 24,
  },

  white_sausages: {
    name: "Biała kiełbaski",
    type: "met",
    subType: "crd",
    color: "#D7CCC8",
    unitWeights: {
      szt: 80,
      opak: 500,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [12, 0, 23],
    price: 27,
  },

  cooked_kabanos: {
    name: "Kabanosy parzone",
    type: "met",
    subType: "crd",
    color: "#B76A50",
    unitWeights: {
      opak: 230,
      peto: 23,
    },
    kcalPer100g: 468,
    nutrientsPer100g: [39, 7.4, 21],
    price: 58.7,
    verified: true,
  },

  sausages: {
    name: "Parówki",
    type: "met",
    subType: "crd",
    color: "#B85C4C",
    unitWeights: {
      szt: 50,
    },
    kcalPer100g: 252,
    nutrientsPer100g: [21, 2.7, 13],
    price: 16.4,
    verified: true,
  },

  sausages_pork: {
    name: "Parówki wieprzowe",
    type: "met",
    subType: "crd",
    color: "#B65A4A",
    unitWeights: {
      szt: 50,
      opak: 700,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [22, 3.1, 12],
    price: 16.4,
    verified: true,
  },

  sausages_chicken: {
    name: "Parówki drobiowe",
    type: "met",
    subType: "crd",
    color: "#D9A06C",
    unitWeights: {
      szt: 50,
      opak: 700,
    },
    kcalPer100g: 220,
    nutrientsPer100g: [17, 3.5, 14],
    price: 14.3,
  },

  sausages_berlinki: {
    name: "Parówki Berlinki",
    type: "met",
    subType: "crd",
    color: "#D68E56",
    unitWeights: {
      szt: 45,
      opak: 225,
    },
    kcalPer100g: 207,
    nutrientsPer100g: [16, 2.8, 13],
    price: 22,
    verified: true,
  },

  sausages_ham: {
    name: "Parówki z szynki",
    type: "met",
    subType: "crd",
    color: "#D98B83",
    unitWeights: {},
    kcalPer100g: 278,
    nutrientsPer100g: [24, 1.5, 14],
    verified: true,
  },

  serdelki: {
    name: "Serdelki",
    type: "met",
    subType: "crd",
    color: "#A85A4A",
    unitWeights: {
      szt: 75,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [25, 2, 14],
    verified: true,
  },

  frankfurters: {
    name: "Frankfurterki",
    type: "met",
    subType: "crd",
    color: "#D98B62",
    unitWeights: {
      szt: 50,
    },
    kcalPer100g: 247,
    nutrientsPer100g: [19, 0.4, 18.5],
    price: 31.1,
    verified: true,
  },

  meat_spread: {
    name: "Pasztet",
    group: "meat_spread",
    type: "met",
    subType: "can",
    color: "#A1887F",
    unitWeights: {
      opak: 131,
    },
    kcalPer100g: 187,
    nutrientsPer100g: [14, 6.7, 12.4],
  },

  liver_sausage: {
    name: "Pasztetowa",
    group: "meat_spread",
    type: "met",
    subType: "can",
    color: "#e9cebd",
    unitWeights: {
      opak: 300,
    },
    kcalPer100g: 237,
    nutrientsPer100g: [20, 3.5, 10],
    price: 9.3,
    verified: true,
  },

  //// 8. GOTOWE PRODUKTY MIĘSNE ////
  chicken_breaded_fillets: {
    name: "Panierowane filety z kurczaka",
    type: "met",
    subType: "pou",
    color: "#E8B064",
    unitWeights: {
      opak: 400,
      szt: 100,
    },
    kcalPer100g: 172,
    nutrientsPer100g: [7.3, 8.8, 17],
    price: 40,
    verified: true,
  },

  spicy_tenderloins: {
    name: "Pikantne polędwiczki",
    type: "met",
    subType: "pou",
    color: "#F76707",
    unitWeights: {
      opak: 400,
      szt: 60,
    },
    kcalPer100g: 162,
    nutrientsPer100g: [6.5, 6.4, 19],
    price: 37.5,
    verified: true,
  },

  spicy_wings: {
    name: "Pikantne skrzydełka",
    type: "met",
    subType: "pou",
    color: "#F76707",
    unitWeights: {
      opak: 500,
      szt: 60,
    },
    kcalPer100g: 235,
    nutrientsPer100g: [15, 8, 18],
  },

  chicken_nuggets: {
    name: "Nuggetsy z kurczaka",
    type: "met",
    subType: "pou",
    color: "#F4C27A",
    unitWeights: {
      opak: 350,
    },
    kcalPer100g: 241,
    nutrientsPer100g: [12, 18, 14],
    price: 32,
    verified: true,
  },

  rotisserie_chicken: {
    name: "Kurczak z rożna",
    type: "met",
    subType: "pou",
    color: "#8F411C",
    unitWeights: {
      kst: 1000,
    },
    kcalPer100g: 167,
    nutrientsPer100g: [7.2, 0, 25],
    verified: true,
  },

  burger_patties: {
    name: "Kotleciki hamburgerowe",
    type: "met",
    color: "#6D4C41",
    unitWeights: {
      szt: 50,
      opak: 250,
    },
    kcalPer100g: 259,
    nutrientsPer100g: [20, 8.9, 12],
    price: 9.9,
    verified: true,
  },

  pork_knuckle_ready: {
    name: "Golonka gotowa",
    type: "met",
    color: "#A05A4A",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [24, 0, 20],
    price: 28,
  },
};
