import type { IngredientItem } from "../types";

type IngId =
  //// 1. MĄKI, SKROBIE I PANIERKI ////
  | "flour"
  | "flour_type_450"
  | "wheat_flour" // flour_wheat
  | "potato_starch" // flour_potato_starch
  | "corn_flour" // flour_corn
  | "breadcrumbs"
  | "breadcrumbs_corn"

  //// 2. RYŻE ////
  | "rice"
  | "rice_basmati"
  | "rice_long_grain"
  | "rice_sushi"

  //// 3. KASZE ////
  | "couscous" // groats_couscous
  | "semolina" // groats_semolina
  | "bulgur" // groats_bulgur
  | "buckwheat" // groats_buckwheat
  | "millet_groats" // groats_millet
  | "barley_groats" // groats_barley

  //// 4. MAKARONY TRADYCYJNE I NADZIEWANE ////
  | "fusilli_pasta" // pasta_fusilli
  | "spaghetti_pasta" // pasta_spaghetti
  | "thin_pasta" // pasta_thin
  | "lazanki_pasta" // pasta_lazanki
  | "penne_pasta" // pasta_penne
  | "macaroni_pasta" // pasta_macaroni
  | "lasagne_pasta" // pasta_lasagne
  | "fettuccine_pasta" // pasta_fettuccine
  | "bow_tie_pasta" // pasta_bow_tie
  | "tagliatelle_pasta" // pasta_tagliatelle
  | "tortellini_pasta" // pasta_tortellini

  //// 5. MAKARONY AZJATYCKIE I SPECJALNE ////
  | "rice_noodles" // noodles_rice
  | "thin_rice_noodles" // noodles_rice_thin
  | "egg_noodles" // noodles_egg
  | "konjac_noodles" // noodles_konjac

  //// 6. PŁATKI ŚNIADANIOWE I PRODUKTY ZBOŻOWE ////
  | "oat_flakes" // flakes_oat
  | "cornflakes" // flakes_corn
  | "cheerios" // flakes_cheerios
  | "cini_mini" // flakes_cini_mini
  | "rice_paper"
  | "wonton_dough"
  | "cupcake_mix"
  | "grain_coffee";

