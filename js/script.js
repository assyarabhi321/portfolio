const body = document.querySelector("body");
const bouton = document.querySelector(".btn-mode");
let modeClair = false;

function basculer() {
  body.classList.toggle("clair");
  if (modeClair === false) {
    modeClair = true;
    bouton.textContent = "Mode sombre";
  } else {
    modeClair = false;
    bouton.textContent = "Mode clair";
  }
}

bouton.addEventListener("click", basculer);

function saluer(heure) {
  if (heure < 12) {
    return "Bonjour";
  } else if (heure < 18) {
    return "Bon après-midi";
  }
  return "Bonsoir";
}

const salutation = document.querySelector("#salutation");
if (salutation !== null) {
  const heure = new Date().getHours();
  salutation.textContent = `${saluer(heure)}, je suis`;
}

// chaque projet : son id et sa catégorie
const projets = [
  ["vocalmed", "ia"],
  ["super-pang", "c"],
  ["ece-heroes", "c"],
  ["ece-hero", "elec"],
  ["bip-bip", "elec"],
  ["parachute", "python"],
  ["rlc", "python"],
  ["docker", "linux"],
];

const filtres = [
  ["#filtre-tous", "tous"],
  ["#filtre-ia", "ia"],
  ["#filtre-c", "c"],
  ["#filtre-elec", "elec"],
  ["#filtre-python", "python"],
  ["#filtre-linux", "linux"],
];

function afficher(categorie) {
  for (const projet of projets) {
    const carte = document.querySelector(`#${projet[0]}`);
    if (categorie === "tous" || projet[1] === categorie) {
      carte.classList.remove("cache");
    } else {
      carte.classList.add("cache");
    }
  }
}

const titre = document.querySelector("#titre-projets");
if (titre !== null) {
  titre.textContent = `Mes projets (${projets.length})`;

  // clic sur un projet : afficher ou cacher le détail
  for (const projet of projets) {
    const carte = document.querySelector(`#${projet[0]}`);
    carte.addEventListener("click", function () {
      carte.classList.toggle("ouvert");
    });
  }

  // filtre par catégorie
  for (const filtre of filtres) {
    const boutonFiltre = document.querySelector(filtre[0]);
    boutonFiltre.addEventListener("click", function () {
      afficher(filtre[1]);
      for (const autre of filtres) {
        document.querySelector(autre[0]).classList.remove("actif");
      }
      boutonFiltre.classList.add("actif");
    });
  }
}
