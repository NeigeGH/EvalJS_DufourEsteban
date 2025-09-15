//Le fichier JS pour la partie Météo

document.addEventListener("DOMContentLoaded", () => {
  AOS.init();
});

//Création de la div info
const cardMeteo = document.querySelector(".cardMeteo");
const btn = cardMeteo.querySelector("button");

const info = document.createElement("div");
info.style.height = "300px";
info.style.width = "200px";
info.style.margin = "16px 0";
info.style.border = "3px solid grey";
info.style.padding = "16px 12px 24px 12px";
cardMeteo.insertBefore(info, btn);

//Fonction addInfo
function addInfo(text) {
  const p = document.createElement("p");
  p.textContent = text;
  info.appendChild(p);
}

//Fonction bouton
function bouton() {
  btn.classList.add("button__cardMeteo");
}

//Events bouton press pour passer la couleur en orange
btn.addEventListener("mousedown", () => {
  btn.style.backgroundColor = "orange";
});
//Event relâchement du clic pour remettre la couleur de base
document.addEventListener("mouseup", () => {
  btn.style.backgroundColor = "";
});

//Requête API météo
btn.addEventListener("click", async () => {
  info.innerHTML = "";
  try {
    const response = await fetch("https://prevision-meteo.ch/services/json/toulouse");
    const data = await response.json();

    addInfo("Condition : " + data.current_condition.condition);
    addInfo("Température actuelle : " + data.current_condition.tmp + "°C");
    addInfo("Température max : " + data.fcst_day_0.tmax + "°C");
    addInfo("Température min : " + data.fcst_day_0.tmin + "°C");
    bouton();
  } catch (err) {
    addInfo("Erreur : impossible de charger la météo.");
    console.error(err);
  }
});