export const iGRN: Record<IngId, IngredientItem> = {
  //// 1. MĄKI, SKROBIE I PANIERKI ////
  flour: {
    name: "Mąka",
    type: "grn",
    color: "#F5F5F0",
    unitWeights: {
      lz: 12,
      szk: 160,
      opak: 500,
    },
    kcalPer100g: 345,
    nutrientsPer100g: [1.2, 71, 11],
    price: 1.7,
    verified: true,
  },

  flour_type_450: {
    name: "Mąka tortowa typ 450",
    type: "grn",
    color: "#F5F5F0",
    unitWeights: {
      lz: 12,
      szk: 160,
      opak: 500,
    },
    kcalPer100g: 345,
    nutrientsPer100g: [1.2, 71, 11],
    price: 1.7,
  },

  wheat_flour: {
    name: "Mąka pszenna",
    type: "grn",
    color: "#F5F5F0",
    unitWeights: {
      lz: 12,
      szk: 160,
      opak: 500,
    },
    kcalPer100g: 345,
    nutrientsPer100g: [1.2, 71, 11],
    price: 1.7,
    verified: true,
  },

  potato_starch: {
    name: "Mąka ziemniaczana",
    type: "grn",
    color: "#F5F5A1",
    unitWeights: {
      lzi: 4,
      lz: 12,
    },
    kcalPer100g: 348,
    nutrientsPer100g: [0.3, 86.0, 0.1],
    price: 5.5,
  },

  corn_flour: {
    name: "Mąka kukurydziana",
    type: "grn",
    color: "#E5C65B",
    unitWeights: {
      lz: 10,
    },
    kcalPer100g: 360,
    nutrientsPer100g: [3.9, 76, 7],
  },

  breadcrumbs: {
    name: "Bułka tarta",
    type: "grn",
    color: "#D7A86E",
    unitWeights: {
      lz: 10,
      lzi: 3,
    },
    kcalPer100g: 351,
    nutrientsPer100g: [2, 76, 10],
    price: 7.3,
    verified: true,
  },

  breadcrumbs_corn: {
    name: "Panierka kukurydziana",
    type: "grn",
    color: "#F4C430",
    unitWeights: {
      lzi: 3,
      lz: 10,
      opak: 200,
    },
    kcalPer100g: 389,
    nutrientsPer100g: [2, 82, 9.1],
    price: 15,
    verified: true,
  },

  //// 2. RYŻE ////
  rice: {
    name: "Ryż",
    type: "grn",
    color: "#FAFAFA",
    unitWeights: {
      szt: 100,
      opak: 400,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [1.1, 75, 8.9],
    price: 5,
    verified: true,
  },

  rice_basmati: {
    name: "Ryż basmati",
    type: "grn",
    color: "#FFF8E1",
    unitWeights: {
      lz: 15,
      szk: 180,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0.8, 77.8, 8.7],
    price: 12.5,
    verified: true,
  },

  rice_long_grain: {
    name: "Ryż długoziarnisty",
    type: "grn",
    color: "#F5F0E6",
    unitWeights: {
      szk: 185,
      lz: 15,
      szt: 100,
      opak: 400,
    },
    kcalPer100g: 349,
    nutrientsPer100g: [0.7, 78.5, 7.2],
    price: 5,
    verified: true,
  },

  rice_sushi: {
    name: "Ryż do sushi",
    type: "grn",
    color: "#E8D9B5",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [0.5, 80, 6.3],
    price: 10,
    verified: true,
  },

  //// 3. KASZE ////
  couscous: {
    name: "Kasza kuskus",
    type: "grn",
    color: "#F0D9A7",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 347,
    nutrientsPer100g: [2.3, 67, 13],
  },

  semolina: {
    name: "Kasza manna",
    type: "grn",
    color: "#F4C96B",
    unitWeights: {
      lz: 13,
    },
    kcalPer100g: 360,
    nutrientsPer100g: [1, 73, 12],
  },

  bulgur: {
    name: "Kasza bulgur",
    type: "grn",
    color: "#DDBB72",
    unitWeights: {
      szk: 200,
      opak: 400,
    },
    kcalPer100g: 329,
    nutrientsPer100g: [1.4, 62, 10],
    price: 8,
    verified: true,
  },

  buckwheat: {
    name: "Kasza gryczana",
    type: "grn",
    color: "#8D6E63",
    unitWeights: {
      szk: 180,
      opak: 100,
    },
    kcalPer100g: 347,
    nutrientsPer100g: [3.1, 63.4, 13.5],
    verified: true,
  },

  millet_groats: {
    name: "Kasza jaglana",
    type: "grn",
    color: "#FDD835",
    unitWeights: {
      lz: 15,
      szk: 200,
      opak: 100,
    },
    kcalPer100g: 378,
    nutrientsPer100g: [11, 73, 4],
  },

  barley_groats: {
    name: "Kasza jęczmienna",
    type: "grn",
    color: "#D7CCC8",
    unitWeights: {
      lz: 15,
      szk: 200,
      opak: 100,
    },
    kcalPer100g: 354,
    nutrientsPer100g: [10, 74, 2],
  },

  //// 4. MAKARONY TRADYCYJNE I NADZIEWANE ////
  fusilli_pasta: {
    name: "Makaron świderki",
    type: "grn",
    color: "#F6D365",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 375,
    nutrientsPer100g: [2.1, 74, 13],
    verified: true,
  },

  spaghetti_pasta: {
    name: "Makaron spaghetti",
    type: "grn",
    color: "#F4D03F",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 359,
    nutrientsPer100g: [1.9, 72, 12],
    price: 6,
    verified: true,
  },

  thin_pasta: {
    name: "Makaron nitki",
    type: "grn",
    color: "#F7DC6F",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 361,
    nutrientsPer100g: [1.2, 73, 11],
    price: 10,
    verified: true,
  },

  lazanki_pasta: {
    name: "Makaron łazanki",
    type: "grn",
    color: "#E6C15A",
    unitWeights: {
      opak: 500,
      szk: 250,
    },
    kcalPer100g: 354,
    nutrientsPer100g: [1.5, 71, 12],
    verified: true,
  },

  penne_pasta: {
    name: "Makaron penne",
    type: "grn",
    color: "#E6C15A",
    unitWeights: {
      opak: 500,
      szk: 250,
    },
    kcalPer100g: 375,
    nutrientsPer100g: [2.1, 74, 13],
    price: 6.8,
    verified: true,
  },

  macaroni_pasta: {
    name: "Makaron macaroni",
    type: "grn",
    color: "#F7DC6F",
    unitWeights: {
      opak: 500,
      szk: 250,
    },
    kcalPer100g: 353,
    nutrientsPer100g: [1.6, 71, 12],
    verified: true,
  },

  lasagne_pasta: {
    name: "Makaron lasagna",
    type: "grn",
    color: "#E4BE63",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 348,
    nutrientsPer100g: [1.1, 71, 12],
    verified: true,
  },

  fettuccine_pasta: {
    name: "Makaron fettuccine",
    type: "grn",
    color: "#F2D39B",
    unitWeights: {
      opak: 500,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [2, 72, 12],
    price: 16,
  },

  bow_tie_pasta: {
    name: "Makaron kokardki",
    type: "grn",
    color: "#FFF8E1",
    unitWeights: {
      lz: 15,
      szk: 100,
    },
    kcalPer100g: 363,
    nutrientsPer100g: [1.5, 71.1, 14.5],
    price: 7,
    verified: true,
  },

  tagliatelle_pasta: {
    name: "Makaron tagliatelle",
    type: "grn",
    color: "#F2D27A",
    unitWeights: {
      opak: 400,
    },
    kcalPer100g: 350,
    nutrientsPer100g: [1.5, 71.2, 12.4],
    price: 14,
    verified: true,
  },

  tortellini_pasta: {
    name: "Makaron Tortellini",
    type: "grn",
    color: "#E8C27A",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 290,
    nutrientsPer100g: [8.0, 48.0, 11.0],
  },

  //// 5. MAKARONY AZJATYCKIE I SPECJALNE ////
  rice_noodles: {
    name: "Makaron ryżowy",
    type: "grn",
    color: "#F8F1E5",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 352,
    nutrientsPer100g: [0.5, 85, 2.1],
    price: 6.3,
    verified: true,
  },

  thin_rice_noodles: {
    name: "Cienki makaron ryżowy",
    type: "grn",
    color: "#F5F5F0",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 354,
    nutrientsPer100g: [0.7, 78.5, 7.8],
    price: 27.5,
    verified: true,
  },

  egg_noodles: {
    name: "Makaron jajeczny",
    type: "grn",
    color: "#E5C158",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 354,
    nutrientsPer100g: [3, 67, 13],
    price: 24,
    verified: true,
  },

  konjac_noodles: {
    name: "Makaron konjac",
    type: "grn",
    color: "#FAFAFA",
    unitWeights: {
      opak: 200,
    },
    kcalPer100g: 10,
    nutrientsPer100g: [0, 0, 0],
    price: 20.4,
  },

  //// 6. PŁATKI ŚNIADANIOWE I PRODUKTY ZBOŻOWE ////
  oat_flakes: {
    name: "Płatki owsiane",
    type: "grn",
    color: "#D8B589",
    unitWeights: {
      szk: 120,
      opak: 500,
    },
    kcalPer100g: 364,
    nutrientsPer100g: [6.9, 55.1, 14.2],
    price: 5.5,
    verified: true,
  },

  cornflakes: {
    name: "Płatki kukurydziane",
    type: "grn",
    subType: "bag",
    color: "#FDD835",
    unitWeights: {
      opak: 250,
    },
    kcalPer100g: 382,
    nutrientsPer100g: [1.4, 82.9, 7.4],
    verified: true,
  },

  cheerios: {
    name: "Płatki Cheerios",
    type: "grn",
    subType: "bag",
    color: "#D9A441",
    unitWeights: {
      lzi: 10,
      szk: 30,
      opak: 250,
    },
    kcalPer100g: 370,
    nutrientsPer100g: [6, 75, 8],
    price: 26.7,
  },

  cini_mini: {
    name: "Płatki Cini Minis",
    type: "grn",
    subType: "bag",
    color: "#B86B3C",
    unitWeights: {
      lzi: 10,
      szk: 30,
      opak: 250,
    },
    kcalPer100g: 412,
    nutrientsPer100g: [9, 73.4, 6.1],
    price: 26.7,
    verified: true,
  },

  rice_paper: {
    name: "Papier ryżowy",
    type: "grn",
    color: "#FBFBFA",
    unitWeights: {
      szt: 10,
      opak: 250,
    },
    kcalPer100g: 340,
    nutrientsPer100g: [0.5, 84, 0.5],
    price: 32,
    verified: true,
  },

  wonton_dough: {
    name: "Ciasto na wontony",
    type: "grn",
    subType: "bun",
    color: "#E8D9B5",
    unitWeights: {
      szt: 10,
    },
    kcalPer100g: 290,
    nutrientsPer100g: [1, 58, 9],
  },

  cupcake_mix: {
    name: "Mieszanka w proszku do babeczek",
    type: "grn",
    color: "#eaeaea",
    unitWeights: {
      opak: 335,
    },
    kcalPer100g: 354,
    nutrientsPer100g: [19, 40, 4.9],
    price: 19.1,
  },

  grain_coffee: {
    name: "Kawa zbożowa",
    type: "grn",
    subType: "ben",
    color: "#6D4C41",
    unitWeights: {
      lz: 6,
      lzi: 2,
    },
    kcalPer100g: 360,
    nutrientsPer100g: [0, 86, 0],
    price: 150,
  },
};
