import { iFAT } from "../../ingredients/ingFat";
import { iGRN } from "../../ingredients/ingGrain";
import { iHRB } from "../../ingredients/ingHerb";
import { iLIQ } from "../../ingredients/ingLiquid";
import { iMET } from "../../ingredients/ingMeat";
import { iOTH } from "../../ingredients/ingOther";
import { iSAU } from "../../ingredients/ingSauce";
import { iSPC } from "../../ingredients/ingSpice";
import { iVEG } from "../../ingredients/ingVegetable";
import type { Recipe } from "../../types";

const portions = 2;
const chowMein: Recipe = {
  name: "Chow Mein z Kurczakiem",
  type: "dinner",
  images: [""],
  time: 25,
  portions: portions,
  taste: null,
  difficulty: null,
  ingredients: [
    {
      title: "",
      items: [
        { ing: iMET.chicken_breast, amount: 150 * portions, kw: true },
        { ing: iGRN.egg_noodles, amount: 100 * portions, kw: true },
        { ing: iVEG.cabbage, amount: 75 * portions },
        { ing: iVEG.carrot, amount: 0.5 * portions, unit: "szt" },
        { ing: iVEG.pepper_bell, amount: 0.5 * portions, unit: "szt" },
        { ing: iHRB.spring_onion, amount: 1 * portions, unit: "szt" },
        { ing: iVEG.garlic, amount: 1 * portions, unit: "zbk" },
        { ing: iVEG.ginger, amount: 5 * portions },
        { ing: iFAT.sesame_oil, amount: 1, unit: "lzi" },
        { ing: iFAT.oil, amount: 1, unit: "lz" },
      ],
    },
    {
      title: "Sos",
      items: [
        { ing: iLIQ.soy_sauce, amount: 2, unit: "lz" },
        { ing: iSAU.oyster_sauce, amount: 1, unit: "lz" },
        { ing: iOTH.sugar, amount: 1, unit: "lzi" },
        { ing: iSPC.black_pepper },
      ],
    },
  ],
  steps: [
    {
      title: "",
      steps: [
        "Ugotuj makaron chow mein zgodnie z instrukcją na opakowaniu (al dente), odcedź i odstaw.",
        "Pierś z kurczaka pokrój w cienkie paski, a marchewkę, paprykę i kapustę w cienkie słupki (julienne). Czosnek i imbir drobno posiekaj.",
        "W miseczce wymieszaj wszystkie składniki sosu: sos sojowy, sos ostrygowy, cukier oraz szczyptę pieprzu.",
        "Na dobrze rozgrzanym woku lub dużej patelni z olejem podsmaż kurczaka na złoty kolor (około 4-5 minut), po czym przełóż go na talerz.",
        "Na tę samą patelnię wrzuć marchewkę, paprykę i kapustę. Smaż na dużym ogniu przez 2-3 minuty, aby warzywa pozostały chrupiące.",
        "Dodaj posiekany czosnek oraz imbir i smaż jeszcze przez 30 sekund.",
        "Wrzuć na patelnię ugotowany makaron, usmażonego kurczaka oraz przygotowany sos. Wszystko dokładnie wymieszaj i smaż przez 2 minuty.",
        "Na koniec skrop olejem sezamowym i posyp posiekaną dymką.",
      ],
    },
  ],
  keyWords: ["makaron", "kurczak"],
};

export default chowMein;
