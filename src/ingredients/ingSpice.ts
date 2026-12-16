import type { IngredientItem } from "../types";

type IngId =
  //// 1. SOLE I PIEPRZE ////
  | "salt"
  | "sea_salt"
  | "black_pepper" // pepper_black
  | "ground_pepper" // pepper_ground
  | "pepper_grains" // pepper_whole
  | "colorful_pepper" // pepper_colorful
  | "orange_pepper" // pepper_orange
  | "herbal_pepper" // pepper_herbal
  | "cayenne_pepper" // pepper_cayenne

  //// 2. PAPRYKI I CHILLI ////
  | "sweet_paprika" // paprika_sweet
  | "hot_paprika" // paprika_hot
  | "smoked_paprika" // paprika_smoked
  | "chilli" // chili_ground
  | "chili_flakes"

  //// 3. PRZYPRAWY JEDNOSKŁADNIKOWE I KORZENNE ////
  | "granulated_garlic" // garlic_granulated
  | "granulated_onion" // onion_granulated
  | "tomato_sun_dried"
  | "turmeric"
  | "cumin"
  | "black_seed"
  | "fenugreek"
  | "white_mustard_seeds" // mustard_seeds_white
  | "sumac"
  | "juniper_berries"
  | "allspice"
  | "nutmeg"
  | "cinnamon"
  | "clove" // clove_whole
  | "ground_cloves" // clove_ground
  | "cardamom"
  | "ground_ginger" // ginger_ground
  | "star_anise" // anise_star
  | "anise_seeds"
  | "saffron_threads"

  //// 4. MIESZANKI PRZYPRAWOWE I PASTY ////
  | "curry" // blend_curry
  | "red_curry" // blend_red_curry
  | "garam_masala" // blend_garam_masala
  | "chinese_five_spice" // blend_chinese_five_spice
  | "zaatar" // blend_zaatar
  | "savory_chubritza" // blend_chubritza
  | "harissa" // blend_harissa
  | "gingerbread_seasoning" // seasoning_gingerbread
  | "vegetable_seasoning" // seasoning_vegetable
  | "potato_seasoning" // seasoning_potato
  | "meat_seasoning" // seasoning_meat
  | "minced_meat_seasoning" // seasoning_minced_meat
  | "golden_chicken_seasoning" // seasoning_chicken_golden
  | "gyros_spice" // seasoning_gyros
  | "kebab_shoarma_seasoning" // seasoning_kebab_shoarma
  | "goulash_seasoning" // seasoning_goulash
  | "fish_seasoning" // seasoning_fish
  | "marinade_prymat" // seasoning_marinade_prymat

  //// 5. KOSTKI ROSOŁOWE I FIXY - KNORR ////
  | "knorr_bouillon_cube" // bouillon_knorr
  | "knorr_goulash_fix" // fix_knorr_goulash
  | "knorr_chinese_fix" // fix_knorr_chinese
  | "knorr_bolognese_fix" // fix_knorr_bolognese
  | "knorr_bolognese_chili_fix" // fix_knorr_bolognese_chili
  | "knorr_crispy_chicken_fix" // fix_knorr_crispy_chicken
  | "knorr_carbonara_fix" // fix_knorr_carbonara
  | "knorr_napoli_fix" // fix_knorr_napoli
  | "knorr_mushroom_sauce_fix" // fix_knorr_mushroom_sauce
  | "knorr_jalapeno_chicken_fix" // fix_knorr_jalapeno_chicken
  | "knorr_meatballs_fix" // fix_knorr_meatballs
  | "knorr_mac_and_cheese_fix" // fix_knorr_mac_and_cheese
  | "knorr_chinese_fired_rice_fix" // fix_knorr_chinese_fried_rice
  | "knorr_sweet_sour_chicken_fix" // fix_knorr_sweet_sour_chicken
  | "knorr_pork_ala_stroganoff_fix" // fix_knorr_pork_a_la_stroganoff
  | "knorr_four_cheese_spaghetti_fix" // fix_knorr_four_cheese_spaghetti
  | "knorr_chicken_pasta_fix" // fix_knorr_chicken_pasta
  | "knorr_chili_con_carne_fix" // fix_knorr_chili_con_carne
  | "knorr_chicken_with_tomatoes_fix" // fix_knorr_chicken_tomatoes
  | "knorr_alfredo_chicken_pasta_fix" // fix_knorr_alfredo_chicken
  | "knorr_ratatouille_fix" // fix_knorr_ratatouille
  | "knorr_creamy_salmon_fix" // fix_knorr_creamy_salmon
  | "knorr_tagliatelle_chicken_fix" // fix_knorr_tagliatelle_chicken
  | "knorr_french_salad_fix" // fix_knorr_salad_french
  | "knorr_italian_salad_fix" // fix_knorr_salad_italian
  | "knorr_greek_salad_fix" // fix_knorr_salad_greek
  | "knorr_dill_herb_salad_fix" // fix_knorr_salad_dill_herb

  //// 6. FIXY - WINIARY ////
  | "winiary_tomato_sauce_fix" // fix_winiary_tomato_sauce
  | "winiary_dark_roast_sauce_fix" // fix_winiary_dark_roast_sauce
  | "winiary_hunters_sauce_fix" // fix_winiary_hunters_sauce
  | "winiary_chicken_fix" // fix_winiary_chicken
  | "winiary_chicken_creamy_herbs_fix" // fix_winiary_chicken_creamy_herbs
  | "winiary_pork_neck_fix" // fix_winiary_pork_neck
  | "winiary_juicy_ribs_fix" // fix_winiary_juicy_ribs
  | "winiary_peasant_stew_fix" // fix_winiary_peasant_stew
  | "winiary_hearty_pot_fix" // fix_winiary_hearty_pot

  //// 7. FIXY - KAMIS I KANIA ////
  | "kamis_penne_fix" // fix_kamis_penne
  | "kamis_chipotle_fix" // fix_kamis_chipotle
  | "kamis_chinese_fried_rice_fix" // fix_kamis_chinese_fried_rice
  | "kania_curry_fix" // fix_kania_curry
  | "kania_sechuan_fix" // fix_kania_sechuan
  | "kania_pad_thai_fix"; // fix_kania_pad_thai

