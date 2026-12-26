# Popote

Nos menus de la semaine, avec la liste de courses qui se remplit toute seule.

- 1054 recettes originales, classées par envie (street food, végétarien, plein de légumes…) par type de plat, par cuisine et par saison.
- Recherche tolérante : mots incomplets, fautes de frappe et mots écrits comme ils s'entendent.
- Repas écrit à la main : « steak haché frites » ajoute les steaks et les frites à la liste de courses, sans recette.
- Une semaine réglable, à remplir soi-même ou à faire proposer.
- Une liste de courses rangée par rayon, dans l'ordre du parcours en magasin, avec les produits récurrents et les cartes de fidélité.
- Les menus de la semaine en affiche PDF, à envoyer ou à imprimer.
- Un partage entre deux téléphones par Firebase Realtime Database.

Aucune donnée personnelle n'est dans ce dépôt : les menus, listes et cartes restent sur les téléphones et dans la base Firebase du foyer.

Ajouter une recette du foyer : dans l'appli, onglet « Recettes », « Créer une recette ».

Ajouter une recette à la base commune : une ligne dans `js/recettes.js` (le format est expliqué en haut du fichier), avec les ingrédients de `js/ingredients.js`.

Bibliothèques embarquées dans `lib/` : ZXing (Apache 2.0), JsBarcode (MIT), qrcode-generator (MIT). Polices : Bricolage Grotesque et Instrument Sans (OFL).
