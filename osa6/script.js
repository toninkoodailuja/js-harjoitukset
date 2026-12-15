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


// Tehtävä 3: Teemanvaihto - Katso myös HTML ja CSS
const teemaNappi = document.querySelector("#teemaNappi");

teemaNappi.addEventListener("click", () => {
  document.body.classList.toggle("tumma");
});

// Tehtävä 4: Valittu hedelmä

const lista = document.getElementById("lista");

lista.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    lista.querySelectorAll("li").forEach(li => {
      li.classList.remove("valittu");
    });

    e.target.classList.add("valittu");

    let p = document.getElementById("tulos");

    if (!p) {
      p = document.createElement("p");
      p.id = "tulos";
      lista.after(p);
    }

    p.textContent = e.target.textContent;
  }
});

// Tehtävä 5

const h1 = document.querySelector("h1");
let size = 40;

document.addEventListener("keydown", (event) => {
  if (event.key === "-") {
        size -= 2;
        h1.style.fontSize = `${size}px`;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "+") {
        size += 2;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "0") {
        size === 40;
  }
});