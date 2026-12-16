import type { IngredientItem } from "../types";

type IngId =
  //// 1. JABŁKA, GRUSZKI I PIGWA ////
  | "apple"
  | "apple_green"
  | "apple_champion"
  | "apple_jonagold"
  | "grojec_apples" // apple_grojec
  | "pear"
  | "rocha_pear" // pear_rocha
  | "quince"
  | "japanese_quince" // quince_japanese

  //// 2. OWOCE PESTKOWE ////
  | "peach"
  | "nectarine"
  | "cookie_peach" // peach_cookie
  | "apricot"
  | "plum"
  | "mirabele_plums" // plums_mirabelle
  | "cherries_sour"
  | "cherries_sweet"

  //// 3. OWOCE JAGODOWE ////
  | "strawberry"
  | "wild_strawberry"
  | "raspberries"
  | "blackberry"
  | "blueberry"
  | "bilberries"
  | "cranberry"
  | "blackcurrant"
  | "redcurrant"
  | "gooseberry"

  //// 4. WINOGRONA ////
  | "grapes_red"
  | "grapes_white"
  | "pink_grapes" // grapes_pink
  | "dark_grapes" // grapes_dark

  //// 5. CYTRUSY ////
  | "lemon"
  | "lime"
  | "orange"
  | "mandarin"
  | "grapefruit"
  | "green_grapefruit" // grapefruit_green
  | "red_grapefruit" // grapefruit_red
  | "white_pomelo" // pomelo_white

  //// 6. MELONY I ARBUZY ////
  | "watermelon"
  | "melon"
  | "honeydew_melon" // melon_honeydew
  | "green_melon" // melon_green
  | "cantaloupe_melon" // melon_cantaloupe

  //// 7. OWOCE TROPIKALNE I EGZOTYCZNE ////
  | "banana"
  | "baby_banana" // banana_baby
  | "pineapple"
  | "mango"
  | "papaya"
  | "kiwi"
  | "passion_fruit"
  | "pomegranate"
  | "persimmon"
  | "fig"
  | "lychee"
  | "dragon_fruit"
  | "durian"
  | "monstera_fruit"

  //// 8. OWOCE OLEISTE (AWOKADO I OLIWKI) ////
  | "avocado"
  | "olives"
  | "black_olives" // olives_black
  | "kalamata_olives" // olives_kalamata

  //// 9. OWOCE SUSZONE ////
  | "raisins"
  | "dried_plum"; // plum_dried