export const iSPC: Record<IngId, IngredientItem> = {
  //// 1. SOLE I PIEPRZE ////
  salt: {
    name: "Sól",
    type: "spc",
    color: "#FAFAFA",
    unitWeights: {
      lzi: 5,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 2,
    verified: true,
  },

  sea_salt: {
    name: "Sól morska",
    type: "spc",
    color: "#F5F5F5",
    unitWeights: {
      lzi: 5,
    },
    kcalPer100g: 0,
    nutrientsPer100g: [0, 0, 0],
    price: 4,
    verified: true,
  },

  black_pepper: {
    name: "Pieprz",
    type: "spc",
    color: "#444444",
    unitWeights: {
      lzi: 2,
      ziar: 0.2,
    },
    kcalPer100g: 251,
    nutrientsPer100g: [3.3, 64, 10],
    price: 50,
  },

  ground_pepper: {
    name: "Pieprz mielony",
    type: "spc",
    color: "#333333",
    unitWeights: {
      lz: 7,
      lzi: 3,
    },
    kcalPer100g: 251,
    nutrientsPer100g: [3.3, 64.8, 10.4],
    price: 50,
  },

  pepper_grains: {
    name: "Pieprz ziarnisty",
    type: "spc",
    color: "#333333",
    unitWeights: {
      lz: 6,
      lzi: 2,
    },
    kcalPer100g: 251,
    nutrientsPer100g: [3.3, 64.8, 10.4],
    price: 62.4,
  },

  colorful_pepper: {
    name: "Pieprz kolorowy",
    type: "spc",
    color: "#5C4033",
    unitWeights: {
      ziar: 0.2,
    },
    kcalPer100g: 251,
    nutrientsPer100g: [3.3, 64.8, 10.4],
    price: 142.5,
  },

  orange_pepper: {
    name: "Pieprz pomarańczowy",
    type: "spc",
    color: "#D87093",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 251,
    nutrientsPer100g: [3.3, 64.8, 10.4],
    price: 120,
  },

  herbal_pepper: {
    name: "Pieprz ziołowy",
    type: "spc",
    color: "#795548",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [3.3, 45, 10],
    price: 165,
  },

  cayenne_pepper: {
    name: "Pieprz cayenne",
    type: "spc",
    color: "#D32F2F",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 318,
    nutrientsPer100g: [17, 57, 12],
    price: 165,
  },

  //// 2. PAPRYKI I CHILLI ////
  sweet_paprika: {
    name: "Papryka słodka",
    type: "spc",
    color: "#E53935",
    unitWeights: {
      lzi: 2,
      lz: 6,
    },
    kcalPer100g: 282,
    nutrientsPer100g: [13, 54, 14],
    price: 43,
  },

  hot_paprika: {
    name: "Papryka ostra",
    type: "spc",
    color: "#C62828",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 282,
    nutrientsPer100g: [13, 54, 14],
    price: 104,
  },

  smoked_paprika: {
    name: "Papryka wędzona",
    type: "spc",
    color: "#8D3B2E",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 282,
    nutrientsPer100g: [13, 54, 14],
    price: 64.5,
  },

  chilli: {
    name: "Chilli",
    type: "spc",
    color: "#B71C1C",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 40,
    nutrientsPer100g: [0.4, 9, 2],
    price: 165,
  },

  chili_flakes: {
    name: "Chili w płatkach",
    type: "spc",
    color: "#D32F2F",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 318,
    nutrientsPer100g: [12.0, 56.0, 17.0],
    price: 285,
  },

  //// 3. PRZYPRAWY JEDNOSKŁADNIKOWE I KORZENNE ////
  granulated_garlic: {
    name: "Czosnek granulowany",
    type: "spc",
    color: "#F5E6C8",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 331,
    nutrientsPer100g: [0.7, 73, 17],
    price: 43,
  },

  granulated_onion: {
    name: "Cebula granulowana",
    type: "spc",
    color: "#E8D5B5",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 341,
    nutrientsPer100g: [1, 79, 10],
    price: 124,
  },

  tomato_sun_dried: {
    name: "Pomidory suszone",
    type: "spc",
    color: "#C62828",
    unitWeights: {
      lz: 5,
    },
    kcalPer100g: 258,
    nutrientsPer100g: [14.1, 55.8, 3.0],
    price: 165,
  },

  turmeric: {
    name: "Kurkuma",
    type: "spc",
    color: "#D99A00",
    unitWeights: {
      lz: 7,
      lzi: 3,
    },
    kcalPer100g: 312,
    nutrientsPer100g: [3.3, 67.1, 9.7],
    price: 155,
  },

  cumin: {
    name: "Kumin rzymski",
    type: "spc",
    color: "#C19A6B",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 375,
    nutrientsPer100g: [22, 44, 18],
    price: 165,
  },

  black_seed: {
    name: "Czarnuszka",
    type: "spc",
    color: "#212121",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 345,
    nutrientsPer100g: [16.0, 35.0, 22.0],
    price: 114,
  },

  fenugreek: {
    name: "Kozieradka",
    type: "spc",
    color: "#C2A649",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 323,
    nutrientsPer100g: [23.0, 58.0, 6.4],
    price: 152,
  },

  white_mustard_seeds: {
    name: "Gorczyca biała cała",
    type: "spc",
    color: "#E9D8A6",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 508,
    nutrientsPer100g: [26.0, 28.0, 36.0],
    price: 82.7,
  },

  sumac: {
    name: "Sumak",
    type: "spc",
    color: "#6A040F",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 300,
    nutrientsPer100g: [5.0, 60.0, 10.0],
    price: 228,
  },

  juniper_berries: {
    name: "Ziarna jałowca",
    type: "spc",
    color: "#37474F",
    unitWeights: {
      ziar: 0.2,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [15, 34, 6],
    price: 134,
  },

  allspice: {
    name: "Ziele angielskie",
    type: "spc",
    color: "#6D4C41",
    unitWeights: {
      ziar: 0.2,
    },
    kcalPer100g: 263,
    nutrientsPer100g: [8.7, 72, 6],
    price: 107.5,
  },

  nutmeg: {
    name: "Gałka muszkatołowa",
    type: "spc",
    color: "#A1887F",
    unitWeights: {
      ziar: 0.2,
    },
    kcalPer100g: 525,
    nutrientsPer100g: [36, 49, 6],
    price: 276.7,
  },

  cinnamon: {
    name: "Cynamon",
    type: "spc",
    color: "#8D6E63",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 247,
    nutrientsPer100g: [1.2, 81, 4],
    price: 207,
  },

  clove: {
    name: "Goździk",
    type: "spc",
    color: "#795548",
    unitWeights: {
      ziar: 0.1,
    },
    kcalPer100g: 274,
    nutrientsPer100g: [13, 31, 6],
    price: 190,
  },

  ground_cloves: {
    name: "Goździk mielony",
    type: "spc",
    color: "#6F4E37",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 274,
    nutrientsPer100g: [13.0, 31.0, 6.0],
    price: 152,
  },

  cardamom: {
    name: "Kardamon",
    type: "spc",
    color: "#A3B18A",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 311,
    nutrientsPer100g: [10.8, 68.5, 6.7],
    price: 378,
  },

  ground_ginger: {
    name: "Imbir mielony",
    type: "spc",
    color: "#D4A373",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 335,
    nutrientsPer100g: [8.9, 71.6, 4.2],
    price: 152,
  },

  star_anise: {
    name: "Anyż gwiazdki",
    type: "spc",
    color: "#5D4037",
    unitWeights: {
      ziar: 0.3,
      opak: 0.9,
    },
    kcalPer100g: 337,
    nutrientsPer100g: [17.6, 50, 11.2],
    price: 1735,
  },

  anise_seeds: {
    name: "Anyż nasiona",
    type: "spc",
    color: "#7F5539",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 337,
    nutrientsPer100g: [17.6, 50.0, 11.2],
    price: 94,
  },

  saffron_threads: {
    name: "Szafran nitki",
    type: "spc",
    color: "#FF8F00",
    unitWeights: {
      lzi: 0.5,
    },
    kcalPer100g: 310,
    nutrientsPer100g: [11.4, 65.4, 5.9],
    price: 7190,
  },

  //// 4. MIESZANKI PRZYPRAWOWE I PASTY ////
  curry: {
    name: "Curry",
    type: "spc",
    color: "#FBC02D",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 325,
    nutrientsPer100g: [14, 58, 12],
    price: 64.5,
  },

  red_curry: {
    name: "Red curry",
    type: "spc",
    color: "#C63F17",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 320,
    nutrientsPer100g: [12.0, 50.0, 12.0],
    price: 99,
  },

  garam_masala: {
    name: "Garam masala",
    type: "spc",
    color: "#8D6E63",
    unitWeights: {
      lzi: 5,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [13, 45, 12],
    price: 124,
  },

  chinese_five_spice: {
    name: "Przyprawa chińska",
    type: "spc",
    color: "#B05D38",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 290,
    nutrientsPer100g: [8.0, 55.0, 9.0],
    price: 124,
  },

  zaatar: {
    name: "Zatar",
    type: "spc",
    color: "#8D6E63",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 330,
    nutrientsPer100g: [12.0, 42.0, 18.0],
    price: 207,
  },

  savory_chubritza: {
    name: "Czubryca",
    type: "spc",
    color: "#B08968",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 270,
    nutrientsPer100g: [8.0, 50.0, 8.0],
    price: 91.2,
  },

  harissa: {
    name: "Harissa",
    type: "spc",
    color: "#B71C1C",
    unitWeights: {
      lzi: 2,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [10.0, 40.0, 12.0],
    price: 114,
  },

  gingerbread_seasoning: {
    name: "Przyprawa do piernika",
    type: "spc",
    color: "#8D6E63",
    unitWeights: {
      lzi: 2,
      opak: 20,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [3, 70, 6],
    price: 54.8,
  },

  vegetable_seasoning: {
    name: "Jarzynka",
    type: "spc",
    color: "#FCC419",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 200,
    nutrientsPer100g: [1, 40, 5],
    price: 10,
  },

  potato_seasoning: {
    name: "Przyprawa do ziemniaków",
    type: "spc",
    color: "#F76707",
    unitWeights: {
      lz: 10,
      lzi: 5,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [5, 45, 8],
    price: 99,
  },

  meat_seasoning: {
    name: "Przyprawa do mięs",
    type: "spc",
    color: "#C94B3F",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [5, 30, 10],
    price: 29,
  },

  minced_meat_seasoning: {
    name: "Przyprawa do mielonego",
    type: "spc",
    color: "#C94B3F",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [5.0, 30.0, 10.0],
    price: 124,
  },

  golden_chicken_seasoning: {
    name: "Przyprawa złocisty kurczak",
    type: "spc",
    color: "#F4A261",
    unitWeights: {
      lzi: 3,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [10.0, 45.0, 8.0],
    price: 99.2,
  },

  gyros_spice: {
    name: "Przyprawa gyros",
    type: "spc",
    color: "#C96F3B",
    unitWeights: {
      lz: 10,
      lzi: 3,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [8, 45, 8],
    price: 124,
  },

  kebab_shoarma_seasoning: {
    name: "Przyprawa kebab shoarma",
    type: "spc",
    color: "#B77B45",
    unitWeights: {
      opak: 20,
    },
    kcalPer100g: 215,
    nutrientsPer100g: [8.4, 16, 8.5],
    verified: true,
  },

  goulash_seasoning: {
    name: "Przyprawa do gulaszu",
    type: "spc",
    color: "#A65F3F",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [3, 45, 8],
    price: 99.2,
  },

  fish_seasoning: {
    name: "Przyprawa do ryb",
    type: "spc",
    color: "#D6C7A3",
    unitWeights: {
      opak: 20,
    },
    kcalPer100g: 210,
    nutrientsPer100g: [5.1, 26, 9.6],
    price: 124,
    verified: true,
  },

  marinade_prymat: {
    name: "Marynata Prymat",
    type: "spc",
    color: "#D96B3B",
    unitWeights: {
      opak: 20,
      lzi: 3,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [5, 55, 8],
    price: 124,
  },

  //// 5. KOSTKI ROSOŁOWE I FIXY - KNORR ////
  knorr_bouillon_cube: {
    name: "Kostka rosołowa Knorr",
    type: "spc",
    color: "#FFEB3B",
    unitWeights: {
      opak: 120,
      szt: 10,
      kst: 10,
    },
    kcalPer100g: 30,
    nutrientsPer100g: [2.5, 2.5, 2.5],
    price: 41,
    verified: true,
  },

  knorr_goulash_fix: {
    name: "Fix Gulasz Węgierski",
    type: "spc",
    subType: "sah",
    color: "#D84315",
    unitWeights: {
      opak: 46,
    },
    kcalPer100g: 318,
    nutrientsPer100g: [3.9, 60, 6.9],
    price: 108.7,
    verified: true,
  },

  knorr_chinese_fix: {
    name: "Fix Dania po Chińsku",
    type: "spc",
    subType: "sah",
    color: "#FF7043",
    unitWeights: {
      opak: 37,
    },
    kcalPer100g: 306,
    nutrientsPer100g: [2.7, 56, 9.7],
    price: 135.14,
    verified: true,
  },

  knorr_bolognese_fix: {
    name: "Fix Bolognese",
    type: "spc",
    subType: "sah",
    color: "#C62828",
    unitWeights: {
      opak: 41,
    },
    kcalPer100g: 306,
    nutrientsPer100g: [2.7, 57, 9.9],
    price: 122,
    verified: true,
  },

  knorr_bolognese_chili_fix: {
    name: "Fix Bolognese Chili",
    type: "spc",
    subType: "sah",
    color: "#8D6E63",
    unitWeights: {
      opak: 46,
    },
    kcalPer100g: 333,
    nutrientsPer100g: [4.2, 62, 8.6],
    price: 98,
    verified: true,
  },

  knorr_crispy_chicken_fix: {
    name: "Fix Chrupiący Kurczak",
    type: "spc",
    subType: "sah",
    color: "#FBC02D",
    unitWeights: {
      opak: 70,
    },
    kcalPer100g: 342,
    nutrientsPer100g: [1.6, 68, 12],
    price: 64,
    verified: true,
  },

  knorr_carbonara_fix: {
    name: "Fix Spaghetti Carbonara",
    type: "spc",
    subType: "sah",
    color: "#FFFD8D",
    unitWeights: {
      opak: 38,
    },
    kcalPer100g: 498,
    nutrientsPer100g: [32, 35, 17],
    price: 131.58,
    verified: true,
  },

  knorr_napoli_fix: {
    name: "Fix Napoli",
    type: "spc",
    subType: "sah",
    color: "#E53935",
    unitWeights: {
      opak: 45,
    },
    kcalPer100g: 315,
    nutrientsPer100g: [1.6, 65, 7.5],
    price: 111.1,
    verified: true,
  },

  knorr_mushroom_sauce_fix: {
    name: "Fix Sos Pieczarkowy",
    type: "spc",
    subType: "sah",
    color: "#8D6E63",
    unitWeights: {
      opak: 37,
    },
    kcalPer100g: 320,
    nutrientsPer100g: [6.5, 5.5, 63],
  },

  knorr_jalapeno_chicken_fix: {
    name: "Fix Kurczaka Jalapeno",
    type: "spc",
    subType: "sah",
    color: "#C65A2E",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [5, 40, 10],
  },

  knorr_meatballs_fix: {
    name: "Fix Soczyste Kotlety Mielone",
    type: "spc",
    subType: "sah",
    color: "#C68642",
    unitWeights: {
      opak: 70,
    },
    kcalPer100g: 316,
    nutrientsPer100g: [4.6, 50, 20],
    verified: true,
  },

  knorr_mac_and_cheese_fix: {
    name: "Fix Mac'n Cheese",
    type: "spc",
    subType: "sah",
    color: "#F2B94B",
    unitWeights: {
      opak: 43,
    },
    kcalPer100g: 435,
    nutrientsPer100g: [20, 48, 14],
    price: 116.3,
    verified: true,
  },

  knorr_chinese_fired_rice_fix: {
    name: "Fix Smażony Ryż po Chińsku",
    type: "spc",
    subType: "sah",
    color: "#D7CCC8",
    unitWeights: {
      opak: 27,
    },
    kcalPer100g: 385,
    nutrientsPer100g: [6.1, 45, 11],
    price: 167,
    verified: true,
  },

  knorr_sweet_sour_chicken_fix: {
    name: "Fix Kurczak Słodko-Kwaśny",
    type: "spc",
    subType: "sah",
    color: "#EF9A9A",
    unitWeights: {
      opak: 64,
    },
    kcalPer100g: 371,
    nutrientsPer100g: [4, 76, 3.1],
    price: 70,
    verified: true,
  },

  knorr_pork_ala_stroganoff_fix: {
    name: "Fix Schab à'la Stroganoff",
    type: "spc",
    subType: "sah",
    color: "#A1887F",
    unitWeights: {
      opak: 56,
    },
    kcalPer100g: 379,
    nutrientsPer100g: [10, 55, 11],
    price: 80,
    verified: true,
  },

  knorr_four_cheese_spaghetti_fix: {
    name: "Fix Spaghetti 4 Sery",
    type: "spc",
    subType: "sah",
    color: "#FFF3E0",
    unitWeights: {
      opak: 39,
    },
    kcalPer100g: 450,
    nutrientsPer100g: [23, 45, 14],
    price: 115,
    verified: true,
  },

  knorr_chicken_pasta_fix: {
    name: "Fix Chicken Pasta",
    type: "spc",
    subType: "sah",
    color: "#FFE0B2",
    unitWeights: {
      opak: 48,
    },
    kcalPer100g: 307,
    nutrientsPer100g: [3.9, 55, 11],
    price: 94,
    verified: true,
  },

  knorr_chili_con_carne_fix: {
    name: "Fix Chili con Carne",
    type: "spc",
    subType: "sah",
    color: "#B23A2A",
    unitWeights: {
      opak: 37,
    },
    kcalPer100g: 295,
    nutrientsPer100g: [4.7, 50, 9.2],
    price: 135,
    verified: true,
  },

  knorr_chicken_with_tomatoes_fix: {
    name: "Fix Kurczak z Pomidorami",
    type: "spc",
    subType: "sah",
    color: "#E57373",
    unitWeights: {
      opak: 48,
    },
    kcalPer100g: 307,
    nutrientsPer100g: [3.9, 55, 11],
    price: 104,
    verified: true,
  },

  knorr_alfredo_chicken_pasta_fix: {
    name: "Fix Chicken Alfredo",
    type: "spc",
    subType: "sah",
    color: "#F5E6C8",
    unitWeights: {
      opak: 42,
    },
    kcalPer100g: 428,
    nutrientsPer100g: [18, 49, 14],
    price: 119,
    verified: true,
  },

  knorr_ratatouille_fix: {
    name: "Fix Ratatouille",
    type: "spc",
    subType: "sah",
    color: "#D97745",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 308,
    nutrientsPer100g: [2.8, 57, 10],
    price: 125,
    verified: true,
  },

  knorr_creamy_salmon_fix: {
    name: "Fix Kremowy Łosoś",
    type: "spc",
    subType: "sah",
    color: "#D97745",
    unitWeights: {
      opak: 35,
    },
    kcalPer100g: 476,
    nutrientsPer100g: [27, 47, 9.6],
    verified: true,
  },

  knorr_tagliatelle_chicken_fix: {
    name: "Fix Tagliatelle z Kurczakiem",
    type: "spc",
    subType: "sah",
    color: "#D97745",
    unitWeights: {
      opak: 36,
    },
    kcalPer100g: 513,
    nutrientsPer100g: [34, 44, 7.2],
    verified: true,
  },

  knorr_french_salad_fix: {
    name: "Sos sałatkowy Knorr francuski",
    type: "spc",
    subType: "sah",
    color: "#D8C78B",
    unitWeights: {
      opak: 8,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [10, 42, 5],
    price: 187.5,
  },

  knorr_italian_salad_fix: {
    name: "Sos sałatkowy Knorr włoski",
    type: "spc",
    subType: "sah",
    color: "#A7B77B",
    unitWeights: {
      opak: 8,
    },
    kcalPer100g: 250,
    nutrientsPer100g: [7, 42, 6],
    price: 187.5,
  },

  knorr_greek_salad_fix: {
    name: "Sos sałatkowy Knorr grecki",
    type: "spc",
    subType: "sah",
    color: "#D5C28A",
    unitWeights: {
      opak: 9,
    },
    kcalPer100g: 260,
    nutrientsPer100g: [8, 43, 5],
    price: 166.7,
  },

  knorr_dill_herb_salad_fix: {
    name: "Sos sałatkowy Knorr koperkowo-ziołowy",
    type: "spc",
    subType: "sah",
    color: "#9EBC7B",
    unitWeights: {
      opak: 9,
    },
    kcalPer100g: 240,
    nutrientsPer100g: [6, 40, 6],
    price: 166.7,
  },

  //// 6. FIXY - WINIARY ////
  winiary_tomato_sauce_fix: {
    name: "Fix Sos Pomidorowy",
    type: "spc",
    subType: "sah",
    color: "#D94C3A",
    unitWeights: {
      opak: 33,
    },
    kcalPer100g: 320,
    nutrientsPer100g: [4, 68, 8],
    price: 77,
  },

  winiary_dark_roast_sauce_fix: {
    name: "Fix Sos Pieczeniowy Ciemny",
    type: "spc",
    subType: "sah",
    color: "#5D4037",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 36,
    nutrientsPer100g: [0.9, 6.3, 0.7],
    price: 85,
    verified: true,
  },

  winiary_hunters_sauce_fix: {
    name: "Fix Sos Myśliwski",
    type: "spc",
    subType: "sah",
    color: "#D97745",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 411,
    nutrientsPer100g: [12.2, 65.6, 3.3],
    verified: true,
  },

  winiary_chicken_fix: {
    name: "Fix Soczysty Kurczak",
    type: "spc",
    subType: "sah",
    color: "#BE5A33",
    unitWeights: {
      opak: 28,
    },
    kcalPer100g: 274,
    nutrientsPer100g: [6.5, 1.0, 10.8],
  },

  winiary_chicken_creamy_herbs_fix: {
    name: "Fix Winiary kurczak śmietankowo-ziołowy",
    type: "spc",
    subType: "sah",
    color: "#E2D3B3",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 370,
    nutrientsPer100g: [7.5, 62.0, 9.0],
    price: 116.7,
  },

  winiary_pork_neck_fix: {
    name: "Fix Karkówka",
    type: "spc",
    subType: "sah",
    color: "#BE5A33",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 143,
    nutrientsPer100g: [7.6, 11.3, 6.5],
    price: 166,
  },

  winiary_juicy_ribs_fix: {
    name: "Soczyste Żeberka",
    type: "spc",
    subType: "sah",
    color: "#8D3A2E",
    unitWeights: {
      opak: 28,
    },
    kcalPer100g: 238,
    nutrientsPer100g: [17.6, 1.8, 17.8],
    price: 125,
    verified: true,
  },

  winiary_peasant_stew_fix: {
    name: "Fix Chłopski Garnek",
    type: "spc",
    subType: "sah",
    color: "#6D4C41",
    unitWeights: {
      opak: 40,
    },
    kcalPer100g: 91,
    nutrientsPer100g: [4.2, 7.6, 5],
    price: 112.5,
    verified: true,
  },

  winiary_hearty_pot_fix: {
    name: "Fix Sycący Garnek",
    type: "spc",
    subType: "sah",
    color: "#D97745",
    unitWeights: {
      opak: 39,
    },
    kcalPer100g: 97,
    nutrientsPer100g: [4, 55, 10],
  },

  //// 7. FIXY - KAMIS I KANIA ////
  kamis_penne_fix: {
    name: "Fix Makaron Penne z Pomidorami",
    type: "spc",
    subType: "sah",
    color: "#FFCC80",
    unitWeights: {
      opak: 35,
    },
    kcalPer100g: 331,
    nutrientsPer100g: [5.2, 60, 7.6],
    price: 85.5,
    verified: true,
  },

  kamis_chipotle_fix: {
    name: "Fix dip chipotle",
    type: "spc",
    subType: "sah",
    color: "#D84315",
    unitWeights: {
      opak: 30,
      lz: 10,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [5, 60, 10],
    price: 115,
  },

  kamis_chinese_fried_rice_fix: {
    name: "Fix Smażony Ryż po Chińsku",
    type: "spc",
    subType: "sah",
    color: "#D99B4A",
    unitWeights: {
      opak: 30,
    },
    kcalPer100g: 244,
    nutrientsPer100g: [1.6, 45, 7.3],
    price: 133,
    verified: true,
  },

  kania_curry_fix: {
    name: "Fix Curry",
    type: "spc",
    subType: "sah",
    color: "#F4B942",
    unitWeights: {
      opak: 49,
    },
    kcalPer100g: 335,
    nutrientsPer100g: [6.7, 55.8, 7.9],
    price: 62,
    verified: true,
  },

  kania_sechuan_fix: {
    name: "Fix Seczuański",
    type: "spc",
    subType: "sah",
    color: "#C43A31",
    unitWeights: {
      opak: 43,
    },
    kcalPer100g: 296,
    nutrientsPer100g: [1.8, 57.4, 7.1],
    price: 70,
    verified: true,
  },

  kania_pad_thai_fix: {
    name: "Fix Pad Thai",
    type: "spc",
    subType: "sah",
    color: "#D89B4A",
    unitWeights: {
      opak: 41,
    },
    kcalPer100g: 297,
    nutrientsPer100g: [1, 61.6, 6.2],
    price: 73,
    verified: true,
  },
};
