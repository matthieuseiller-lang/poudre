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

- **Le meilleur plan** : en haut de l'accueil, la station et le jour à viser dans les 7 jours, avec la raison et la fiabilité.
- **Mes sorties** : la neige attendue d'ici l'arrivée, puis une ligne par jour de séjour.
- **Comparer mes stations** : le total sur 7 jours, ou un jour précis avec une note (Excellent, Bon, Moyen, Décevant).
- **Fiche station** : le meilleur jour, trois chiffres clés, puis une ligne par jour. Un toucher ouvre le détail (altitudes, vent, soleil, incertitude). La semaine suivante, les graphiques et les réglages sont repliés.
- **Ajout de stations** : 32 stations prêtes à l'emploi ou n'importe quel lieu via la recherche. Altitudes modifiables dans chaque fiche.
- Les choix et les dernières prévisions restent enregistrés sur l'appareil.

## Données et calcul

- Prévisions : [Open-Meteo](https://open-meteo.com/), qui choisit pour chaque lieu le meilleur modèle disponible (Météo-France AROME et ARPEGE, DWD ICON, ECMWF, NOAA GFS). Gratuit et sans clé pour un usage non commercial. L'app fait un seul appel groupé pour toutes les stations, au plus toutes les 30 minutes.
- Neige par altitude : la limite pluie-neige est placée 300 m sous l'isotherme 0 °C ; au-dessus, les précipitations tombent en neige, en dessous en pluie, avec une transition sur 300 m. 1 mm d'eau donne de 0,7 à 1,6 cm de neige selon la température.
- Fourchettes : 51 scénarios du modèle d'ensemble ECMWF (API Ensemble d'Open-Meteo), convertis en neige avec la limite pluie-neige du jour ; l'app affiche l'intervalle où tombent 8 scénarios sur 10.
- Températures : de 9 h à 17 h. Au-delà de 7 jours, valeur centrale des 51 scénarios ECMWF, avec la fourchette dans le détail du jour.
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
