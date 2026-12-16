# Plan porządkowania bazy składników (TODO)

## 1. Składniki do przeniesienia między istniejącymi plikami

### Z `iLIQ.ts` (Płyny):

- **`honey`** (Miód) -> przenieść do **`iOTH.ts`** (sekcja `//// 1. CUKRY I SŁODZIKI ////`)
- **`maple_syrup`** (Syrop klonowy) -> przenieść do **`iOTH.ts`** (sekcja `//// 1. CUKRY I SŁODZIKI ////`)

### Z `iGRN.ts` (Zboża i makarony):

- **`tortellini_pasta`** (Makaron Tortellini) -> przenieść do **`iDLS.ts`** (sekcja `//// 2. KLUSKI I PIEROŻKI ŚWIATA ////` – zmienić `type` na `"dls"`)
- **`cupcake_mix`** (Mieszanka w proszku do babeczek) -> przenieść do **`iOTH.ts`** (sekcja `//// 2. DODATKI DO PIECZENIA I ŻELOWANIA ////` lub `//// 3. DESERY W PROSZKU ////` – zmienić `type` na `"oth"`)
- **`grain_coffee`** (Kawa zbożowa) -> złączyć z `coffee`, `inka_coffee` i `cocoa` z `iNUT.ts` w jedną wspólną sekcję (np. `//// KAKAO I KAWY ////` w `iOTH.ts` lub `iNUT.ts`)

### Z `iNUT.ts` (Orzechy i nasiona):

- **`cocoa`** (Kakao), **`coffee`** (Kawa), **`inka_coffee`** (Kawa Inka) -> przenieść do **`iOTH.ts`** (nowa sekcja `//// KAKAO I KAWY ////` razem z `grain_coffee`, aby nie mieszać napojów w proszku z orzechami)

### Wewnątrz `iHRB.ts` (Zioła) – poprawki spójności:

- **`wild_garlic`** (Czosnek niedźwiedzi) -> ma kaloryczność świeżego (`42 kcal`), ale miary suszu (`lzi`, `lz`). Dodać `isVeg: true`, `subType: "fhr"` i przenieść do sekcji świeżych **LUB** zmienić `kcalPer100g` na ~`270 kcal` jako susz.
- **`rosemary`** (Rozmaryn) i **`lovage`** (Lubczyk) -> leżą w suszonych, ale mają kaloryczność świeżych (`131 kcal` i `20 kcal`). Ujednolicić tak jak wyżej (albo przenieść do świeżych z `subType: "fhr"`, albo poprawić makro na susz).

---

## 2. Nowe pliki (brakujące grupy główne) do utworzenia

Utwórz następujące pliki, aby domknąć podstawowe kategorie kulinarne:

- **`iVEG.ts`** – Warzywa, grzyby i rośliny strączkowe (świeże i mrożone)
  - _Uwaga:_ Przenieść tutaj z `iFRT.ts` składniki traktowane kulinarnie jako warzywa: **`avocado`**, **`olives`**, **`black_olives`**, **`kalamata_olives`**.
- **`iMEA.ts`** – Mięso, drób, podroby i wędliny
- **`iDRY.ts`** – Nabiał i jaja (mleko, śmietany, jogurty, sery, twarogi, masło, jajka)
- **`iFAT.ts`** – Tłuszcze i oleje (oleje roślinne, oliwa z oliwek, smalec, margaryny, masło klarowane)
- **`iSPC.ts`** – Przyprawy sypkie i korzenne (sól, pieprz, papryka, kurkuma, cynamon, imbir, curry itp. – uzupełnienie dla `iHRB.ts`)
- **`iBRD.ts`** – Pieczywo i surowe ciasta (chleb, bułki, tortille, bagietki, ciasto francuskie/pizzowe – można tu też przenieść **`wonton_dough`** z `iGRN.ts`)
- **`iSAU.ts`** (lub `iCND.ts`) – Sosy, pasty i przetwory słoikowe/puszkowe (keczup, majonez, musztarda, koncentrat pomidorowy, passata, pesto, dżemy, masło orzechowe, fasola/kukurydza z puszki, ogórki kiszone/konserwowe)
