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
