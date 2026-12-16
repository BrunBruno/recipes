import { iLIQ } from "../../ingredients/ingLiquid";
import { iMET } from "../../ingredients/ingMeat";
import { iOTH } from "../../ingredients/ingOther";
import { iVEG } from "../../ingredients/ingVegetable";
import type { Recipe } from "../../types";

const portions = 3;
const zurekGotowy: Recipe = {
  name: "Żurek Gotowy",
  type: "soup",
  country: "POL",
  images: ["zurek-gotowy"],
  time: 25,
  portions: portions,
  taste: 2,
  difficulty: 1,
  ingredients: [
    {
      title: "",
      items: [
        { ing: iOTH.powdered_zurek, amount: 1, unit: "opak" },
        { ing: iLIQ.water, amount: 500, unit: "ml" },
        { ing: iMET.white_sausage, amount: 300, kw: true },
        { ing: iVEG.potato, amount: 200 },
        { ing: iMET.egg, amount: 3, unit: "szt" },
      ],
    },
  ],
  steps: [
    {
      title: "Dodatki",
      steps: [
        "Ziemniaki obierz, ugotuj w osolonej wodzie do miękkości, odcedź i rozgnieć.",
        "Jajka ugotuj na twardo (ok. 8–9 minut od zagotowania wody), ostudź w zimnej wodzie, obierz i przekrój na połówki.",
        "Białą kiełbasę ugotuj (lub sparz w gorącej wodzie przez ok. 10–15 minut), a następnie pokrój w plastry.",
      ],
    },
    {
      title: "Żurek i podanie",
      steps: [
        "Zawartość opakowania żurku rozpuść dokładnie w 500 ml zimnej wody.",
        "Postaw na ogniu, zagotuj ciągle mieszając i gotuj na małym ogniu przez kilka minut zgodnie z instrukcją na opakowaniu.",
        "Do głębokich talerzy nałóż porcję rozgniecionych ziemniaków, pokrojoną białą kiełbasę oraz połówki jajek.",
        "Całość zalej gorącym żurkiem i podawaj od razu.",
      ],
    },
  ],
  keyWords: ["zupa", "kiełbasa", "jajka", "ziemniaki", "fix", "gotowane"],
};

export default zurekGotowy;
