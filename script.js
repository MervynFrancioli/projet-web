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

const video = document.getElementById("intro-video");

if (video) {
    video.volume = 0.2;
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
    { nom: "MERANXY", perso: "Inkling", image: "img/icon/InklingHeadSSBU.png", bio: "C'est moi wsh" },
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

// ========================================
// INFORMATIONS DES TOURNOIS
// ========================================

const events = [
    {
        id: "lausanne",
        nom: "Weekl'E-Bou S10 #9",
        date: "Nov 13th, 2026",
        image: "img/Weeklebou.png",

        // Les rencontres du premier tour
        premiersMatchs: [
            ["Nitrotro", "salami"],
            ["Brokeassgwer2042", "Marco_polo"],
            ["Tabazox", "Nana"],
            ["Meranxy", "Sarag"],
            ["Ice-Walker", "Dim0"],
            ["Hikma", "2Demon"],
            ["Perce", "noe"],
            ["Smashkass", "RouXcarnage"],
            ["Yuno", "rekii"],
            ["Parmesan", "Deltar"],
            ["Nvim", "Javos7"],
            ["Hermes_le_dog", "Kitmin"],
            ["Didi", "Funoma"],
            ["Wismas", "NousSommesMercredi"],
            ["Eggdarr", "M. Jus De Pomme"],
            ["Aisu", "it's a-me"]


        ],

        // Les scores des rencontres
        scores: {
            "W1-1": [2, 0],
            "W1-2": [2, 1],
            "W1-3": [2, 0],
            "W1-4": [2, 1],
            "W1-5": [2, 0],
            "W1-6": [2, 1],
            "W1-7": [2, 0],
            "W1-8": [2, 0],
            "W1-9": [2, 0],
            "W1-10": [0, 2],
            "W1-11": [2, 0],
            "W1-12": [2, 0],
            "W1-13": [2, 0],
            "W1-14": [0, 2],
            "W1-15": [2, 0],
            "W1-16": [2, 1],


            "W2-1": [2, 0],
            "W2-2": [2, 1],
            "W2-3": [2, 0],
            "W2-4": [2, 0],
            "W2-5": [0, 2],
            "W2-6": [1, 2],
            "W2-7": [2, 0],
            "W2-8": [2, 0],

            "W3-1": [2, 0],
            "W3-2": [1, 2],
            "W3-3": [1, 2],
            "W3-4": [2, 0],

            "W4-1": [2, 0],
            "W4-2": [2, 1],

            "W5-1": [2, 0],

      

            "L1-1": [0, 2],
            "L1-2": [0, 2],
            "L1-3": [1, 2],
            "L1-4": [1, 2],
            "L1-5": [0, 2],
            "L1-6": [1, 2],
            "L1-7": [2, 0],
            "L1-8": [0, 2],



            "L2-1": [1, 2],
            "L2-2": [1, 2],
            "L2-3": [0, 2],
            "L2-4": [0, 2],
            "L2-5": [0, 2],
            "L2-6": [1, 2],
            "L2-7": [0, 2],
            "L2-8": [2, 1],

            "L3-1": [2, 0],
            "L3-2": [0, 2],
            "L3-3": [2, 1],
            "L3-4": [2, 0],

            "L4-1": [0, 2],
            "L4-2": [2, 0],
            "L4-3": [2, 1],
            "L4-4": [2, 1],

            "L5-1": [0, 2],
            "L5-2": [1, 2],

            "L6-1": [1, 2],
            "L6-2": [1, 2],

            "L7-1": [1, 3],

            "L8-1": [3, 1],
             


            "GF-1": [3, 0]
        }
    },

    {
        id: "geneve",
        nom: "Swiss Dome 2025",
        date: "À définir",
        image: "img/SwissDome.jpg",

        premiersMatchs: [],
        scores: {}
    }
];

// ========================================
// AFFICHAGE DE LA LISTE DES TOURNOIS
// ========================================

const eventsList = document.getElementById("events-list");

if (eventsList) {
    events.forEach(event => {
        const ligne = document.createElement("a");
        ligne.className = "event-row";
        ligne.href = "event-highlight.html?id=" + event.id;

        // image de fond de l'event
        ligne.style.setProperty("--event-image", `url("${event.image}")`);

        const nom = document.createElement("span");
        nom.className = "event-name";
        nom.textContent = event.nom;

        const participants = document.createElement("span");
        participants.className = "event-count";
        participants.textContent = event.premiersMatchs.length * 2 + " - Joueurs";

        ligne.appendChild(nom);
        ligne.appendChild(participants);

        eventsList.appendChild(ligne);
    });
}
// ========================================
// CONSTRUCTION AUTOMATIQUE DU BRACKET
// ========================================

function creerBracket(event) {

    const winners = [];
    const losers = [];
    const finales = [];

    // Crée une référence vers le gagnant d'un match
    function G(match) {
        return {
            match: match,
            type: "gagnant"
        };
    }

    // Crée une référence vers le perdant d'un match
    function P(match) {
        return {
            match: match,
            type: "perdant"
        };
    }

    // Récupère le nom d'un joueur
    function nomJoueur(entree) {

        if (typeof entree === "string") {
            return entree;
        }

        return entree.match[entree.type];
    }

    // Regroupe les joueurs deux par deux
    function formerPaires(joueurs) {

        const paires = [];

        for (let i = 0; i < joueurs.length; i += 2) {

            paires.push([
                joueurs[i],
                joueurs[i + 1]
            ]);
        }

        return paires;
    }

    // Crée tous les matchs d'un round
    function creerRound(titre, code, paires, bracket) {

        const matchs = paires.map((paire, index) => {

            const id = code + "-" + (index + 1);

            const joueurs = paire.map(nomJoueur);

            const score = event.scores[id] || [];

            let gagnant = null;
            let perdant = null;

            // Vérifie que le résultat est utilisable
            if (
                joueurs[0] &&
                joueurs[1] &&
                Number.isInteger(score[0]) &&
                Number.isInteger(score[1]) &&
                score[0] >= 0 &&
                score[1] >= 0 &&
                score[0] !== score[1]
            ) {

                if (score[0] > score[1]) {
                    gagnant = joueurs[0];
                    perdant = joueurs[1];
                } else {
                    gagnant = joueurs[1];
                    perdant = joueurs[0];
                }
            }

            return {
                id: id,
                entrees: paire,
                joueurs: joueurs,
                score: score,
                gagnant: gagnant,
                perdant: perdant
            };
        });

        bracket.push({
            titre: titre,
            matchs: matchs
        });

        return matchs;
    }

    // ====================================
    // WINNERS BRACKET
    // ====================================

    let paires = event.premiersMatchs;
    let numero = 1;

    while (paires.length > 0) {

        const matchs = creerRound(
            paires.length === 1
                ? "Winners Final"
                : "Winners Round " + numero,

            "W" + numero,
            paires,
            winners
        );

        if (matchs.length === 1) {
            break;
        }

        // Les gagnants passent au tour suivant
        paires = formerPaires(matchs.map(G));

        numero++;
    }

    // ====================================
    // LOSERS BRACKET
    // ====================================

    let tour = 1;

    // Les perdants du premier tour winners
    // constituent le premier tour losers
    let survivants = creerRound(
        "Losers Round " + tour,
        "L" + tour,
        formerPaires(winners[0].matchs.map(P)),
        losers
    );

    for (let i = 1; i < winners.length; i++) {

        // Les nouveaux perdants du winners
        const entrants = winners[i].matchs
            .map(P)
            .reverse();

        // Ils affrontent les survivants du losers
        const rencontres = survivants.map((match, j) => [
            G(match),
            entrants[j]
        ]);

        tour++;

        survivants = creerRound(
            i === winners.length - 1
                ? "Losers Final"
                : "Losers Round " + tour,

            "L" + tour,
            rencontres,
            losers
        );

        // Tour intermédiaire du losers
        if (i < winners.length - 1) {

            tour++;

            survivants = creerRound(
                "Losers Round " + tour,
                "L" + tour,
                formerPaires(survivants.map(G)),
                losers
            );
        }
    }

    // ====================================
    // GRANDE FINALE
    // ====================================

    const dernierW = winners[winners.length - 1].matchs[0];
    const dernierL = survivants[0];

    const finale = creerRound(
        "Grand Final",
        "GF",
        [[G(dernierW), G(dernierL)]],
        finales
    )[0];

    // Si le joueur du losers gagne la finale,
    // une deuxième finale est nécessaire.

    if (
        finale.gagnant &&
        finale.gagnant === finale.joueurs[1]
    ) {
        creerRound(
            "Grand Final Reset",
            "RESET",
            [[G(dernierW), G(dernierL)]],
            finales
        );
    }

    return { winners, losers, finales };
}

// ========================================
// AFFICHAGE GRAPHIQUE DES BRACKETS
// ========================================

function afficherBracket(rounds, id) {

    const conteneur = document.getElementById(id);

    // Création d'une colonne par round
    rounds.forEach(round => {

        const colonne = document.createElement("div");
        colonne.className = "bracket-round";

        const titre = document.createElement("h3");
        titre.textContent = round.titre;

        colonne.appendChild(titre);

        const rencontres = document.createElement("div");
        rencontres.className = "bracket-matches";

        round.matchs.forEach(match => {

            const bloc = document.createElement("div");
            bloc.className = "bracket-match";

            // Identifiant du match
            const reference = document.createElement("small");
            reference.textContent = match.id;

            bloc.appendChild(reference);

            // Création des deux lignes de joueurs
            for (let i = 0; i < 2; i++) {

                const ligne = document.createElement("div");
                ligne.className = "bracket-player";

                const nom = document.createElement("span");
                nom.textContent = match.joueurs[i] || "À déterminer";

                const score = document.createElement("span");
                score.className = "bracket-score";

                score.textContent =
                    match.joueurs.every(Boolean)
                        ? (match.score[i] ?? "-")
                        : "-";

                // Couleur spéciale pour le gagnant
                if (
                    match.gagnant &&
                    match.joueurs[i] === match.gagnant
                ) {
                    ligne.classList.add("match-winner");
                }

                ligne.appendChild(nom);
                ligne.appendChild(score);
                bloc.appendChild(ligne);
            }

            rencontres.appendChild(bloc);
        });

        colonne.appendChild(rencontres);
        conteneur.appendChild(colonne);
    });
}

// ========================================
// PAGE EVENT HIGHLIGHT
// ========================================

if (document.getElementById("event-name")) {

    const parametres = new URLSearchParams(
        window.location.search
    );

    const id = parametres.get("id");

    const event = events.find(e => e.id === id);

    if (event) {

        document.getElementById("event-name")
            .textContent = event.nom;

        document.getElementById("event-info")
            .textContent = event.date + " — " +
            event.premiersMatchs.length * 2 + " joueurs";

        const nombre = event.premiersMatchs.length * 2;

        // Vérifie que le nombre de joueurs est compatible
        if ([4, 8, 16, 32, 64].includes(nombre)) {

            const bracket = creerBracket(event);

            afficherBracket(
                bracket.winners,
                "winners-bracket"
            );

            afficherBracket(
                bracket.losers,
                "losers-bracket"
            );

            afficherBracket(
                bracket.finales,
                "grand-final"
            );

        } else {

            document.getElementById("event-info")
                .textContent += " — Bracket à compléter.";
        }

    } else {

        document.getElementById("event-name")
            .textContent = "Tournoi introuvable";
    }
}
// ========================================
// DARK PATTERN - RANKING
// ========================================

const popup = document.getElementById("ranking-popup");
const popupYes = document.getElementById("popup-yes");
const popupNo = document.getElementById("popup-no");
const question = document.getElementById("popup-question");

// Vérifie que la pop-up existe sur cette page
if (popup) {

    // Ouvre automatiquement la fenêtre
    popup.showModal();

    // Fonction permettant de répondre
    function repondre(message) {

        // Remplace la question par la réponse
        question.textContent = message;

        // Cache les deux boutons
        popupYes.style.display = "none";
        popupNo.style.display = "none";

        // Ferme la fenêtre après 1,2 seconde
        setTimeout(() => {
            popup.close();
        }, 1200);
    }

    // Si l'utilisateur clique sur OUI
    popupYes.addEventListener("click", () => {
        repondre("Parfait !");
    });

    // Si l'utilisateur clique sur NON
    popupNo.addEventListener("click", () => {
        repondre("Dommage...");
    });
}