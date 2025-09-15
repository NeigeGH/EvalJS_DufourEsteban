const usersHuman = [{
        type: "humain",
        name: "John Doe",
        email: "j.smith@gmail.com",
        age: 25,
        avatar : './img/john.png',
        icon : './img/john_icon.png',
        latitude : 43.604429,
        longitude : 1.443812
    },
    {
        type: "humain",
        name: "Jane Smith",
        email: "ja.doe@sfr.fr",
        age: 5,
        avatar : './img/jane.png',
        icon : './img/jane_icon.png',
        latitude : 43.60792, 
        longitude : 1.44133
    },
    {
        type: "humain",
        name: "Le Vénérable",
        email: "levy@gmail.com",
        age: 500,
        avatar : './img/venerable.png',
        icon : './img/venerable_icon.png',
        latitude : 43.60053,
        longitude : 1.44590
    }
];

const usersPet = [{
        type: "animal de compagnie",
        espece: "chien",
        name: "Rox",
        age: 7,
        propriétaire: "John Doe",
        avatar : './img/chien.png',
        icon : './img/chien_icon.png',
        latitude : 43.60377,
        longitude : 1.43583
    },
    {
        type: "animal de compagnie",
        espece: "renard",
        name: "Roukie",
        age: 300,
        propriétaire: "Le Vénérable",
        avatar : './img/renard.jpg',
        icon : './img/renard_icon.png',
        latitude : 43.59602,
        longitude : 1.43692
    }
];

const usersXeno = [{
        type: "Xeno",
        espece: "Krogan",
        name: "Wrex",
        menace: "Rouge",
        age: 45,
        avatar : './img/wrex.png',
        icon : './img/wrex_icon.png',
        latitude : 43.59555,
        longitude : 1.45257
    },
    {
        type: "Xeno",
        espece: "Turien",
        name: "Garrus",
        menace: "Vert",
        age: 35,
        avatar : './img/garrus.png',
        icon : './img/garrus_icon.png',
        latitude : 43.61108,
        longitude : 1.45539
    },
    {
        type: "Xeno",
        espece: "Asari",
        name: "Liara",
        menace: "ULTRA Rouge",
        age: 25,
        avatar : './img/liara.png',
        icon : './img/liara_icon.png',
        latitude : 43.61183,
        longitude :  1.43222
    }
];

//Fusion des tableaux
const tabData = [];
[usersHuman, usersPet, usersXeno].forEach(arr => tabData.push(arr));

//function pour créer les cards
function cardHuman(obj) {
  const article = document.createElement("article");
  const h2 = document.createElement("h2");
  const img = document.createElement("img");
  const p = document.createElement("p");

  h2.textContent = obj.name;
  img.src = obj.avatar;
  img.alt = "Portrait de : " + obj.name;
  p.textContent = `${obj.age} ans - ${obj.email}`;

  article.append(h2, img, p);
  article.classList.add("card");

  return article;
}

function cardPet(obj) {
  const article = document.createElement("article");
  const h2 = document.createElement("h2");
  const img = document.createElement("img");
  const p = document.createElement("p");

  h2.textContent = obj.name;
  img.src = obj.avatar;
  img.alt = "Portrait de : " + obj.name;
  p.textContent = `${obj.age} ans - ${obj.espece} - Propriétaire : ${obj.propriétaire}`;

  article.append(h2, img, p);
  article.classList.add("card");

  return article;
}

function cardXeno(obj) {
  const article = document.createElement("article");
  const h2 = document.createElement("h2");
  const img = document.createElement("img");
  const p = document.createElement("p");

  h2.textContent = obj.name;
  img.src = obj.avatar;
  img.alt = "Portrait de : " + obj.name;
  p.textContent = `${obj.age} ans - ${obj.espece} - Menace : ${obj.menace}`;

  article.append(h2, img, p);
  article.classList.add("card");

  return article;
}

//function pour les profils
function profil(tab) {
  const cardList = [];

  tab.forEach(obj => {
    if (obj.type === "humain") {
      cardList.push(cardHuman(obj));
    } else if (obj.type === "animal de compagnie") {
      cardList.push(cardPet(obj));
    } else if (obj.type === "Xeno") {
      cardList.push(cardXeno(obj));
    } else {
      console.error("Type de Profil non Existant", obj);
    }
  });

  return cardList;
}

function profilAll(bigTab) {
  const profils = document.querySelector(".profils");

  bigTab.forEach(smallTab => {
    const cardTab = profil(smallTab);
    cardTab.forEach(card => profils.appendChild(card));
  });
}

profilAll(tabData);

//On Initialise la map
const map = L.map("map").setView([43.604429, 1.443812], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
}).addTo(map);

//Fonction pour créer les markers
function markerProfil(obj) {
  const ICON = L.icon({
    iconUrl: obj.icon,
    iconSize: [50, 83],
    iconAnchor: [25, 83]
  });

  L.marker([obj.latitude, obj.longitude], { icon: ICON })
    .addTo(map)
    .bindPopup(`<b>${obj.name}</b><br>${obj.type}`);
}

//Placement des markers pour les profils
tabData.forEach(smallTab => {
  smallTab.forEach(user => {
    markerProfil(user);
  });
});