import { iBAK } from "../../ingredients/ingBakery";
import { iDIR } from "../../ingredients/ingDairy";
import { iFAT } from "../../ingredients/ingFat";
import { iHRB } from "../../ingredients/ingHerb";
import { iJAR } from "../../ingredients/ingJar";
import { iMET } from "../../ingredients/ingMeat";
import { iSAU } from "../../ingredients/ingSauce";
import { iSPC } from "../../ingredients/ingSpice";
import type { Recipe } from "../../types";

const mcMuffiny: Recipe = {
  name: "MC Muffiny",
  type: "snack",
  country: "USA",
  images: ["mc-muffiny", "mc-muffiny-2"],
  time: 30,
  portions: 6,
  taste: 3,
  difficulty: 2,
  ingredients: [
    {
      title: "Mięso",
      items: [
        { ing: iMET.pork_ground, amount: 400 },
        { ing: iFAT.oil, amount: 3, unit: "lz" },
        { ing: iHRB.thyme },
        { ing: iHRB.marjoram },
        { ing: iSPC.cayenne_pepper },
        { ing: iSPC.nutmeg },
        { ing: iSPC.granulated_garlic },
        { ing: iSPC.granulated_onion },
        { ing: iSPC.black_pepper },
        { ing: iSPC.salt },
      ],
    },
    {
      title: "Bułki i dodatki",
      items: [
        { ing: iBAK.bun_english_muffins, amount: 6, unit: "szt" },
        { ing: iMET.egg, amount: 6, unit: "szt" },
        { ing: iDIR.cheddar_cheese, amount: 6, unit: "plas" },
        { ing: iFAT.clarified_butter, amount: 4, unit: "lzi" },
      ],
    },
    {
      title: "Sos",
      items: [
        { ing: iSAU.mayonnaise, amount: 3, unit: "lzi" },
        { ing: iDIR.yogurt_natural, amount: 2, unit: "lzi" },
        { ing: iJAR.horseradish, amount: 1, unit: "lzi" },
        { ing: iSAU.mustard, amount: 1, unit: "lzi" },
      ],
    },
  ],
  steps: [
    {
      title: "Sos",
      steps: [
        "W miseczce wymieszaj majonez, jogurt naturalny, chrzan oraz musztardę do uzyskania jednolitej konsystencji.",
      ],
    },
    {
      title: "Przygotowanie składników",
      steps: [
        "Mięso mielone wieprzowe dopraw tymiankiem, majerankiem, pieprzem cayenne, gałką muszkatołową, granulowanym czosnkiem, granulowaną cebulą, solą oraz pieprzem, a następnie dokładnie wyrób.",
        "Uformuj 6 cienkich, płaskich kotletów dopasowanych wielkością do średnicy bułek.",
        "Na patelni rozgrzej olej i usmaż kotlety z obu stron na rumiano, aż będą w pełni wysmażone w środku.",
        "Bułki przekrój na pół i podpiecz od wewnętrznej strony na suchej patelni lub z dodatkiem odrobiny masła klarowanego, aż lekko się zarumienią.",
        "Na patelni rozgrzej pozostałe masło klarowane i usmaż 6 jajek sadzonych (najlepiej w pierścieniach, aby dopasować je do rozmiaru bułek).",
      ],
    },
    {
      title: "Składanie",
      steps: [
        "Dolne połówki podpieczonych bułek posmaruj przygotowanym sosem.",
        "Na sosie połóż gorący kotlet wieprzowy, a na nim plaster sera cheddar, aby lekko się rozpuścił.",
        "Na ser wyłóż jajko sadzone i przykryj górną połówką bułki.",
      ],
    },
  ],
  keyWords: [
    "mięso",
    "wieprzowina",
    "pieczywo",
    "jajka",
    "ser",
    "smażone",
    "sos",
    "burger",
  ],
};

export default mcMuffiny;
