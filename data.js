// Prices in EUR. Source: retailers' published daily price lists (Croatian price-list rule), via the cijene.dev archive.
// Median across each chain's Zagreb stores. Mirrors the Price and Digital shelf sheets of the workbook.
window.CHAINS = ["Konzum", "Lidl", "Spar", "Plodine", "Tommy", "Kaufland"];
window.WEEKS = ["10 Oct", "17 Oct", "24 Oct", "31 Oct", "07 Nov", "14 Nov", "21 Nov", "28 Nov"];
window.GROUPS = [
  { id: "ced", name: "Cedevita", owner: "Atlantic Grupa", slot: 1, note: "Vitamin instant drink, 455 g and 900 g" },
  { id: "toco", name: "Toco Loco", owner: "Jamnica (Fortenova)", slot: 2, note: "Branded instant drink, 550 g" },
  { id: "store", name: "Store brands", owner: "Spar, Plodine (Citra), Lidl (Freeway)", slot: 3, note: "Chains' own instant drinks" },
  { id: "value", name: "Other value brands", owner: "Juicy Vita, Cevitana", slot: 4, note: "Low-price brands at Tommy and Kaufland" },
];
window.PRODUCTS = [
 {
  "group": "ced",
  "chain": "Konzum",
  "product": "Cedevita orange 455 g",
  "grams": 455,
  "reg": 4.69,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 4.39
 },
 {
  "group": "ced",
  "chain": "Lidl",
  "product": "Cedevita orange 455 g",
  "grams": 455,
  "reg": 4.39,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": null
 },
 {
  "group": "ced",
  "chain": "Spar",
  "product": "Cedevita orange 455 g",
  "grams": 455,
  "reg": 4.49,
  "promo": 3.79,
  "promoWeeks": 1,
  "regWk1": 4.49
 },
 {
  "group": "ced",
  "chain": "Plodine",
  "product": "Cedevita orange 455 g",
  "grams": 455,
  "reg": 4.39,
  "promo": 3.69,
  "promoWeeks": 1,
  "regWk1": 4.39
 },
 {
  "group": "ced",
  "chain": "Tommy",
  "product": "Cedevita orange 455 g",
  "grams": 455,
  "reg": 4.39,
  "promo": 3.69,
  "promoWeeks": 1,
  "regWk1": 4.39
 },
 {
  "group": "ced",
  "chain": "Kaufland",
  "product": "Cedevita orange 455 g",
  "grams": 455,
  "reg": 4.39,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 4.39
 },
 {
  "group": "ced",
  "chain": "Konzum",
  "product": "Cedevita orange 900 g",
  "grams": 900,
  "reg": 6.69,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 6.69
 },
 {
  "group": "ced",
  "chain": "Lidl",
  "product": "Cedevita orange 900 g",
  "grams": 900,
  "reg": 6.69,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 6.69
 },
 {
  "group": "ced",
  "chain": "Spar",
  "product": "Cedevita orange 900 g",
  "grams": 900,
  "reg": 6.99,
  "promo": 5.69,
  "promoWeeks": 1,
  "regWk1": 6.99
 },
 {
  "group": "ced",
  "chain": "Plodine",
  "product": "Cedevita orange 900 g",
  "grams": 900,
  "reg": 6.69,
  "promo": 5.69,
  "promoWeeks": 3,
  "regWk1": 6.69
 },
 {
  "group": "ced",
  "chain": "Tommy",
  "product": "Cedevita orange 900 g",
  "grams": 900,
  "reg": 6.69,
  "promo": 5.69,
  "promoWeeks": 1,
  "regWk1": 6.69
 },
 {
  "group": "ced",
  "chain": "Kaufland",
  "product": "Cedevita orange 900 g",
  "grams": 900,
  "reg": 6.69,
  "promo": 5.69,
  "promoWeeks": 1,
  "regWk1": 6.69
 },
 {
  "group": "toco",
  "chain": "Konzum",
  "product": "Toco Loco orange 550 g",
  "grams": 550,
  "reg": 5.39,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 4.99
 },
 {
  "group": "toco",
  "chain": "Spar",
  "product": "Toco Loco orange 550 g",
  "grams": 550,
  "reg": 4.99,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 4.99
 },
 {
  "group": "toco",
  "chain": "Plodine",
  "product": "Toco Loco orange 550 g",
  "grams": 550,
  "reg": 4.99,
  "promo": 4.24,
  "promoWeeks": 3,
  "regWk1": 4.99
 },
 {
  "group": "toco",
  "chain": "Tommy",
  "product": "Toco Loco orange 550 g",
  "grams": 550,
  "reg": 5.29,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 5.29
 },
 {
  "group": "toco",
  "chain": "Kaufland",
  "product": "Toco Loco orange 550 g",
  "grams": 550,
  "reg": 4.99,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 4.99
 },
 {
  "group": "store",
  "chain": "Spar",
  "product": "Spar instant drink orange 1 kg",
  "grams": 1000,
  "reg": 3.99,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 3.99
 },
 {
  "group": "store",
  "chain": "Plodine",
  "product": "Citra vitamin drink orange 1 kg",
  "grams": 1000,
  "reg": 3.99,
  "promo": 2.79,
  "promoWeeks": 2,
  "regWk1": 3.99
 },
 {
  "group": "store",
  "chain": "Lidl",
  "product": "Freeway instant drink orange 500 g",
  "grams": 500,
  "reg": 1.59,
  "promo": 1.59,
  "promoWeeks": 1,
  "regWk1": null
 },
 {
  "group": "value",
  "chain": "Tommy",
  "product": "Juicy Vita orange 900 g",
  "grams": 900,
  "reg": 6.49,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 6.15
 },
 {
  "group": "value",
  "chain": "Kaufland",
  "product": "Juicy Vita orange 900 g",
  "grams": 900,
  "reg": 5.95,
  "promo": 3.31,
  "promoWeeks": 1,
  "regWk1": 5.95
 },
 {
  "group": "value",
  "chain": "Kaufland",
  "product": "Cevitana orange 1.2 kg",
  "grams": 1200,
  "reg": 3.89,
  "promo": null,
  "promoWeeks": 0,
  "regWk1": 3.89
 }
];
window.SHELF = [
 {
  "chain": "Konzum",
  "cedevita": 21,
  "competitors": 2,
  "brands": "Toco Loco 2"
 },
 {
  "chain": "Lidl",
  "cedevita": 8,
  "competitors": 2,
  "brands": "Freeway (Lidl) 2"
 },
 {
  "chain": "Spar",
  "cedevita": 30,
  "competitors": 12,
  "brands": "Bolero 6, Spar 5, Toco Loco 1"
 },
 {
  "chain": "Plodine",
  "cedevita": 38,
  "competitors": 15,
  "brands": "Citra 7, Bolero 6, Toco Loco 2"
 },
 {
  "chain": "Tommy",
  "cedevita": 17,
  "competitors": 4,
  "brands": "Juicy Vita 4"
 },
 {
  "chain": "Kaufland",
  "cedevita": 25,
  "competitors": 21,
  "brands": "Cevitana 9, Bolero 9, Juicy Vita 2, Toco Loco 1"
 }
];
// Cedevita orange 455 g, regular shelf price by chain, weeks 1-8 (null = not listed that week)
window.CED455 = {"Konzum": [4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.69, 4.69], "Lidl": [null, null, null, null, null, null, 4.39, 4.39], "Spar": [4.49, 4.49, 4.49, 4.49, 4.49, 4.49, 4.49, 4.49], "Plodine": [4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.39], "Tommy": [4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.39], "Kaufland": [4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.39, 4.39]};
window.CED455_PROMO = {"Konzum": [null, null, null, null, null, null, null, null], "Lidl": [null, null, null, null, null, null, null, null], "Spar": [null, null, null, null, null, 3.79, null, null], "Plodine": [null, null, null, null, null, null, null, 3.69], "Tommy": [null, null, null, null, 3.69, null, null, null], "Kaufland": [null, null, null, null, null, null, null, null]};
window.SOURCES = [
  ["Prices", "Daily price-list archive of Croatian retailers (cijene.dev)", "https://api.cijene.dev/v0/list"],
  ["Law", "Croatian price transparency measures (CMS summary)", "https://cms.law/en/hrv/legal-updates/new-croatian-price-transparency-measures"],
  ["Brand", "Cedevita: about the brand", "https://www.cedevita.com/en/about-us"],
  ["Company", "Atlantic Grupa 2025 results", "https://eho.zse.hr/fileadmin/issuers/ATGR/FI-ATGR-0e83c508fcccc0405155885b16910957.pdf"],
  ["Related", "Financial benchmark: Atlantic, Podravka, Kraš", "https://financial-benchmark-chi.vercel.app"],
];
