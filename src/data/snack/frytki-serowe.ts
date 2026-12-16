import { iDIR } from "../../ingredients/ingDairy";
import { iFAT } from "../../ingredients/ingFat";
import { iGRN } from "../../ingredients/ingGrain";
import { iJAR } from "../../ingredients/ingJar";
import { iSPC } from "../../ingredients/ingSpice";
import type { Recipe } from "../../types";

const portions = 1;
const frytkiSerowe: Recipe = {
  name: "Frytki Serowe",
  type: "snack",
  country: "USA",
  images: ["frytki-serowe"],
  time: 25,
  portions: portions,
  taste: 3,
  difficulty: 1,
  ingredients: [
    {
      title: "Frytki",
      items: [
        { ing: iJAR.frozen_fries, amount: 200, kw: true },
        { ing: iJAR.fried_onion, amount: 1, unit: "lz" },
        { ing: iSPC.salt },
      ],
    },
    {
      title: "Sos serowy",
      items: [
        { ing: iFAT.butter, amount: 1, unit: "lzi" },
        { ing: iGRN.wheat_flour, amount: 1, unit: "lzi" },
        { ing: iDIR.cream_18, amount: 50, unit: "ml" },
        { ing: iDIR.cheddar_cheese, amount: 2, unit: "plas" },
      ],
    },
  ],
  steps: [
    {
      title: "Frytki",
      steps: [
        "Frytki rozłóż równomiernie na blasze wyłożonej papierem do pieczenia.",
        "Piecz w piekarniku nagrzanym zgodnie z instrukcją na opakowaniu (zwykle ok. 200–220°C przez 15–20 minut), aż będą złociste i chrupiące.",
      ],
    },
    {
      title: "Sos serowy i podanie",
      steps: [
        "W małym rondelku rozpuść masło na małym ogniu.",
        "Dodaj mąkę i energicznie wymieszaj rózgą, podsmażając przez około minutę, aby powstała jasna zasmażka.",
        "Wlej śmietankę i dokładnie wymieszaj, podgrzewając, aż sos lekko zgęstnieje i nie będzie grudek.",
        "Dodaj plastry sera cheddar (możesz je wcześniej porwać na mniejsze kawałki) i mieszaj na małym ogniu do całkowitego rozpuszczenia i uzyskania gładkiego sosu.",
        "W razie potrzeby dopraw sos odrobiną soli i pieprzu.",
        "Upieczone frytki przełóż na talerz, polej gorącym sosem serowym i posyp prażoną cebulką.",
      ],
    },
  ],
  keyWords: ["pieczone", "ziemniaki", "ser", "sos"],
};

export default frytkiSerowe;
