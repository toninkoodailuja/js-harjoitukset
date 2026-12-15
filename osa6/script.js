const nappi = document.querySelector("#nappi");
const laskuri = document.querySelector("#laskuri");
let klikkaukset = 0;

nappi.addEventListener("click", () => {
  klikkaukset++;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

// Tehtävä 1: Laskuri

// Tähän kaksi kuuntelijaa samalla logiikalla. esim.
// nollaa.addEventListener ...

miinus.addEventListener("click", () => {
  if(klikkaukset>=1) klikkaukset--;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

nollaa.addEventListener("click", () => {
  laskuri.textContent = `Klikkauksia: ${0}`;
});

// Tehtävä 2: Merkkilaskuri

let marks=0;
syote.addEventListener("keyup", function () {
    marks = syote.value.length;
    if(marks>50)
      {
         syote.classList.add("yli50");
         console.log("Yli 50");
      } 
    else console.log("Alle 50");
});

// Vielä JS ja CSS siten, että teksti muuttuu red, kun merkkejä yli 50 ja
// tekstikenttä, jonka alla lukee 0 / 50 merkkiä. Päivitä teksti jokaisella näppäilyllä. 