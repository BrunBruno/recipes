import type { IngredientItem } from "../types";

type IngId =
  //// FRUITS ////
  | "apple"
  | "apple_green"
  | "apple_champion"
  | "apple_jonagold"
  | "grojec_apples"
  | "pear"
  | "rocha_pear"
  | "fig"
  | "white_pomelo"
  | "japanese_quince"
  | "quince"
  | "pineapple"
  | "kiwi"
  | "passion_fruit"
  | "peach"
  | "nectarine"
  | "cookie_peach"
  | "plum"
  | "dried_plum"
  | "mirabele_plums"
  | "apricot"
  | "mango"
  | "papaya"
  | "melon"
  | "watermelon"
  | "honeydew_melon"
  | "green_melon"
  | "cantaloupe_melon"
  | "pomegranate"
  | "persimmon"
  | "banana"
  | "baby_banana"
  | "lime"
  | "lemon"
  | "orange"
  | "mandarin"
  | "grapefruit"
  | "green_grapefruit"
  | "red_grapefruit"
  | "durian"
  | "lychee"
  | "grapes_red"
  | "grapes_white"
  | "dark_grapes"
  | "pink_grapes"
  | "cherries_sour"
  | "cherries_sweet"
  | "strawberry"
  | "wild_strawberry"
  | "raspberries"
  | "blackberry"
  | "blueberry"
  | "bilberries"
  | "redcurrant"
  | "blackcurrant"
  | "cranberry"
  | "gooseberry"
  | "olives"
  | "black_olives"
  | "kalamata_olives"
  | "avocado"
  | "monstera_fruit"
  | "dragon_fruit"
  | "raisins";

