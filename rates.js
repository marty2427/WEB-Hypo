/*
 * Aktuální orientační sazby hypoték.
 *
 * Tohle je JEDINÉ místo, kde se sazby mění. Web z nich počítá rozpětí splátky.
 *  - ltv80 = úvěr do 80 % hodnoty nemovitosti
 *  - ltv90 = úvěr nad 80 % a do 90 % hodnoty nemovitosti
 *  - min / max = rozpětí nabídek bank, avg = průměrná (nejpravděpodobnější) sazba
 *
 * Zdroj aktuálních hodnot: Swiss Life Hypoindex, listopad 2026 (zveřejněno 10. 11. 2026),
 * průměr 5,96 %. Do 80 % LTV: 3 roky 5,72 %, 5 let 6,03 %, 10 let 6,56 %;
 * nad 80 % LTV: 3 roky 6,03 %, 5 let 6,34 %, 10 let 6,81 %.
 * Odhady: fixace 7 let (průměr 5 a 10 let) a hodnoty min/max (průměr ∓ 0,55 p. b.).
 * Sazby každý týden kontroluje naplánovaná úloha „Týdenní aktualizace sazeb hypoték“.
 *
 * Spotřebitelské úvěry (consumer): avg = průměrná sazba nových úvěrů na spotřebu dle ČNB
 * (říjen 2026: 8,10 %), min = nejnižší běžná nabídka velkých bank (Česká spořitelna od 4,39 %,
 * Air Bank od 4,4 %, Komerční banka od 4,69 %; prosinec 2026), max = odhad vyšších nabídek
 * (avg + (avg − min)). Splatnost až 10 let.
 */
window.HYPO_RATES = {
  // Datum poslední úpravy sazeb (interní údaj). Web návštěvníkům ukazuje vždy dnešní datum.
  updated: "2026-11-16",
  sourceNote:
    "Orientační rozpětí vychází z průměrných nabídkových sazeb českých bank (Swiss Life Hypoindex, listopad 2026). Konkrétní sazba závisí na bance, vaší bonitě a poměru úvěru k hodnotě nemovitosti.",
  defaultFixation: 5,
  consumer: { updated: "2026-12-07", min: 4.39, avg: 8.10, max: 11.81, maxYears: 10 },
  fixations: [
    { years: 3,  ltv80: { min: 5.17, avg: 5.72, max: 6.27 }, ltv90: { min: 5.48, avg: 6.03, max: 6.58 } },
    { years: 5,  ltv80: { min: 5.48, avg: 6.03, max: 6.58 }, ltv90: { min: 5.79, avg: 6.34, max: 6.89 } },
    { years: 7,  ltv80: { min: 5.75, avg: 6.30, max: 6.85 }, ltv90: { min: 6.03, avg: 6.58, max: 7.13 } },
    { years: 10, ltv80: { min: 6.01, avg: 6.56, max: 7.11 }, ltv90: { min: 6.26, avg: 6.81, max: 7.36 } }
  ]
};
