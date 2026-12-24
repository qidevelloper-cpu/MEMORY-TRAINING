# Palais de mémoire

Application d'entraînement quotidien à la mémorisation, en français, dans l'esprit de Memory League.

## Contenu

- Six épreuves : images, chiffres, cartes, mots, prénoms, prénoms du monde. Une minute pour mémoriser, quatre pour restituer.
- Dix niveaux par épreuve, records, série de jours, historique.
- Duels contre un adversaire simulé.
- Atelier : palais de mémoire personnels et table de rappel 00-99.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page |
| `style.css` | Apparence, thèmes clair et sombre |
| `donnees.js` | Noms des photos, mots, prénoms, épreuves |
| `app.js` | Logique de l'application |
| `objets-1.webp`, `objets-2.webp`, `portraits.webp` | Planches de photos (12 x 8 cases) |
| `tests/` | Tests Playwright des six épreuves et de l'affichage sur téléphone |

## Lancer sur un ordinateur

Servir le dossier (par exemple avec `python3 -m http.server 8123`), puis ouvrir `http://localhost:8123`.
Hors de claude.ai, la progression reste dans le navigateur de l'appareil.

## Crédits des photos

- Portraits : [inter-faces](https://github.com/cjdowner/interfaces), CC0.
- Objets : [Pexels](https://www.pexels.com/fr-fr/license/), licence Pexels ; huit photos d'Unsplash via Wikimedia Commons, domaine public ou CC0.
