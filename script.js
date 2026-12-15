/* ==========================================================
   1. RÉCUPÉRER LES ÉLÉMENTS HTML
   getElementById cherche une balise grâce à son attribut id.
   document.documentElement correspond à la balise <html>.
   ========================================================== */
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const fontSlider = document.getElementById("font-size");
const fontValue = document.getElementById("font-value");

/* localStorage conserve les préférences entre les pages et les visites.
   try/catch évite une erreur si le navigateur interdit le stockage local. */
function readSetting(key, defaultValue) {
    try {
        return localStorage.getItem(key) ?? defaultValue;
    } catch (error) {
        return defaultValue;
    }
}
function saveSetting(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // Les réglages restent utilisables même sans stockage local.
    }
}

/* ==========================================================
   2. MODE SOMBRE
   classList.toggle ajoute ou retire une classe CSS.
   ========================================================== */
function setTheme(isDark) {
    root.classList.toggle("dark-theme", isDark);
    themeButton.textContent = isDark ? "Mode clair" : "Mode sombre";
    themeButton.setAttribute("aria-pressed", String(isDark));
    saveSetting("swiss-smash-theme", isDark ? "dark" : "light");
}

// Au chargement, on récupère le dernier mode choisi. Par défaut : clair.
setTheme(readSetting("swiss-smash-theme", "light") === "dark");

// Au clic, on inverse le mode actuel.
themeButton.addEventListener("click", function () {
    setTheme(!root.classList.contains("dark-theme"));
});

/* ==========================================================
   3. TAILLE DU TEXTE
   Le slider change la taille de <html>. Les tailles en rem du CSS suivent.
   ========================================================== */
function setFontSize(value) {
    const number = Number(value);
    const size = Number.isFinite(number) ? Math.max(90, Math.min(140, number)) : 100;
    root.style.fontSize = size + "%";
    fontSlider.value = size;
    fontValue.textContent = size + "%";
    saveSetting("swiss-smash-font", String(size));
}

setFontSize(readSetting("swiss-smash-font", "100"));
fontSlider.addEventListener("input", function () {
    setFontSize(fontSlider.value);
});

/* ==========================================================
   4. VIDÉO (UNIQUEMENT SUR LA PAGE D'ACCUEIL)
   Au clic, on remplace la couverture par un lecteur YouTube.
   L'identifiant de la vidéo est défini dans index.html (data-video-id).
   ========================================================== */
const playButton = document.getElementById("play-video");
const videoFrame = document.getElementById("video-frame");

// Sur les autres pages, ces éléments n'existent pas : on vérifie donc leur présence.
if (playButton && videoFrame) {
    playButton.addEventListener("click", function () {
        const videoId = playButton.dataset.videoId;
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1";
        iframe.title = "Bande-annonce de Super Smash Bros. Ultimate";
        iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        videoFrame.replaceChildren(iframe);
        iframe.focus();
    });
}

// =========================================
// INFORMATIONS DES JOUEURS
// L'ordre des joueurs définit leur classement.
// =========================================

const joueurs = [
    { nom: "DEOX6", perso: "Byleth", image: "img/icon/BylethHeadSSBU.png", bio: "" },
    { nom: "NITROTRO", perso: "Bowser", image: "img/icon/BowserHeadSSBU.png", bio: "" },
    { nom: "YUNO", perso: "Pokemon trainer", image: "img/icon/PokemonTrainerHeadSSBU.png", bio: "" },
    { nom: "FARFABOULETTE", perso: "Heros", image: "img/icon/HeroHeadSSBU.png", bio: "" },
    { nom: "HARPER", perso: "Snake", image: "img/icon/SnakeHeadSSBU.png", bio: "" },
    { nom: "PHONKY", perso: "Pac-Man", image: "img/icon/Pac-ManHeadSSBU.png", bio: "" },
    { nom: "ELDEN CROW", perso: "Falco", image: "img/icon/FalcoHeadSSBU.png", bio: "" },
    { nom: "FIREXBOY97", perso: "Ganondorf", image: "img/icon/GanondorfHeadSSBU.png", bio: "" },
    { nom: "GEBJALIA", perso: "Young Link", image: "img/icon/YoungLinkHeadSSBU.png", bio: "" },
    { nom: "MATTHRA", perso: "Mii Brawler", image: "img/icon/MiiBrawlerHeadSSBU.png", bio: "" },
    { nom: "MERANXY", perso: "Inkling", image: "img/icon/InklingHeadSSBU.png", bio: "" },
    { nom: "DAMOCLÈS", perso: "Mewtwo", image: "img/icon/MewtwoHeadSSBU.png", bio: "" },
    { nom: "HERMES_LE_DOG", perso: "Duo duck hunt", image: "img/icon/DuckHuntHeadSSBU.png", bio: "" },
    { nom: "TABAZOX", perso: "Kazuya", image: "img/icon/KazuyaHeadSSBU.png", bio: "" },
    { nom: "NVIM", perso: "Samus", image: "img/icon/SamusHeadSSBU.png", bio: "" }
];

// =========================================
// CRÉATION AUTOMATIQUE DU CLASSEMENT
// =========================================

// Récupère la liste présente dans le HTML
const liste = document.getElementById("ranking-list");

// Vérifie que nous sommes sur la page Ranking
if (liste) {

    joueurs.forEach((joueur, index) => {

        // Création d'une ligne
        const ligne = document.createElement("li");
        ligne.className = "ranking-row";

        // Numéro du classement
        const rang = document.createElement("span");
        rang.className = "ranking-number";
        rang.textContent = index + 1;

        // Nom cliquable du joueur
        const nom = document.createElement("a");
        nom.className = "ranking-name";
        nom.textContent = joueur.nom;

        // Lien vers les informations du joueur
        nom.href = "info-player.html?joueur=" + (index + 1);

        // Conteneur de l'image du personnage
        const icone = document.createElement("span");
        icone.className = "ranking-character";

        // Affiche l'image si elle a été renseignée
        if (joueur.image) {
            const image = document.createElement("img");
            image.src = joueur.image;
            image.alt = joueur.perso;
            icone.appendChild(image);
        } else {
            icone.textContent = "—";
        }

        // Assemble les éléments dans la ligne
        ligne.appendChild(rang);
        ligne.appendChild(nom);
        ligne.appendChild(icone);

        // Ajoute la ligne au classement
        liste.appendChild(ligne);
    });
}

// =========================================
// PAGE D'INFORMATIONS DU JOUEUR
// =========================================

// Vérifie que nous sommes sur info-player.html
if (document.getElementById("player-name")) {

    // Récupère le numéro du joueur dans l'adresse
    const parametres = new URLSearchParams(window.location.search);

    const numero = Number(parametres.get("joueur"));

    // Retrouve le joueur dans le tableau
    const joueur = joueurs[numero - 1];

    // Vérifie que le joueur existe
    if (joueur) {

        document.getElementById("player-name")
            .textContent = joueur.nom;

        document.getElementById("player-rank")
            .textContent = "Classement : #" + numero;

        document.getElementById("player-character")
            .textContent = "Main : " + joueur.perso;

        document.getElementById("player-bio")
            .textContent = joueur.bio;

        // Affiche l'image de son personnage
        if (joueur.image) {
            const image = document.getElementById("player-image");
            image.src = joueur.image;
            image.alt = joueur.perso;
            image.hidden = false;
        }

    } else {

        document.getElementById("player-name")
            .textContent = "Joueur introuvable";

    }
}