export const iFRT: Record<IngId, IngredientItem> = {
  //// 1. JABŁKA, GRUSZKI I PIGWA ////
  apple: {
    name: "Jabłko",
    type: "frt",
    group: "apple",
    isVeg: true,
    color: "#D32F2F",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 14, 0.4],
    price: 5,
  },

  apple_green: {
    name: "Zielone jabłko",
    type: "frt",
    group: "apple",
    isVeg: true,
    subType: "app",
    color: "#A8C95B",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 13.8, 0.3],
  },

  apple_champion: {
    name: "Jabłko Szampion",
    type: "frt",
    group: "apple",
    isVeg: true,
    color: "#E63946",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 13.8, 0.3],
    price: 6,
  },

  apple_jonagold: {
    name: "Jabłko Jonagold",
    type: "frt",
    group: "apple",
    isVeg: true,
    color: "#D62828",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 13.8, 0.4],
    price: 5,
  },

  grojec_apples: {
    name: "Jabłka grójeckie",
    type: "frt",
    group: "apple",
    color: "#D94F45",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0, 14, 0],
    price: 6,
  },

  pear: {
    name: "Gruszka",
    type: "frt",
    group: "pear",
    isVeg: true,
    subType: "per",
    color: "#A3C853",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 57,
    nutrientsPer100g: [0.1, 15, 0.4],
    price: 8,
  },

  rocha_pear: {
    name: "Gruszka Rocha",
    type: "frt",
    group: "pear",
    isVeg: true,
    subType: "per",
    color: "#C2C57B",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 58,
    nutrientsPer100g: [0.1, 15.1, 0.4],
    price: 12,
  },

  quince: {
    name: "Pigwa",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#DCC66B",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 57,
    nutrientsPer100g: [0.1, 15.3, 0.4],
    price: 20,
  },

  japanese_quince: {
    name: "Pigwowiec japoński",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#E7C65A",
    unitWeights: {
      szt: 100,
    },
    kcalPer100g: 57,
    nutrientsPer100g: [0.1, 15.3, 0.4],
    price: 13,
  },

  //// 2. OWOCE PESTKOWE ////
  peach: {
    name: "Brzoskwinia",
    type: "frt",
    group: "peach",
    isVeg: true,
    subType: "pea",
    color: "#FFB07C",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 39,
    nutrientsPer100g: [0.3, 10, 0.9],
    price: 12,
  },

  nectarine: {
    name: "Nektarynka",
    type: "frt",
    group: "peach",
    isVeg: true,
    subType: "pea",
    color: "#FF8C42",
    unitWeights: {
      szt: 150,
    },
    kcalPer100g: 44,
    nutrientsPer100g: [0.3, 11, 1.1],
    price: 15,
  },

  cookie_peach: {
    name: "Brzoskwinia ciasteczkowa",
    type: "frt",
    group: "peach",
    isVeg: true,
    subType: "pea",
    color: "#F7B27A",
    unitWeights: {
      szt: 100,
    },
    kcalPer100g: 39,
    nutrientsPer100g: [0.3, 9.5, 0.9],
    price: 15,
  },

  apricot: {
    name: "Morela",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#F4A460",
    unitWeights: {
      szt: 35,
    },
    kcalPer100g: 48,
    nutrientsPer100g: [0.4, 11, 1.4],
  },

  plum: {
    name: "Śliwka",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#7B3F8C",
    unitWeights: {
      szt: 55,
    },
    kcalPer100g: 46,
    nutrientsPer100g: [0.3, 11, 0.7],
  },

  mirabele_plums: {
    name: "Mirabelki",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#F4D35E",
    unitWeights: {
      szt: 12,
    },
    kcalPer100g: 46,
    nutrientsPer100g: [0.3, 11.0, 0.7],
  },

  cherries_sour: {
    name: "Wiśnie",
    type: "frt",
    isVeg: true,
    subType: "che",
    color: "#C21833",
    kcalPer100g: 50,
    nutrientsPer100g: [0.3, 12, 1],
  },

  cherries_sweet: {
    name: "Czereśnie",
    type: "frt",
    isVeg: true,
    subType: "che",
    color: "#8B0000",
    kcalPer100g: 63,
    nutrientsPer100g: [0.2, 16, 1.1],
  },

  //// 3. OWOCE JAGODOWE ////
  strawberry: {
    name: "Truskawki",
    type: "frt",
    isVeg: true,
    subType: "str",
    color: "#E53935",
    kcalPer100g: 32,
    nutrientsPer100g: [0.3, 7.7, 0.7],
  },

  wild_strawberry: {
    name: "Poziomka",
    type: "frt",
    isVeg: true,
    subType: "str",
    color: "#C62828",
    kcalPer100g: 41,
    nutrientsPer100g: [0.4, 9, 0.8],
  },

  raspberries: {
    name: "Maliny",
    type: "frt",
    isVeg: true,
    subType: "rbr",
    color: "#D81B60",
    unitWeights: {
      szk: 125,
    },
    kcalPer100g: 52,
    nutrientsPer100g: [0.3, 12, 1.1],
    price: 80,
  },

  blackberry: {
    name: "Jeżyny",
    type: "frt",
    isVeg: true,
    subType: "rbr",
    color: "#4A235A",
    kcalPer100g: 43,
    nutrientsPer100g: [0.5, 10, 1.4],
    price: 80,
  },

  blueberry: {
    name: "Borówki",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#4B5CC4",
    unitWeights: {
      szk: 150,
    },
    kcalPer100g: 57,
    nutrientsPer100g: [0.3, 14, 0.7],
    price: 55,
  },

  bilberries: {
    name: "Jagody",
    type: "frt",
    color: "#3F3A5E",
    unitWeights: {
      lz: 15,
      opak: 125,
    },
    kcalPer100g: 57,
    nutrientsPer100g: [0.3, 14.5, 0.7],
  },

  cranberry: {
    name: "Żurawina",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#B22222",
    unitWeights: {
      szk: 100,
    },
    kcalPer100g: 46,
    nutrientsPer100g: [0.1, 12, 0.4],
    price: 48,
  },

  blackcurrant: {
    name: "Czarna porzeczka",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#2E003E",
    unitWeights: {
      szk: 100,
    },
    kcalPer100g: 63,
    nutrientsPer100g: [0.4, 15, 1.4],
  },

  redcurrant: {
    name: "Czerwona porzeczka",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#D7263D",
    unitWeights: {
      szk: 100,
    },
    kcalPer100g: 56,
    nutrientsPer100g: [0.2, 14, 1.4],
  },

  gooseberry: {
    name: "Agrest",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#A3C585",
    unitWeights: {
      szk: 100,
    },
    kcalPer100g: 44,
    nutrientsPer100g: [0.6, 10, 0.9],
  },

  //// 4. WINOGRONA ////
  grapes_red: {
    name: "Winogrona czerwone",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#8E44AD",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 69,
    nutrientsPer100g: [0.2, 18, 0.7],
  },

  grapes_white: {
    name: "Winogrona białe",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#D4E157",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 67,
    nutrientsPer100g: [0.2, 17, 0.6],
    price: 17,
  },

  pink_grapes: {
    name: "Winogrono różowe",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#C26D75",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 67,
    nutrientsPer100g: [0.2, 17.5, 0.6],
    price: 16,
  },

  dark_grapes: {
    name: "Winogrono ciemne",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#4B2E53",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 69,
    nutrientsPer100g: [0.2, 18.1, 0.7],
    price: 10,
  },

  //// 5. CYTRUSY ////
  lemon: {
    name: "Cytryna",
    type: "frt",
    isVeg: true,
    subType: "cit",
    color: "#FFD84D",
    unitWeights: {
      szt: 120,
      plas: 10,
    },
    kcalPer100g: 29,
    nutrientsPer100g: [0.3, 9, 1.1],
    price: 10,
  },

  lime: {
    name: "Limonka",
    type: "frt",
    isVeg: true,
    subType: "cit",
    color: "#7ED957",
    unitWeights: {
      szt: 60,
    },
    kcalPer100g: 30,
    nutrientsPer100g: [0.2, 11, 0.7],
    price: 28,
  },

  orange: {
    name: "Pomarańcza",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#FF9800",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 47,
    nutrientsPer100g: [0.1, 12, 0.9],
    price: 6,
  },

  mandarin: {
    name: "Mandarynka",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#FFB347",
    unitWeights: {
      szt: 80,
    },
    kcalPer100g: 53,
    nutrientsPer100g: [0.3, 13, 0.8],
    price: 9,
  },

  grapefruit: {
    name: "Grejpfrut",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#FF6F61",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0.1, 11, 0.8],
  },

  green_grapefruit: {
    name: "Grejpfrut zielony",
    type: "frt",
    isVeg: true,
    color: "#B8C878",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0.1, 10.7, 0.8],
    price: 11,
  },

  red_grapefruit: {
    name: "Grejpfrut czerwony",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#E98983",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 42,
    nutrientsPer100g: [0.1, 10.7, 0.8],
    price: 9,
  },

  white_pomelo: {
    name: "Pomelo białe",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#F2E8C9",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 38,
    nutrientsPer100g: [0, 9.6, 0.8],
    price: 10,
  },

  //// 6. MELONY I ARBUZY ////
  watermelon: {
    name: "Arbuz",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#FC6C6C",
    unitWeights: {
      szt: 3000,
    },
    kcalPer100g: 30,
    nutrientsPer100g: [0.2, 8, 0.6],
  },

  melon: {
    name: "Melon",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#E6D690",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 34,
    nutrientsPer100g: [0.2, 8, 0.8],
  },

  honeydew_melon: {
    name: "Melon miodowy",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#E5E6A0",
    unitWeights: {
      szt: 1500,
    },
    kcalPer100g: 36,
    nutrientsPer100g: [0.1, 9.1, 0.5],
    price: 10,
  },

  green_melon: {
    name: "Melon zielony",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#A8C878",
    unitWeights: {
      szt: 1200,
    },
    kcalPer100g: 34,
    nutrientsPer100g: [0.2, 8, 0.8],
    price: 11,
  },

  cantaloupe_melon: {
    name: "Melon kantalupa",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#F3A66B",
    unitWeights: {
      szt: 1000,
    },
    kcalPer100g: 34,
    nutrientsPer100g: [0.2, 8.2, 0.8],
    price: 16,
  },

  //// 7. OWOCE TROPIKALNE I EGZOTYCZNE ////
  banana: {
    name: "Banan",
    type: "frt",
    isVeg: true,
    subType: "ban",
    color: "#F7E26B",
    unitWeights: {
      szt: 120,
    },
    kcalPer100g: 89,
    nutrientsPer100g: [0.3, 23, 1.1],
    price: 7,
  },

  baby_banana: {
    name: "Mini banany",
    type: "frt",
    color: "#FFEE58",
    unitWeights: {
      szt: 40,
      opak: 300,
    },
    kcalPer100g: 90,
    nutrientsPer100g: [0.3, 23, 1.1],
  },

  pineapple: {
    name: "Ananas",
    type: "frt",
    group: "pineapple",
    isVeg: true,
    subType: "ana",
    color: "#F4C542",
    unitWeights: {
      plas: 80,
    },
    kcalPer100g: 50,
    nutrientsPer100g: [0.1, 13, 0.5],
  },

  mango: {
    name: "Mango",
    type: "frt",
    isVeg: true,
    subType: "man",
    color: "#FFB347",
    unitWeights: {
      szt: 300,
    },
    kcalPer100g: 60,
    nutrientsPer100g: [0.4, 15, 0.8],
  },

  papaya: {
    name: "Papaja",
    type: "frt",
    isVeg: true,
    subType: "man",
    color: "#FFA07A",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 43,
    nutrientsPer100g: [0.3, 11, 0.5],
  },

  kiwi: {
    name: "Kiwi",
    type: "frt",
    isVeg: true,
    subType: "kwi",
    color: "#6D9F3A",
    unitWeights: {
      szt: 75,
    },
    kcalPer100g: 61,
    nutrientsPer100g: [0.5, 15, 1.1],
    price: 33.3,
  },

  passion_fruit: {
    name: "Marakuja",
    type: "frt",
    isVeg: true,
    subType: "kwi",
    color: "#6A0DAD",
    unitWeights: {
      szt: 18,
    },
    kcalPer100g: 97,
    nutrientsPer100g: [0.7, 23, 2.2],
  },

  pomegranate: {
    name: "Granat",
    type: "frt",
    isVeg: true,
    subType: "gra",
    color: "#C72C48",
    unitWeights: {
      szt: 280,
    },
    kcalPer100g: 83,
    nutrientsPer100g: [1.2, 19, 1.7],
  },

  persimmon: {
    name: "Kaki",
    type: "frt",
    isVeg: true,
    subType: "gra",
    color: "#FF7518",
    unitWeights: {
      szt: 180,
    },
    kcalPer100g: 70,
    nutrientsPer100g: [0.2, 18.6, 0.6],
    price: 22.2,
  },

  fig: {
    name: "Figa",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#8B5E3C",
    unitWeights: {
      szt: 50,
    },
    kcalPer100g: 74,
    nutrientsPer100g: [0.3, 19, 0.8],
  },

  lychee: {
    name: "Liczi",
    type: "frt",
    isVeg: true,
    subType: "lyh",
    color: "#D96B6B",
    unitWeights: {
      szt: 15,
    },
    kcalPer100g: 66,
    nutrientsPer100g: [0.4, 17, 0.8],
  },

  dragon_fruit: {
    name: "Smoczy owoc",
    type: "frt",
    isVeg: true,
    subType: "ana",
    color: "#E94F8A",
    unitWeights: {
      szt: 350,
    },
    kcalPer100g: 57,
    nutrientsPer100g: [0.1, 13.0, 1.1],
  },

  durian: {
    name: "Durian",
    type: "frt",
    isVeg: true,
    subType: "dur",
    color: "#C6B85A",
    unitWeights: {
      szt: 1500,
    },
    kcalPer100g: 147,
    nutrientsPer100g: [5.3, 27, 1.5],
  },

  monstera_fruit: {
    name: "Owoc monstery",
    type: "frt",
    isVeg: true,
    subType: "mon",
    color: "#E8D89B",
    unitWeights: {
      szt: 500,
    },
    kcalPer100g: 75,
    nutrientsPer100g: [0.5, 18.0, 1.5],
  },

  //// 8. OWOCE OLEISTE (AWOKADO I OLIWKI) ////
  avocado: {
    name: "Awokado",
    type: "frt",
    isVeg: true,
    subType: "avc",
    color: "#7CB342",
    unitWeights: {
      szt: 250,
    },
    kcalPer100g: 160,
    nutrientsPer100g: [15, 9, 2],
    price: 7,
  },

  olives: {
    name: "Oliwki",
    type: "frt",
    isVeg: true,
    subType: "oli",
    color: "#556B2F",
    unitWeights: {
      szt: 5,
    },
    kcalPer100g: 115,
    nutrientsPer100g: [11, 6, 0.8],
  },

  black_olives: {
    name: "Czarne oliwki",
    type: "frt",
    isVeg: true,
    subType: "oli",
    color: "#39302D",
    unitWeights: {},
    kcalPer100g: 116,
    nutrientsPer100g: [11, 6, 1],
  },

  kalamata_olives: {
    name: "Oliwki Kalamata",
    type: "frt",
    isVeg: true,
    subType: "oli",
    color: "#4A332C",
    unitWeights: {
      szt: 4,
      opak: 300,
    },
    kcalPer100g: 223,
    nutrientsPer100g: [22.4, 1.6, 1.6],
    price: 37.4,
    verified: true,
  },

  //// 9. OWOCE SUSZONE ////
  raisins: {
    name: "Rodzynki",
    type: "frt",
    isVeg: true,
    subType: "alm",
    color: "#755562",
    unitWeights: {
      lz: 10,
    },
    kcalPer100g: 314,
    nutrientsPer100g: [0.7, 72, 3],
  },

  dried_plum: {
    name: "Śliwki suszone",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#5C2A3A",
    unitWeights: {
      lz: 15,
      szk: 150,
    },
    kcalPer100g: 240,
    nutrientsPer100g: [0.4, 64, 2.2],
  },
};
