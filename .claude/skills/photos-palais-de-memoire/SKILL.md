---
name: "photos-palais-de-memoire"
description: "Ajouter ou renouveler les photos (objets, visages) de l'appli Palais de mémoire de Daniel, dépôt MEMORY-TRAINING, sans répétition ni doublon."
---

# Photos de Palais de mémoire

Réponds en français, court. Ce projet est séparé de Révision INFAS : ne jamais mélanger les dépôts. Règles de travail : `CLAUDE.md`.

## Source
- Catalogue : `git clone --depth 1 https://github.com/cj-mills/pexels-dataset` (`attributes_df.json` : titre et étiquettes de 110 000 photos).
- Image : `https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop` (le domaine `images.pexels.com` doit être autorisé dans les réglages « Capabilities »). 5 téléchargements à la fois au plus.
- Licence Pexels : usage gratuit, pas de revente ni de banque d'images concurrente, personnes jamais montrées sous un mauvais jour.
- Wikimedia refuse les téléchargements automatiques depuis le serveur : ne pas contourner.

## Étapes
1. Objets : liste « mot anglais : nom français », recherche dans les titres, exclure les titres et étiquettes avec personnes, texte, noir et blanc.
2. Visages : étiquette portrait, un seul homme ou une seule femme, adultes seulement. Détecter le visage avec OpenCV YuNet (modèle dans opencv_zoo), garder un seul visage de face, recadrer dessus.
3. Contrôler chaque photo à l'œil sur des planches numérotées ; écarter sujet flou, nom faux, photo sombre, même personne ou même photo deux fois.
4. Assembler des planches WebP de 12 x 8 cases (256 px) : `objets-N.webp`, jamais deux fois le même nom dans une planche ; `portraits-N.webp`, 48 hommes puis 48 femmes.
5. Mettre à jour `donnees.js` : `IMG` (noms dans l'ordre des cases), `FACE_SHEETS`, `MEN_PER_SHEET`. Le nombre de photos change : les compteurs de vues repartent de zéro, le dire à Daniel.
6. Garder le tirage « le moins vu d'abord » de `app.js` (`drawPhotos`, `markSeen`).

## Contrôles
- Simuler les parties : aucun doublon dans une partie, pas de répétition avant que presque toute la réserve soit passée, deux planches chargées au plus.
- Rejouer les six épreuves au format complet, puis téléphone 390 px, clair et sombre, coupure réseau.
- Conserver les données déjà enregistrées (clé `palais1`).

## Réponse finale
Nombre de photos et de visages, nombre de parties avant répétition, crédits à jour, ce qui reste à faire (GitHub).