/*
 * Aktuální orientační sazby hypoték.
 *
 * Tohle je JEDINÉ místo, kde se sazby mění. Web z nich počítá rozpětí splátky.
 *  - ltv80 = úvěr do 80 % hodnoty nemovitosti
 *  - ltv90 = úvěr nad 80 % a do 90 % hodnoty nemovitosti
 *  - min / max = rozpětí nabídek bank, avg = průměrná (nejpravděpodobnější) sazba
 *
 * Zdroj aktuálních hodnot: Swiss Life Hypoindex, prosinec 2026 (zveřejněno 9. 12. 2026),
 * průměr 5,81 %. Do 80 % LTV: 3 roky 5,68 %, 5 let 6,00 %, 10 let 6,10 %;
 * nad 80 % LTV: 3 roky 5,99 %, 5 let 6,31 %, 10 let 6,73 %.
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
  updated: "2026-12-14",
  sourceNote:
    "Orientační rozpětí vychází z průměrných nabídkových sazeb českých bank (Swiss Life Hypoindex, prosinec 2026). Konkrétní sazba závisí na bance, vaší bonitě a poměru úvěru k hodnotě nemovitosti.",
  defaultFixation: 5,
  consumer: { updated: "2026-12-07", min: 4.39, avg: 8.10, max: 11.81, maxYears: 10 },
  fixations: [
    { years: 3,  ltv80: { min: 5.13, avg: 5.68, max: 6.23 }, ltv90: { min: 5.44, avg: 5.99, max: 6.54 } },
    { years: 5,  ltv80: { min: 5.45, avg: 6.00, max: 6.55 }, ltv90: { min: 5.76, avg: 6.31, max: 6.86 } },
    { years: 7,  ltv80: { min: 5.50, avg: 6.05, max: 6.60 }, ltv90: { min: 5.97, avg: 6.52, max: 7.07 } },
    { years: 10, ltv80: { min: 5.55, avg: 6.10, max: 6.65 }, ltv90: { min: 6.18, avg: 6.73, max: 7.28 } }
  ]
};