export const iFRT: Record<IngId, IngredientItem> = {
  //// FRUITS ////
  apple: {
    name: "Jabłko",
    type: "frt",
    group: "apple",
    isVeg: true,
    color: "#D32F2F",
    kcalPer100g: 52,
    unitWeights: {
      szt: 150,
    },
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
    kcalPer100g: 52,
    unitWeights: {
      szt: 180,
    },
    nutrientsPer100g: [0.2, 13.8, 0.3],
  },

  apple_champion: {
    name: "Jabłko Szampion",
    type: "frt",
    group: "apple",
    isVeg: true,
    color: "#E63946",
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 13.8, 0.3],
    unitWeights: {
      szt: 180,
    },
    price: 6,
  },

  apple_jonagold: {
    name: "Jabłko Jonagold",
    type: "frt",
    group: "apple",
    isVeg: true,
    color: "#D62828",
    kcalPer100g: 52,
    nutrientsPer100g: [0.2, 13.8, 0.4],
    unitWeights: {
      szt: 180,
    },
    price: 5,
  },

  grojec_apples: {
    name: "Jabłka grójeckie",
    type: "frt",
    group: "apple",
    color: "#D94F45",
    kcalPer100g: 52,
    unitWeights: { szt: 180 },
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
    kcalPer100g: 57,
    unitWeights: {
      szt: 180,
    },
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
    kcalPer100g: 58,
    unitWeights: {
      szt: 150,
    },
    nutrientsPer100g: [0.1, 15.1, 0.4],
    price: 12,
  },

  fig: {
    name: "Figa",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#8B5E3C",
    kcalPer100g: 74,
    unitWeights: {
      szt: 50,
    },
    nutrientsPer100g: [0.3, 19, 0.8],
  },

  japanese_quince: {
    name: "Pigwowiec japoński",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#E7C65A",
    kcalPer100g: 57,
    unitWeights: {
      szt: 100,
    },
    nutrientsPer100g: [0.1, 15.3, 0.4],
    price: 13,
  },

  white_pomelo: {
    name: "Pomelo białe",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#F2E8C9",
    kcalPer100g: 38,
    unitWeights: {
      szt: 1000,
    },
    nutrientsPer100g: [0, 9.6, 0.8],
    price: 10,
  },

  quince: {
    name: "Pigwa",
    type: "frt",
    isVeg: true,
    subType: "per",
    color: "#DCC66B",
    kcalPer100g: 57,
    unitWeights: {
      szt: 250,
    },
    nutrientsPer100g: [0.1, 15.3, 0.4],
    price: 20,
  },

  pineapple: {
    name: "Ananas",
    group: "pineapple",
    type: "frt",
    isVeg: true,
    subType: "ana",
    color: "#F4C542",
    kcalPer100g: 50,
    unitWeights: {
      plas: 80,
    },
    nutrientsPer100g: [0.1, 13, 0.5],
  },

  dragon_fruit: {
    name: "Smoczy owoc",
    type: "frt",
    isVeg: true,
    subType: "ana",
    color: "#E94F8A",
    kcalPer100g: 57,
    unitWeights: {
      szt: 350,
    },
    nutrientsPer100g: [0.1, 13.0, 1.1],
  },

  kiwi: {
    name: "Kiwi",
    type: "frt",
    isVeg: true,
    subType: "kwi",
    color: "#6D9F3A",
    kcalPer100g: 61,
    unitWeights: {
      szt: 75,
    },
    nutrientsPer100g: [0.5, 15, 1.1],
    price: 33.3,
  },

  passion_fruit: {
    name: "Marakuja",
    type: "frt",
    isVeg: true,
    subType: "kwi",
    color: "#6A0DAD",
    kcalPer100g: 97,
    unitWeights: {
      szt: 18,
    },
    nutrientsPer100g: [0.7, 23, 2.2],
  },

  peach: {
    name: "Brzoskwinia",
    type: "frt",
    group: "peach",
    isVeg: true,
    subType: "pea",
    color: "#FFB07C",
    kcalPer100g: 39,
    unitWeights: {
      szt: 150,
    },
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
    kcalPer100g: 44,
    unitWeights: {
      szt: 150,
    },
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
    kcalPer100g: 39,
    unitWeights: {
      szt: 100,
    },
    nutrientsPer100g: [0.3, 9.5, 0.9],
    price: 15,
  },

  plum: {
    name: "Śliwka",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#7B3F8C",
    kcalPer100g: 46,
    unitWeights: {
      szt: 55,
    },
    nutrientsPer100g: [0.3, 11, 0.7],
  },

  dried_plum: {
    name: "Śliwki suszone",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#5C2A3A",
    kcalPer100g: 240,
    unitWeights: {
      lz: 15,
      szk: 150,
    },
    nutrientsPer100g: [0.4, 64, 2.2],
  },

  mirabele_plums: {
    name: "Mirabelki",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#F4D35E",
    kcalPer100g: 46,
    unitWeights: {
      szt: 12,
    },
    nutrientsPer100g: [0.3, 11.0, 0.7],
  },

  apricot: {
    name: "Morela",
    type: "frt",
    isVeg: true,
    subType: "plu",
    color: "#F4A460",
    kcalPer100g: 48,
    unitWeights: {
      szt: 35,
    },
    nutrientsPer100g: [0.4, 11, 1.4],
  },

  mango: {
    name: "Mango",
    type: "frt",
    isVeg: true,
    subType: "man",
    color: "#FFB347",
    kcalPer100g: 60,
    unitWeights: {
      szt: 300,
    },
    nutrientsPer100g: [0.4, 15, 0.8],
  },

  papaya: {
    name: "Papaja",
    type: "frt",
    isVeg: true,
    subType: "man",
    color: "#FFA07A",
    kcalPer100g: 43,
    unitWeights: {
      szt: 500,
    },
    nutrientsPer100g: [0.3, 11, 0.5],
  },

  melon: {
    name: "Melon",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#E6D690",
    kcalPer100g: 34,
    unitWeights: {
      szt: 1000,
    },
    nutrientsPer100g: [0.2, 8, 0.8],
  },

  watermelon: {
    name: "Arbuz",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#FC6C6C",
    kcalPer100g: 30,
    unitWeights: {
      szt: 3000,
    },
    nutrientsPer100g: [0.2, 8, 0.6],
  },

  honeydew_melon: {
    name: "Melon miodowy",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#E5E6A0",
    kcalPer100g: 36,
    unitWeights: {
      szt: 1500,
    },
    nutrientsPer100g: [0.1, 9.1, 0.5],
    price: 10,
  },

  green_melon: {
    name: "Melon zielony",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#A8C878",
    kcalPer100g: 34,
    unitWeights: {
      szt: 1200,
    },
    nutrientsPer100g: [0.2, 8, 0.8],
    price: 11,
  },

  cantaloupe_melon: {
    name: "Melon kantalupa",
    type: "frt",
    isVeg: true,
    subType: "mel",
    color: "#F3A66B",
    kcalPer100g: 34,
    unitWeights: {
      szt: 1000,
    },
    nutrientsPer100g: [0.2, 8.2, 0.8],
    price: 16,
  },

  pomegranate: {
    name: "Granat",
    type: "frt",
    isVeg: true,
    subType: "gra",
    color: "#C72C48",
    kcalPer100g: 83,
    unitWeights: {
      szt: 280,
    },
    nutrientsPer100g: [1.2, 19, 1.7],
  },

  persimmon: {
    name: "Kaki",
    type: "frt",
    isVeg: true,
    subType: "gra",
    color: "#FF7518",
    kcalPer100g: 70,
    nutrientsPer100g: [0.2, 18.6, 0.6],
    unitWeights: {
      szt: 180,
    },
    price: 22.2,
  },

  banana: {
    name: "Banan",
    type: "frt",
    isVeg: true,
    subType: "ban",
    color: "#F7E26B",
    kcalPer100g: 89,
    unitWeights: {
      szt: 120,
    },
    nutrientsPer100g: [0.3, 23, 1.1],
    price: 7,
  },

  baby_banana: {
    name: "Mini banany",
    type: "frt",
    color: "#FFEE58",
    kcalPer100g: 90,
    unitWeights: {
      szt: 40,
      opak: 300,
    },
    nutrientsPer100g: [0.3, 23, 1.1],
  },

  lime: {
    name: "Limonka",
    type: "frt",
    isVeg: true,
    subType: "cit",
    color: "#7ED957",
    kcalPer100g: 30,
    unitWeights: {
      szt: 60,
    },
    nutrientsPer100g: [0.2, 11, 0.7],
    price: 28,
  },

  lemon: {
    name: "Cytryna",
    type: "frt",
    isVeg: true,
    subType: "cit",
    color: "#FFD84D",
    kcalPer100g: 29,
    unitWeights: {
      szt: 120,
      plas: 10,
    },
    nutrientsPer100g: [0.3, 9, 1.1],
    price: 10,
  },

  orange: {
    name: "Pomarańcza",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#FF9800",
    kcalPer100g: 47,
    unitWeights: {
      szt: 180,
    },
    nutrientsPer100g: [0.1, 12, 0.9],
    price: 6,
  },

  mandarin: {
    name: "Mandarynka",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#FFB347",
    kcalPer100g: 53,
    unitWeights: {
      szt: 80,
    },
    nutrientsPer100g: [0.3, 13, 0.8],
    price: 9,
  },

  grapefruit: {
    name: "Grejpfrut",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#FF6F61",
    kcalPer100g: 42,
    unitWeights: {
      szt: 300,
    },
    nutrientsPer100g: [0.1, 11, 0.8],
  },

  green_grapefruit: {
    name: "Grejpfrut zielony",
    type: "frt",
    isVeg: true,
    color: "#B8C878",
    kcalPer100g: 42,
    unitWeights: {
      szt: 300,
    },
    nutrientsPer100g: [0.1, 10.7, 0.8],
    price: 11,
  },

  red_grapefruit: {
    name: "Grejpfrut czerwony",
    type: "frt",
    isVeg: true,
    subType: "ora",
    color: "#E98983",
    kcalPer100g: 42,
    unitWeights: {
      szt: 300,
    },
    nutrientsPer100g: [0.1, 10.7, 0.8],
    price: 9,
  },

  durian: {
    name: "Durian",
    type: "frt",
    isVeg: true,
    subType: "dur",
    color: "#C6B85A",
    kcalPer100g: 147,
    unitWeights: { szt: 1500 },
    nutrientsPer100g: [5.3, 27, 1.5],
  },

  lychee: {
    name: "Liczi",
    type: "frt",
    isVeg: true,
    subType: "lyh",
    color: "#D96B6B",
    unitWeights: { szt: 15 },
    kcalPer100g: 66,
    nutrientsPer100g: [0.4, 17, 0.8],
  },

  grapes_red: {
    name: "Winogrona czerwone",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#8E44AD",
    kcalPer100g: 69,
    nutrientsPer100g: [0.2, 18, 0.7],
    unitWeights: {
      szt: 500,
    },
  },

  grapes_white: {
    name: "Winogrona białe",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#D4E157",
    kcalPer100g: 67,
    nutrientsPer100g: [0.2, 17, 0.6],
    unitWeights: {
      szt: 500,
    },
    price: 17,
  },

  pink_grapes: {
    name: "Winogrono różowe",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#C26D75",
    kcalPer100g: 67,
    nutrientsPer100g: [0.2, 17.5, 0.6],
    unitWeights: {
      szt: 500,
    },
    price: 16,
  },

  dark_grapes: {
    name: "Winogrono ciemne",
    type: "frt",
    group: "grape",
    isVeg: true,
    subType: "grp",
    color: "#4B2E53",
    kcalPer100g: 69,
    nutrientsPer100g: [0.2, 18.1, 0.7],
    unitWeights: {
      szt: 500,
    },
    price: 10,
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
    kcalPer100g: 52,
    unitWeights: {
      szk: 125,
    },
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
    kcalPer100g: 57,
    unitWeights: {
      szk: 150,
    },
    nutrientsPer100g: [0.3, 14, 0.7],
    price: 55,
  },

  bilberries: {
    name: "Jagody",
    type: "frt",
    color: "#3F3A5E",
    kcalPer100g: 57,
    nutrientsPer100g: [0.3, 14.5, 0.7],
    unitWeights: {
      lz: 15,
      opak: 125,
    },
  },

  cranberry: {
    name: "Żurawina",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#B22222",
    kcalPer100g: 46,
    unitWeights: {
      szk: 100,
    },
    nutrientsPer100g: [0.1, 12, 0.4],
    price: 48,
  },

  blackcurrant: {
    name: "Czarna porzeczka",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#2E003E",
    kcalPer100g: 63,
    unitWeights: {
      szk: 100,
    },
    nutrientsPer100g: [0.4, 15, 1.4],
  },

  redcurrant: {
    name: "Czerwona porzeczka",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#D7263D",
    kcalPer100g: 56,
    unitWeights: {
      szk: 100,
    },
    nutrientsPer100g: [0.2, 14, 1.4],
  },

  gooseberry: {
    name: "Agrest",
    type: "frt",
    isVeg: true,
    subType: "brr",
    color: "#A3C585",
    kcalPer100g: 44,
    unitWeights: {
      szk: 100,
    },
    nutrientsPer100g: [0.6, 10, 0.9],
  },

  olives: {
    name: "Oliwki",
    type: "frt",
    isVeg: true,
    subType: "oli",
    color: "#556B2F",
    kcalPer100g: 115,
    unitWeights: {
      szt: 5,
    },
    nutrientsPer100g: [11, 6, 0.8],
  },

  black_olives: {
    name: "Czarne oliwki",
    type: "frt",
    isVeg: true,
    subType: "oli",
    color: "#39302D",
    kcalPer100g: 116,
    unitWeights: {},
    nutrientsPer100g: [11, 6, 1],
  },

  kalamata_olives: {
    name: "Oliwki Kalamata",
    type: "frt",
    isVeg: true,
    subType: "oli",
    color: "#4A332C",
    kcalPer100g: 223,
    nutrientsPer100g: [22.4, 1.6, 1.6],
    unitWeights: {
      szt: 4,
      opak: 300,
    },
    price: 37.4,
    verified: true,
  },

  avocado: {
    name: "Awokado",
    type: "frt",
    isVeg: true,
    subType: "avc",
    color: "#7CB342",
    kcalPer100g: 160,
    unitWeights: {
      szt: 250,
    },
    nutrientsPer100g: [15, 9, 2],
  },

  monstera_fruit: {
    name: "Owoc monstery",
    type: "frt",
    isVeg: true,
    subType: "mon",
    color: "#E8D89B",
    kcalPer100g: 75,
    unitWeights: {
      szt: 500,
    },
    nutrientsPer100g: [0.5, 18.0, 1.5],
  },

  //// DRIED ////

  raisins: {
    name: "Rodzynki",
    type: "frt",
    isVeg: true,
    subType: "alm",
    color: "#755562",
    kcalPer100g: 314,
    unitWeights: {
      lz: 10,
    },
    nutrientsPer100g: [0.7, 72, 3],
  },
};
