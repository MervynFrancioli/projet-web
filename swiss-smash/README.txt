SWISS SMASH — MODE D'EMPLOI
==========================

1. Décompresse le ZIP et ouvre le dossier swiss-smash dans VS Code
   (Fichier > Ouvrir le dossier).
2. Ouvre index.html dans ton navigateur pour voir le site.
   Pour une navigation et un stockage des réglages plus fiables,
   utilise un serveur local : extension Live Server de VS Code,
   ou commande python -m http.server 8000 depuis ce dossier puis
   http://localhost:8000 dans ton navigateur.
3. Modifie les fichiers HTML, CSS et JS. Enregistre puis actualise.

FICHIERS
index.html                 Accueil (texte et bande-annonce)
ranking.html               Classement (liens uniquement)
info-player.html           Fiche joueur (vide)
player-of-the-month.html   Joueur du mois (vide)
characters.html            Personnages (vide)
events.html                Événements (lien uniquement)
event-highlight.html       Fiche événement (vide)
rules.html                 Règles (vide)
style.css                  Apparence commune des pages
script.js                  Mode sombre, taille du texte, lecteur vidéo

Pour changer une couleur : modifie les variables au début de style.css.
Pour ajouter du contenu : repère le commentaire PAGE VIDE dans le HTML.
Pour changer le menu ou le footer partout : reporte la modification
sur les huit fichiers HTML. C'est volontairement simple, sans framework.
Pour changer la vidéo : dans index.html, modifie data-video-id et le lien
YouTube en dessous. La vidéo officielle utilisée est la bande-annonce de
présentation « Everyone is here! » (Super Smash Bros., juin 2018),
https://www.youtube.com/watch?v=EXnbMp1yr1k.
Le lecteur nécessite Internet et peut être bloqué par YouTube selon le
navigateur, notamment en ouvrant le fichier directement. Le lien externe
reste disponible. Aucune vidéo n'est stockée dans le ZIP.

Le logo CSS et les couleurs sont provisoires et modifiables.
Aucun classement ni aucune statistique de joueurs n'a été inventé.
