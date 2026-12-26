const box = document.getElementById("phrase-box");
const INTERVAL_MS = 5000;

let phrases = [];
let index = 0;

async function chargerPhrases() {
  try {
    const response = await fetch("./infolist.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    phrases = Array.isArray(data.phrases) ? data.phrases : [];

    if (phrases.length === 0) {
      box.textContent = "Aucune phrase disponible.";
      return;
    }

    afficherPhrase(phrases[0]);

    if (phrases.length > 1) {
      setInterval(() => {
        index = (index + 1) % phrases.length;
        afficherPhrase(phrases[index]);
      }, INTERVAL_MS);
    }
  } catch (err) {
    console.error("Erreur de chargement JSON :", err);
    box.textContent = "Impossible de charger les phrases.";
  }
}

function afficherPhrase(texte) {
  box.classList.add("fade");
  setTimeout(() => {
    box.textContent = texte;
    box.classList.remove("fade");
  }, 200);
}

chargerPhrases();