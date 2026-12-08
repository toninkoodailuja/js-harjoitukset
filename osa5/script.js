// Ensimmäinen osuma tai null
const otsikko = document.querySelector("#otsikko");
const ohje = document.querySelector(".ohje");
const ensimmainen = document.querySelector("#lista li");

// Kaikki osumat NodeList-kokoelmana
const kohteet = document.querySelectorAll("#lista li");

kohteet.forEach((li) => console.log(li.textContent));

// Tehtävä 1: Otsikko ja ohje
otsikko.textContent = "Viikon ostokset";
ohje.classList.toggle("piilotettu", true); 