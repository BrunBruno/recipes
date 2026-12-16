import type { IngredientItem } from "../types";

type IngId =
  //// 1. ZIEMNIAKI I BULWY ////
  | "potato"
  | "potato_young"
  | "potato_sweet"

  //// 2. CEBULOWE I CZOSNKOWE ////
  | "onion"
  | "onion_red"
  | "onion_shallot"
  | "onion_flakes_dried" // onion_dried_flakes
  | "garlic"
  | "dried_garlic" // garlic_dried
  | "leek"

  //// 3. POMIDORY ////
  | "tomato"
  | "tomato_raspberry"
  | "tomato_small"
  | "tomato_roma"
  | "tomato_cherry"
  | "tomato_strawberry"
  | "tomato_sun_dried"

  //// 4. PAPRYKI I CHILLI ////
  | "pepper_bell"
  | "pepper_sweet"
  | "pepper_bell_red"
  | "pepper_bell_yellow"
  | "pepper_bell_green"
  | "pepper_mix"
  | "pepper_chili"
  | "pepper_peperoni"

  //// 5. OGÓRKI, CUKINIE, BAKŁAŻANY I DYNIOWATE ////
  | "cucumber"
  | "cucumber_ground"
  | "zucchini"
  | "eggplant"
  | "pumpkin"
  | "bottle_gourd"

  //// 6. KORZENIOWE I WŁOSZCZYZNA ////
  | "carrot"
  | "carrot_baby"
  | "parsley_root"
  | "celery_root"
  | "celery_stalk"
  | "vegetable_soup_vegetables" // soup_vegetables
  | "beetroot"
  | "radish"
  | "radish_peeled"
  | "radish_daikon_oshinko" // radish_oshinko
  | "kohlrabi"
  | "turnip"
  | "ginger"

  //// 7. SAŁATY I LIŚCIASTE ////
  | "lettuce"
  | "lettuce_romaine"
  | "lettuce_iceberg"
  | "lettuce_butter"
  | "lettuce_batavia"
  | "arugula"
  | "spinach"
  | "corn_salad"
  | "nori"

  //// 8. KAPUSTNE ////
  | "cabbage"
  | "cabbage_young"
  | "cabbage_chinese"
  | "cabbage_red"
  | "cabbage_savoy"
  | "cabbage_pak_choy"
  | "brussels_sprouts"
  | "cauliflower"
  | "broccoli"

  //// 9. STRĄCZKOWE I INNE WARZYWA ////
  | "white_beans" // beans_white
  | "red_beans" // beans_red
  | "green_beans" // beans_green
  | "asparagus"
  | "corn"

  //// 10. GRZYBY ////
  | "mushrooms"
  | "mushrooms_mini"
  | "forest_mushrooms" // mushrooms_forest
  | "chanterelle" // mushrooms_chanterelle
  | "dried_mushrooms" // mushrooms_dried
  | "dried_mun_mushrooms"; // mushrooms_mun_dried

