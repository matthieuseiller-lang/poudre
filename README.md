# Poudre

Web app de suivi des chutes de neige et des prévisions dans les stations de ski, à trois altitudes par station (village, mi-station, sommet). Installable sur téléphone, utilisable hors ligne avec les dernières prévisions reçues.

## Mettre en ligne (gratuit)

L'app est un site statique : il suffit de servir le dossier en https.

**GitHub Pages**
1. Crée un dépôt (public, ou privé avec un plan qui autorise Pages) et pousse les fichiers de ce dossier à la racine.
2. Settings > Pages > Build and deployment > Deploy from a branch > `main` / `root`.
3. L'URL apparaît au bout d'une minute : `https://<ton-compte>.github.io/<depot>/`.

**Netlify**
Ouvre https://app.netlify.com/drop, connecte-toi et glisse le dossier `poudre`.

**Vercel**
Dans le dossier : `npx vercel --prod`.

## L'installer sur le téléphone

- iPhone : ouvre l'URL dans Safari, bouton Partager, puis « Sur l'écran d'accueil ».
- Android : ouvre l'URL dans Chrome, menu, puis « Installer l'application ».

## Ce que fait l'app

- **Mes stations** : neige prévue sur 7 jours, neige tombée sur 7 jours, neige au sol, limite pluie-neige, et une alerte quand ça vaut le coup (poudreuse à venir, grand beau après une chute). Tri par neige prévue, tombée ou au sol.
- **Mes sorties** : planifie tes dates et ta station. Chaque sortie affiche la neige fraîche attendue d'ici ton arrivée, la météo jour par jour du séjour (neige, températures, rafales, limite pluie-neige), un verdict (poudreuse, grand beau, pluie, vent) et la fiabilité selon l'échéance. Au-delà de 15 jours, l'app indique la date à partir de laquelle les prévisions seront disponibles. Les jours de sortie sont aussi signalés dans la fiche de la station.
- **Fiche station** : graphique jour par jour (7 jours passés, 14 jours de prévision), les 72 prochaines heures avec la limite pluie-neige face aux altitudes de la station, et un tableau détaillé (neige aux trois altitudes, températures, rafales, soleil).
- **Ajout de stations** : 32 stations prêtes à l'emploi (Alpes, Pyrénées, Suisse, Italie, Scandinavie) ou n'importe quel lieu via la recherche. Altitudes modifiables dans la fiche de chaque station.
- Les choix (stations, sorties, altitude, tri) et les dernières prévisions restent enregistrés sur l'appareil.

## Données et calcul

- Prévisions : [Open-Meteo](https://open-meteo.com/), qui choisit pour chaque lieu le meilleur modèle disponible (Météo-France AROME et ARPEGE, DWD ICON, ECMWF, NOAA GFS). Gratuit et sans clé pour un usage non commercial. L'app fait un seul appel groupé pour toutes les stations, au plus toutes les 30 minutes.
- Neige par altitude : la limite pluie-neige est placée 300 m sous l'isotherme 0 °C ; au-dessus, les précipitations tombent en neige, en dessous en pluie, avec une transition sur 300 m. 1 mm d'eau donne de 0,7 à 1,6 cm de neige selon la température.
- Neige au sol : valeur du modèle sur sa maille. En montagne, elle est souvent inférieure aux hauteurs annoncées par les stations, qui ne sont disponibles dans aucune API gratuite.
- Un usage commercial (app publique monétisée, client) demande un abonnement Open-Meteo.

## Fichiers

- `index.html` : toute l'app (interface, calculs, graphiques).
- `manifest.webmanifest`, icônes : installation sur l'écran d'accueil.
- `sw.js` : ouverture hors ligne.

## Personnaliser

- Stations prêtes à l'emploi : tableau `PRESETS` en haut du script de `index.html` (nom, lieu, latitude, longitude, altitude village, altitude sommet).
- Stations affichées au premier lancement : tableau `DEF`.
- Après une modification, passe `V` à `poudre-v2` dans `sw.js` pour vider l'ancien cache des téléphones déjà installés.
