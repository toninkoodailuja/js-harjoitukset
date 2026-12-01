const tuotteet = [
  { nimi: "Kahvi", hinta: 3.5, kategoria: "juomat" },
  { nimi: "Tee", hinta: 2.9, kategoria: "juomat" },
  { nimi: "Vesi", hinta: 0.0, kategoria: "juomat" },
  { nimi: "Pulla", hinta: 2.5, kategoria: "leivonnaiset" },
  { nimi: "Croissant", hinta: 3.2, kategoria: "leivonnaiset" },
  { nimi: "Munkki", hinta: 1.5, kategoria: "leivonnaiset" },
  { nimi: "Kauraleipä", hinta: 1.0, kategoria: "leivonnaiset" },
];

//console.log(tuotteet.length);   // 4
//console.log(tuotteet[0].nimi);  // Kahvi
//console.log(tuotteet.at(-1));   // viimeinen alkio

// Tehtävä 1: Nimilista
const nimet = tuotteet.map((t) => t.nimi);
console.log(nimet.join(", "));