export const iVEG: Record<IngId, IngredientItem> = {
  //// 1. ZIEMNIAKI I BULWY ////
  potato: {
    name: "Ziemniaki",
    type: "veg",
    subType: "pot",
    color: "#B79268",
    unitWeights: {
      szt: 150,
      kg: 1000,
    },
    kcalPer100g: 77,
    nutrientsPer100g: [0.1, 17, 2],
    price: 3.6,
  },

  potato_young: {
    name: "Młode ziemniaki",
    type: "veg",
    subType: "pot",
    color: "#E8D8B0",
    unitWeights: {
      szt: 80,
    },
    kcalPer100g: 69,
    nutrientsPer100g: [0.1, 15.7, 1.8],
  },

  potato_sweet: {
    name: "Bataty",
    type: "veg",
    subType: "pot",
    color: "#E58A45",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 86,
    nutrientsPer100g: [0.1, 20, 1.6],
    price: 8,
  },

  //// 2. CEBULOWE I CZOSNKOWE ////
  onion: {
    name: "Cebula",
    group: "onion",
    type: "veg",
    isVeg: true,
    subType: "oni",
    color: "#EB9C5A",
    unitWeights: {
      szt: 120,
    },
    kcalPer100g: 40,
    nutrientsPer100g: [0.1, 9, 1.1],
    price: 5,
  },

  onion_red: {
    name: "Czerwona cebula",
    group: "onion",
    type: "veg",
    isVeg: true,
    subType: "oni",
    color: "#AD1457",
    unitWeights: {
      szt: 120,
    },
    kcalPer100g: 40,
    nutrientsPer100g: [0.1, 9, 1.1],
    price: 5,
  },

  onion_shallot: {
    name: "Szalotka",
    group: "onion",
    type: "veg",
    isVeg: true,
    subType: "oni",
    color: "#C9A0A0",
    unitWeights: {
      szt: 30,
    },
    kcalPer100g: 72,
    nutrientsPer100g: [0.1, 16.8, 2.5],
  },

  onion_flakes_dried: {
    name: "Suszone płatki cebuli",
    type: "veg",
    isVeg: true,
    subType: "oni",
    color: "#E2D2B5",
    unitWeights: {
      lzi: 2,
      lz: 6,
      opak: 100,
    },
    kcalPer100g: 341,
    nutrientsPer100g: [1.0, 75.0, 9.0],
  },

  garlic: {
    name: "Czosnek",
    type: "veg",
    isVeg: true,
    subType: "oni",
    color: "#F5F5F0",
    unitWeights: {
      zbk: 5,
    },
    kcalPer100g: 149,
    nutrientsPer100g: [0.5, 33, 6.4],
    price: 32,
  },

  dried_garlic: {
    name: "Suszony czosnek",
    type: "veg",
    isVeg: true,
    subType: "oni",
    color: "#F4F0EA",
    unitWeights: {
      lzi: 3,
      lz: 9,
      opak: 100,
    },
    kcalPer100g: 332,
    nutrientsPer100g: [0.7, 72.7, 16.5],
  },

  leek: {
    name: "Por",
    type: "veg",
    isVeg: true,
    subType: "lek",
    color: "#7CB342",
    unitWeights: {
      szt: 200,
    },
    kcalPer100g: 61,
    nutrientsPer100g: [0.3, 14.2, 1.5],
    price: 22.5,
  },

  //// 3. POMIDORY ////
  tomato: {
    name: "Pomidor",
    group: "tomato",
    type: "veg",
    isVeg: true,
    subType: "tom",
    color: "#E53935",
    unitWeights: {
      szt: 170,
      plas: 15,
    },
    kcalPer100g: 18,
    nutrientsPer100g: [0.2, 3.9, 0.9],
    price: 8,
  },

  tomato_raspberry: {
    name: "Pomidor malinowy",
    group: "tomato",
    type: "veg",
    isVeg: true,
    subType: "tom",
    color: "#E85C5C",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 18,
    nutrientsPer100g: [0.2, 3.9, 0.9],
    price: 17,
  },

  tomato_small: {
    name: "Pomidor drobny",
    type: "veg",
    isVeg: true,
    subType: "tom",
    color: "#E74C3C",
    unitWeights: {
      szt: 15,
      opak: 250,
    },
    kcalPer100g: 18,
    nutrientsPer100g: [0.2, 3.9, 0.9],
    price: 8,
  },

  tomato_roma: {
    name: "Pomidor rzymski",
    group: "tomato",
    type: "veg",
    isVeg: true,
    subType: "tom",
    color: "#D94B45",
    unitWeights: {
      szt: 100,
    },
    kcalPer100g: 18,
    nutrientsPer100g: [0.2, 3.5, 0.9],
  },

  tomato_cherry: {
    name: "Pomidorki koktajlowe",
    type: "veg",
    isVeg: true,
    subType: "crt",
    color: "#E53935",
    unitWeights: {
      szt: 15,
    },
    kcalPer100g: 18,
    nutrientsPer100g: [0.2, 3.9, 0.9],
    price: 40,
  },

  tomato_strawberry: {
    name: "Pomidorki truskawkowe",
    type: "veg",
    isVeg: true,
    subType: "crt",
    color: "#E53935",
    unitWeights: {
      szt: 15,
    },
    kcalPer100g: 18,
    nutrientsPer100g: [0.2, 3.9, 0.9],
    price: 24,
  },

  tomato_sun_dried: {
    name: "Suszone pomidory",
    type: "veg",
    group: "dry-tomatoes",
    isVeg: true,
    subType: "tom",
    color: "#B71C1C",
    unitWeights: {
      szt: 5,
      opak: 100,
    },
    kcalPer100g: 178,
    nutrientsPer100g: [1.2, 15, 5.8],
    price: 90,
    verified: true,
  },

  //// 4. PAPRYKI I CHILLI ////
  pepper_bell: {
    name: "Papryka",
    type: "veg",
    isVeg: true,
    subType: "pep",
    color: "#E32227",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 31,
    nutrientsPer100g: [0.3, 6, 1],
    price: 13,
  },

  pepper_sweet: {
    name: "Słodka Papryka",
    type: "veg",
    isVeg: true,
    subType: "pep",
    color: "#D7261E",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 27,
    nutrientsPer100g: [1.0, 6.3, 1.3],
    price: 20,
  },

  pepper_bell_red: {
    name: "Papryka czerwona",
    type: "veg",
    isVeg: true,
    subType: "pep",
    color: "#D32F2F",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 31,
    nutrientsPer100g: [0.3, 6, 1],
    price: 13,
  },

  pepper_bell_yellow: {
    name: "Papryka żółta",
    type: "veg",
    isVeg: true,
    subType: "pep",
    color: "#FBC02D",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 27,
    nutrientsPer100g: [0.2, 6.3, 1],
  },

  pepper_bell_green: {
    name: "Papryka zielona",
    type: "veg",
    isVeg: true,
    subType: "pep",
    color: "#43A047",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 20,
    nutrientsPer100g: [0.2, 4.6, 0.9],
    price: 20,
  },

  pepper_mix: {
    name: "Mix papryk",
    type: "veg",
    color: "#FF7043",
    unitWeights: {
      szt: 150,
      opak: 500,
    },
    kcalPer100g: 31,
    nutrientsPer100g: [0.3, 6, 1.3],
    price: 24,
  },

  pepper_chili: {
    name: "Papryczka chili",
    type: "veg",
    isVeg: true,
    subType: "chl",
    color: "#C62828",
    unitWeights: {
      szt: 22,
    },
    kcalPer100g: 40,
    nutrientsPer100g: [0.4, 9, 2],
    price: 59,
  },

  pepper_peperoni: {
    name: "Papryka peperoni",
    type: "veg",
    isVeg: true,
    subType: "chl",
    color: "#AA4400",
    unitWeights: {
      szt: 25,
    },
    kcalPer100g: 31,
    nutrientsPer100g: [0.3, 6, 1],
    price: 40,
  },

  //// 5. OGÓRKI, CUKINIE, BAKŁAŻANY I DYNIOWATE ////
  cucumber: {
    name: "Ogórek zielony",
    type: "veg",
    isVeg: true,
    subType: "cuc",
    color: "#66BB6A",
    unitWeights: {
      szt: 300,
      plas: 10,
    },
    kcalPer100g: 16,
    nutrientsPer100g: [0.1, 3.6, 0.7],
    price: 7,
  },

  cucumber_ground: {
    name: "Ogórek gruntowy",
    type: "veg",
    isVeg: true,
    subType: "cuc",
    color: "#7CB342",
    unitWeights: {
      szt: 100,
    },
    kcalPer100g: 14,
    nutrientsPer100g: [0.1, 2.4, 0.7],
    price: 9,
  },

  zucchini: {
    name: "Cukinia",
    type: "veg",
    isVeg: true,
    subType: "cuc",
    color: "#9ACD6A",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 17,
    nutrientsPer100g: [0, 3, 1],
    price: 5,
  },

  eggplant: {
    name: "Bakłażan",
    type: "veg",
    isVeg: true,
    subType: "egp",
    color: "#7B4B7A",
    unitWeights: {
      szt: 350,
    },
    kcalPer100g: 25,
    nutrientsPer100g: [0, 6, 1],
    price: 9,
  },

  pumpkin: {
    name: "Dynia",
    type: "veg",
    isVeg: true,
    subType: "pup",
    color: "#E58A3A",
    unitWeights: {
      szt: 1500,
    },
    kcalPer100g: 26,
    nutrientsPer100g: [0.1, 6.5, 1],
  },

  bottle_gourd: {
    name: "Tykwa",
    type: "veg",
    isVeg: true,
    subType: "pup",
    color: "#A8B879",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 14,
    nutrientsPer100g: [0.02, 3.4, 0.6],
  },

  //// 6. KORZENIOWE I WŁOSZCZYZNA ////
  carrot: {
    name: "Marchew",
    type: "veg",
    isVeg: true,
    subType: "car",
    color: "#FB8C00",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 41,
    nutrientsPer100g: [0.2, 10, 0.9],
    price: 5,
  },

  carrot_baby: {
    name: "Marchew mini",
    type: "veg",
    isVeg: true,
    subType: "car",
    color: "#FB8C00",
    kcalPer100g: 35,
    nutrientsPer100g: [0.2, 8.2, 0.8],
  },

  parsley_root: {
    name: "Pietruszka",
    type: "veg",
    isVeg: true,
    subType: "car",
    color: "#E6D8A8",
    unitWeights: {
      szt: 100,
    },
    kcalPer100g: 36,
    nutrientsPer100g: [0.6, 6.3, 3.3],
    price: 7,
  },

  celery_root: {
    name: "Seler",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#DCE3C8",
    unitWeights: {
      szt: 200,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0.3, 9.2, 1.5],
    price: 4.8,
  },

  celery_stalk: {
    name: "Seler naciowy",
    type: "veg",
    isVeg: true,
    subType: "lek",
    color: "#8FBF72",
    unitWeights: {
      szt: 40,
    },
    kcalPer100g: 14,
    nutrientsPer100g: [0.2, 3.0, 0.7],
  },

  vegetable_soup_vegetables: {
    name: "Włoszczyzna",
    type: "veg",
    isVeg: true,
    subType: "lek",
    color: "#8BC34A",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 35,
    nutrientsPer100g: [0.2, 7, 1.2],
    price: 12,
  },

  beetroot: {
    name: "Burak czerwony",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#8E244D",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [0.2, 10, 1.6],
    price: 3,
  },

  radish: {
    name: "Rzodkiewka",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#F06292",
    unitWeights: {
      szt: 20,
      opak: 150,
    },
    kcalPer100g: 16,
    nutrientsPer100g: [0.1, 3.4, 0.7],
    price: 16,
  },

  radish_peeled: {
    name: "Rzodkiew obrana",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#F48FB1",
    unitWeights: {
      szt: 15,
    },
    kcalPer100g: 16,
    nutrientsPer100g: [0.1, 3.4, 0.7],
    price: 16,
  },

  radish_daikon_oshinko: {
    name: "Rzodkiew Oshinko",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#E5D8B8",
    kcalPer100g: 30,
    nutrientsPer100g: [0.2, 6, 0.8],
  },

  kohlrabi: {
    name: "Kalarepa",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#9CCC65",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 27,
    nutrientsPer100g: [0.1, 6.2, 1.7],
    price: 10,
  },

  turnip: {
    name: "Rzepa",
    type: "veg",
    isVeg: true,
    subType: "bet",
    color: "#D9C4B0",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 28,
    nutrientsPer100g: [0.1, 6, 0.9],
  },

  ginger: {
    name: "Imbir",
    type: "veg",
    isVeg: true,
    subType: "gng",
    color: "#D7A86E",
    unitWeights: {
      szt: 50,
      plas: 5,
    },
    kcalPer100g: 80,
    nutrientsPer100g: [0.8, 17.8, 1.8],
    price: 18,
  },

  //// 7. SAŁATY I LIŚCIASTE ////
  lettuce: {
    name: "Sałata",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#AED581",
    unitWeights: {
      opak: 150,
      lst: 5,
    },
    kcalPer100g: 15,
    nutrientsPer100g: [0.2, 2.9, 1.4],
    price: 27.5,
  },

  lettuce_romaine: {
    name: "Sałata rzymska",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#7CB342",
    unitWeights: {
      lst: 5,
      opak: 300,
      szt: 300,
    },
    kcalPer100g: 17,
    nutrientsPer100g: [0.3, 3.3, 1.2],
  },

  lettuce_iceberg: {
    name: "Sałata lodowa",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#C5E1A5",
    unitWeights: {
      lst: 5,
      opak: 500,
    },
    kcalPer100g: 14,
    nutrientsPer100g: [0.1, 3, 1],
    price: 17,
  },

  lettuce_butter: {
    name: "Sałata masłowa",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#AED581",
    unitWeights: {
      lst: 10,
      opak: 300,
    },
    kcalPer100g: 14,
    nutrientsPer100g: [0.2, 2.9, 1.4],
    price: 27.5,
  },

  lettuce_batavia: {
    name: "Sałata batawska",
    type: "veg",
    color: "#70E000",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 15,
    nutrientsPer100g: [0.2, 2.9, 1.4],
    price: 24,
  },

  arugula: {
    name: "Rukola",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#4CAF50",
    kcalPer100g: 25,
    nutrientsPer100g: [0.7, 3.7, 2.6],
    price: 47.9,
  },

  spinach: {
    name: "Szpinak",
    type: "veg",
    isVeg: true,
    subType: "spi",
    color: "#4F7942",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 23,
    nutrientsPer100g: [0.4, 3.6, 2.9],
  },

  corn_salad: {
    name: "Roszponka",
    type: "veg",
    isVeg: true,
    subType: "spi",
    color: "#4A7C32",
    unitWeights: {
      opak: 100,
    },
    kcalPer100g: 21,
    nutrientsPer100g: [0.4, 1.8, 2.0],
    price: 31.9,
  },

  nori: {
    name: "Nori",
    type: "veg",
    subType: "sea",
    color: "#364A3B",
    unitWeights: {
      szt: 2.5,
      opak: 16,
    },
    kcalPer100g: 327,
    nutrientsPer100g: [7.6, 9.8, 41],
    price: 380,
    verified: true,
  },

  //// 8. KAPUSTNE ////
  cabbage: {
    name: "Kapusta",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#7CB342",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 25,
    nutrientsPer100g: [0.1, 5.8, 1.3],
    price: 3,
  },

  cabbage_young: {
    name: "Młoda kapusta",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#A8C98A",
    unitWeights: {
      szt: 700,
    },
    kcalPer100g: 27,
    nutrientsPer100g: [0.1, 6.0, 1.3],
  },

  cabbage_chinese: {
    name: "Kapusta pekińska",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#DCE775",
    unitWeights: {
      szt: 800,
    },
    kcalPer100g: 16,
    nutrientsPer100g: [0.2, 3.2, 1.2],
  },

  cabbage_red: {
    name: "Kapusta czerwona",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#6A1B9A",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 31,
    nutrientsPer100g: [0.2, 7.4, 1.4],
  },

  cabbage_savoy: {
    name: "Kapusta włoska",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#689F38",
    unitWeights: {
      szt: 800,
    },
    kcalPer100g: 27,
    nutrientsPer100g: [0.1, 6, 2],
  },

  cabbage_pak_choy: {
    name: "Pak Choy",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#72A85A",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 17,
    nutrientsPer100g: [0.2, 0.9, 2.3],
    price: 16,
    verified: true,
  },

  brussels_sprouts: {
    name: "Brukselka",
    type: "veg",
    isVeg: true,
    subType: "gee",
    color: "#558B2F",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [0.3, 9, 3.4],
    price: 13,
  },

  cauliflower: {
    name: "Kalafior",
    type: "veg",
    isVeg: true,
    color: "#F8F8F2",
    unitWeights: {
      szt: 800,
    },
    kcalPer100g: 25,
    nutrientsPer100g: [0.3, 5, 2],
  },

  broccoli: {
    name: "Brokuł",
    group: "broccoli",
    type: "veg",
    isVeg: true,
    color: "#2E7D32",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 34,
    nutrientsPer100g: [0.4, 7, 2.8],
    price: 12,
  },

  //// 9. STRĄCZKOWE I INNE WARZYWA ////
  white_beans: {
    name: "Fasola biała",
    type: "veg",
    isVeg: true,
    subType: "ben",
    color: "#F1E9DA",
    unitWeights: {
      szk: 200,
      opak: 400,
    },
    kcalPer100g: 333,
    nutrientsPer100g: [1.2, 60, 21],
  },

  red_beans: {
    name: "Czerwona fasola",
    type: "veg",
    isVeg: true,
    subType: "ben",
    color: "#672422",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 127,
    nutrientsPer100g: [0.5, 22.8, 8.7],
  },

  green_beans: {
    name: "Fasolka szparagowa",
    type: "veg",
    isVeg: true,
    subType: "ben",
    color: "#4CAF50",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 31,
    nutrientsPer100g: [0.2, 7, 1.8],
  },

  asparagus: {
    name: "Szparagi",
    type: "veg",
    isVeg: true,
    subType: "asp",
    color: "#75A85B",
    unitWeights: {
      szt: 20,
    },
    kcalPer100g: 20,
    nutrientsPer100g: [0.1, 3.9, 2.2],
  },

  corn: {
    name: "Kukurydza",
    type: "veg",
    isVeg: true,
    subType: "crn",
    color: "#FDD835",
    unitWeights: {
      opak: 285,
    },
    kcalPer100g: 86,
    nutrientsPer100g: [1.5, 19, 3.4],
  },

  //// 10. GRZYBY ////
  mushrooms: {
    name: "Pieczarki",
    type: "veg",
    isVeg: true,
    subType: "msh",
    color: "#CED4DA",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 22,
    nutrientsPer100g: [0.3, 3.3, 3.1],
    price: 16,
  },

  mushrooms_mini: {
    name: "Pieczarki mini",
    type: "veg",
    isVeg: true,
    subType: "msh",
    color: "#CED4DA",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [0.4, 3.9, 2.7],
    price: 22,
  },

  forest_mushrooms: {
    name: "Grzyby leśne",
    type: "veg",
    isVeg: true,
    subType: "msh",
    color: "#6D4C41",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 34,
    nutrientsPer100g: [0.5, 6, 3],
  },

  chanterelle: {
    name: "Kurki",
    type: "veg",
    isVeg: true,
    subType: "msh",
    color: "#FFB300",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 38,
    nutrientsPer100g: [0.5, 6, 1.5],
    price: 75,
  },

  dried_mushrooms: {
    name: "Grzyby suszone",
    type: "veg",
    isVeg: true,
    subType: "msh",
    color: "#8D6E63",
    unitWeights: {
      opak: 50,
    },
    kcalPer100g: 280,
    nutrientsPer100g: [9, 60, 3],
  },

  dried_mun_mushrooms: {
    name: "Suszone grzyby Mun",
    type: "veg",
    isVeg: true,
    subType: "msh",
    color: "#2C2A29",
    unitWeights: {
      opak: 50,
    },
    kcalPer100g: 386,
    nutrientsPer100g: [0.6, 70.2, 4.9],
    price: 128.8,
    verified: true,
  },
};
