// Ensimmäinen osuma tai null
const otsikko = document.querySelector("#otsikko");
const ohje = document.querySelector(".ohje");
const ensimmainen = document.querySelector("#lista li");

// Kaikki osumat NodeList-kokoelmana
const kohteet = document.querySelectorAll("#lista li");

// Tehtävä 1: Otsikko ja ohje
otsikko.textContent = "Viikon ostokset";
ohje.classList.toggle("piilotettu", true); 

// Tehtävä 2: Hinnat näkyviin - Aluksi Consoleen
kohteet.forEach((li) => {
    const nimi = li.textContent;
    const hinta = li.dataset.hinta;

    console.log(`${nimi} - ${hinta} €`);
    //lista.textContent(`${nimi} - ${hinta} €`);
});

// Tehtävä 3: Kallein tuote
//kohteet = document.querySelectorAll("#lista li");

