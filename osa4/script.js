const tuotteet = [
  { nimi: "Kahvi", hinta: 3.5, kategoria: "juomat" },
  { nimi: "Tee", hinta: 2.9, kategoria: "juomat" },
  { nimi: "Vesi", hinta: 0.0, kategoria: "juomat" },
  { nimi: "Pulla", hinta: 2.5, kategoria: "leivonnaiset" },
  { nimi: "Croissant", hinta: 3.2, kategoria: "leivonnaiset" },
  { nimi: "Munkki", hinta: 1.5, kategoria: "leivonnaiset" },
  { nimi: "Kauraleipä", hinta: 1.0, kategoria: "leivät" },
  { nimi: "Ruispala", hinta: 0.85, kategoria: "leivät" },
];

//console.log(tuotteet.length);   // 4
//console.log(tuotteet[0].nimi);  // Kahvi
//console.log(tuotteet.at(-1));   // viimeinen alkio
//
// Tehtävä 1: Nimilista
// Testaa toimiiko - Selaimessa F12 | Console
const nimet = tuotteet.map((t) => t.nimi);
console.log(nimet.join(", "));

// Tehtävä 2: Hintasuodatin
function edullisemmat(raja){
  const halvat = tuotteet.filter((t) => t.hinta < raja);
  return halvat;
}
console.table(edullisemmat(3));

// Tehtävä 3: Keskihinta
const summa = tuotteet.reduce((yht, t) => yht + t.hinta, 0);
console.log(summa.toFixed(2));
// Keskihinta summasta lasketaan seuraavaksi

// Tehtävä 4: Järjestys - alku
const hinnanMukaan = tuotteet.toSorted((a, b) => a.hinta - b.hinta);

// Tehtävä 5: Kategoriat
const ryhmat = Object.groupBy(tuotteet, (t) => t.kategoria);
console.table(ryhmat);

// Tehtävä 6: Hinnankorotus
const kaikki = [...tuotteet, {}];

const korotetut = kaikki.map((t) => ({
    ...t,
    hinta: t.hinta * 1.1
}));

console.table(korotetut);