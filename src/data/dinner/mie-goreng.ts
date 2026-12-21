import { iFAT } from "../../ingredients/ingFat";
import { iGRN } from "../../ingredients/ingGrain";
import { iHRB } from "../../ingredients/ingHerb";
import { iLIQ } from "../../ingredients/ingLiquid";
import { iMET } from "../../ingredients/ingMeat";
import { iSPC } from "../../ingredients/ingSpice";
import { iVEG } from "../../ingredients/ingVegetable";
import type { Recipe } from "../../types";

const portions = 2;
const mieGoreng: Recipe = {
  name: "Mie Goreng Ayam",
  type: "dinner",
  country: "IDN",
  images: [""],
  time: 35,
  portions: portions,
  taste: null,
  difficulty: null,
  ingredients: [
    {
      title: "Główne",
      items: [
        { ing: iGRN.egg_noodles, amount: 135, kw: true },
        { ing: iMET.chicken_breast, amount: 130, kw: true },
        { ing: iVEG.carrot, amount: 1.5, unit: "szt", kw: true },
        { ing: iVEG.leek, amount: 0.7, unit: "szt" },
        { ing: iHRB.spring_onion, amount: 1.3, unit: "szt" },
        { ing: iVEG.garlic, amount: 3, unit: "zbk" },
        { ing: iVEG.cabbage_chinese, amount: 0.3, unit: "szt" },
        { ing: iVEG.pepper_chili, amount: 0.7, unit: "szt" },
        { ing: iMET.egg, amount: 2, unit: "szt" },
        { ing: iFAT.oil, amount: 2, unit: "lz" },
      ],
    },
    {
      title: "Sos i przyprawy",
      items: [
        { ing: iLIQ.soy_sauce, amount: 2, unit: "lz" },
        { ing: iLIQ.soy_sauce_kecap_manis, amount: 2.7, unit: "lz" },
        { ing: iSPC.salt },
      ],
    },
  ],
  steps: [
    {
      title: "Przygotowanie składników",
      steps: [
        "Umyj i osusz wszystkie warzywa.",
        "Marchewki obierz i pokrój w bardzo cienkie słupki.",
        "Czosnek obierz i pokrój w cienkie plasterki. Dymkę posiekaj, pora i kapustę pekińską poszatkuj, a chili drobno pokrój.",
        "Pierś z kurczaka oczyść i pokrój w niewielką kostkę.",
        "Makaron ugotuj według instrukcji na opakowaniu, skracając czas gotowania o około minutę. Odcedź i zalej zimną wodą, aby zatrzymać proces gotowania. Powinien pozostać lekko al dente.",
      ],
    },
    {
      title: "Smażenie",
      steps: [
        "Rozgrzej olej w głębokiej patelni lub woku. Dodaj marchewkę i smaż przez około 3 minuty, aż lekko zmięknie.",
        "Dodaj cebulkę dymkę oraz czosnek i smaż przez kolejne 2 minuty.",
        "Dodaj kurczaka i smaż, aż mięso przestanie być surowe.",
        "Dodaj por oraz kapustę pekińską i smaż przez kolejne 2-3 minuty.",
        "Wlej sos sojowy i kecap manis. Dodaj chili i dokładnie wymieszaj.",
        "Dodaj ugotowany makaron oraz posiekany szczypiorek. Wymieszaj i smaż jeszcze przez chwilę. Jeśli potrawa będzie zbyt gęsta, dodaj 2-3 łyżki wody.",
        "Na osobnej patelni usmaż jajka sadzone, pozostawiając płynne żółtka.",
      ],
    },
    {
      title: "Podanie",
      steps: [
        "Przełóż makaron na talerze i na każdej porcji ułóż jajko sadzone. Podawaj od razu, póki danie jest gorące.",
      ],
    },
  ],
  keyWords: ["makaron", "kurczak", "jajka", "smażone", "warzywa"],
  link: "https://www.smaki-indonezji.com/post/mie-goreng-ayam-indonezyjski-makaron",
};

export default mieGoreng;
