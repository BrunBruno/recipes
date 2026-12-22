import { iFAT } from "../../ingredients/ingFat";
import { iJAR } from "../../ingredients/ingJar";
import { iSPC } from "../../ingredients/ingSpice";
import type { Recipe } from "../../types";

const portions = 2;
const warzywaNaPatelnie: Recipe = {
  name: "Warzywa na Patelnię",
  type: "salad",
  images: ["warzywa-na-patelnie"],
  time: 12,
  portions: portions,
  taste: 3,
  difficulty: 1,
  ingredients: [
    {
      title: "",
      items: [
        { ing: iJAR.frozen_stir_fry, amount: 1, unit: "opak", kw: true },
        { ing: iFAT.oil, amount: 3, unit: "lz" },
        { ing: iSPC.nutmeg },
        { ing: iSPC.black_pepper },
      ],
    },
  ],
  steps: [
    {
      title: "",
      steps: [
        "Otwórz opakowanie z mrożonymi warzywami (bez rozmrażania).",
        "Rozgrzej 3–4 łyżki oleju na patelni, a następnie wysyp na nią zawartość opakowania.",
        "Smaż przez 10–12 minut na średnim ogniu, bez przykrycia, od czasu do czasu mieszając.",
        "Pod koniec smażenia dopraw do smaku pieprzem i gałką muszkatołową lub ulubioną przyprawą ziołową.",
        "Podawaj na gorąco.",
      ],
    },
  ],
  keyWords: ["warzywa"],
};

export default warzywaNaPatelnie;
