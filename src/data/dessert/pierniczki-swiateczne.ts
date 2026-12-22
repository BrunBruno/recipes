import { iFAT } from "../../ingredients/ingFat";
import { iGRN } from "../../ingredients/ingGrain";
import { iLIQ } from "../../ingredients/ingLiquid";
import { iMET } from "../../ingredients/ingMeat";
import { iOTH } from "../../ingredients/ingOther";
import { iSPC } from "../../ingredients/ingSpice";
import type { Recipe } from "../../types";

const portions = 16;
const pierniczkiSwiateczne: Recipe = {
  name: "Pierniczki Świąteczne",
  type: "dessert",
  images: ["pierniczki-swiateczne"],
  time: 40,
  portions: portions,
  taste: null,
  difficulty: null,
  ingredients: [
    {
      title: "",
      items: [
        { ing: iGRN.wheat_flour, amount: 400, kw: true },
        { ing: iOTH.sugar, amount: 88 },
        { ing: iSPC.gingerbread_seasoning, amount: 20, kw: true },
        { ing: iOTH.baking_soda, amount: 1, unit: "lzi" },
        { ing: iLIQ.honey, amount: 100, kw: true },
        { ing: iFAT.margarine, amount: 100 },
        { ing: iMET.egg, amount: 2, unit: "szt" },
      ],
    },
    {
      title: "Lukier królewski i dekoracja",
      items: [
        { ing: iMET.egg_white, amount: 1, unit: "szt" },
        { ing: iOTH.powdered_sugar, amount: 120 },
        { ing: iOTH.sugar_sprinkles },
      ],
    },
  ],
  steps: [
    {
      title: "",
      steps: [
        "Do jednej miski wsyp wszystkie suche składniki: mąkę, cukier, przyprawę do piernika oraz sodę oczyszczoną. Wymieszaj.",
        "W garnuszku rozpuść margarynę razem z miodem, a następnie odstaw do przestudzenia.",
        "Do szklanki wbij 2 jajka, dokładnie je rozbełtaj i przelej 80% tej masy do przestudzonej margaryny z miodem. Wymieszaj.",
        "Mokre składniki wlej do miski z suchymi i zagnieć gładkie, jednolite ciasto.",
        "Rozwałkuj ciasto na stolnicy i wycinaj pierniczki za pomocą foremek (z tej porcji wyjdzie ok. 15–18 ludzików o wysokości 12 cm).",
        "Ułóż pierniczki na blasze wyłożonej papierem do pieczenia i piecz przez 8 minut w piekarniku nagrzanym do 180°C.",
      ],
    },
    {
      title: "Lukier królewski i dekoracja",
      steps: [
        "Przesiej cukier puder przez sitko. W czystej, suchej i odtłuszczonej misce zmiksuj białko, a gdy lekko się spieni, zacznij stopniowo dodawać cukier puder.",
        "Miksuj do uzyskania gładkiej, jednolitej konsystencji bez grudek (powinna być gęsta jak pasta do zębów – idealna na kontury; w razie potrzeby dodaj kilka kropli wody lub łyżkę cukru pudru).",
        "Przełóż lukier do rękawa cukierniczego z cienką końcówką i na wystudzonych pierniczkach narysuj kontury ludzików, zygzaki przy rękach i nogach, oczy, uśmiechy oraz guziczki.",
        "Zanim lukier zastygnie, przyklej na piersi każdego ludzika małe cukrowe serduszko.",
        "Odstaw pierniczki do całkowitego wyschnięcia (kontury łapią skórkę po 15–30 minutach, pełne wyschnięcie zajmuje kilka godzin lub całą noc).",
      ],
    },
  ],
  keyWords: ["deser"],
};

export default pierniczkiSwiateczne;
