import { iBAK } from "../../ingredients/ingBakery";
import { iDIR } from "../../ingredients/ingDairy";
import { iFAT } from "../../ingredients/ingFat";
import { iJAR } from "../../ingredients/ingJar";
import { iMET } from "../../ingredients/ingMeat";
import { iSAU } from "../../ingredients/ingSauce";
import { iVEG } from "../../ingredients/ingVegetable";
import type { Recipe } from "../../types";

const gotowyBurger: Recipe = {
  name: "Burger Gotowiec",
  type: "snack",
  images: ["burger-gotowiec", "burger-gotowiec-2"],
  time: 30,
  portions: 2,
  taste: 3,
  difficulty: 2,
  ingredients: [
    {
      title: "",
      items: [
        { ing: iBAK.bun_burger, amount: 4, unit: "szt", kw: true },
        { ing: iMET.burger_patties, amount: 4, unit: "szt", kw: true },
        { ing: iDIR.cheddar_cheese, amount: 4, unit: "plas" },
        { ing: iJAR.fried_onion, amount: 2, unit: "lz" },
        { ing: iVEG.lettuce, amount: 4, unit: "lst" },
        { ing: iSAU.mayonnaise, amount: 4, unit: "lzi" },
        { ing: iSAU.ketchup, amount: 4, unit: "lzi" },
      ],
    },
    {
      title: "Dodatki - burger warzywny",
      items: [
        { ing: iVEG.tomato, amount: 0.5, unit: "szt" },
        { ing: iVEG.onion, amount: 0.5, unit: "szt" },
        { ing: iJAR.pickled_cucumber, amount: 1, unit: "szt" },
        { ing: iJAR.sauerkraut, amount: 50 },
      ],
    },
    {
      title: "Dodatki - burger mięsny",
      items: [
        { ing: iMET.bacon_slices, amount: 4, unit: "plas" },
        { ing: iMET.egg, amount: 2, unit: "szt" },
        { ing: iFAT.clarified_butter, amount: 1, unit: "lzi" },
      ],
    },
  ],

  steps: [
    {
      title: "Burger z boczkiem i jajkiem",
      steps: [
        "Usmaż boczek na patelni.",
        "Na tłuszczu pozostałym po boczku (dodaj masło jeśli potrzeba) usmaż jajka sadzone.",
        "Połóż ser na kotleciki i podgrzej w mikrofali lub piekarniku, aby się roztopił.",
        "Przekrój bułki i podpiecz w tosterze lub piekarniku.",
        "Posmaruj bułki majonezem i ketchupem, posyp cebulką prażoną.",
        "Złóż burgera z boczkiem i jajkiem.",
      ],
    },
    {
      title: "Burger warzywny",
      steps: [
        "Umyj i pokrój warzywa: pomidor, sałatę, cebulę, ogórki kiszone.",
        "Przekrój bułki i podpiecz w tosterze lub piekarniku.",
        "Posmaruj bułki majonezem i ketchupem, posyp cebulką prażoną.",
        "Połóż ser na kotleciki i podgrzej w mikrofali lub piekarniku, aby się roztopił.",
        "Złóż burgera warzywnego z przygotowanych warzyw i kotlecików.",
      ],
    },
  ],
  keyWords: ["mięso", "pieczywo", "burger"],
};

export default gotowyBurger;
