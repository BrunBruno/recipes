import { iJAR } from "../../ingredients/ingJar";
import { iMET } from "../../ingredients/ingMeat";
import { iSPC } from "../../ingredients/ingSpice";
import type { Recipe } from "../../types";

const portions = 2;
const panierowanePoledwiczkiZFrytkami: Recipe = {
  name: "Panierowane Polędwiczki z Kurczaka",
  type: "dinner",
  images: ["panierowane-poledwiczki"],
  time: 25,
  portions: portions,
  taste: 3,
  difficulty: 1,
  ingredients: [
    {
      title: "",
      items: [
        {
          ing: iMET.chicken_breaded_fillets,
          amount: 2 * portions,
          unit: "szt",
          kw: true,
        },
        { ing: iJAR.frozen_fries, amount: 150 * portions },
        { ing: iJAR.fried_beets, amount: 100 * portions },
        { ing: iJAR.cucumber_salad, amount: 100 * portions },
        { ing: iSPC.potato_seasoning },
      ],
    },
  ],
  steps: [
    {
      title: "",
      steps: [
        "Wyłóż frytki oraz panierowane polędwiczki z kurczaka na blachę wyłożoną papierem do pieczenia.",
        "Piecz zgodnie z instrukcją na opakowaniu, aż będą złociste i chrupiące (około 20-25 minut).",
        "Upieczone frytki oprósz przyprawą do ziemniaków.",
        "Przełóż polędwiczki i frytki na talerz.",
        "Podawaj z czerwoną kapustą oraz surówką z białej kapusty z koperkiem.",
      ],
    },
  ],
  keyWords: ["mięso", "kurczak"],
};

export default panierowanePoledwiczkiZFrytkami;
