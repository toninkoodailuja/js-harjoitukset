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

// Tehtävä 2: Merkkilaskuri

textField.addEventListener("keyup", function () {
    marks.textContent = textField.value.length;
});

// Vielä JS ja CSS siten, että teksti muuttuu red, kun merkkejä yli 50