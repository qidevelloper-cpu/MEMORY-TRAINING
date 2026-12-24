# Palais de mémoire

Application personnelle d'entraînement à la mémorisation, en français.

- **Séance** : six épreuves d'une minute dans l'esprit de Memory League, et le programme du jour.
- **Cours** : huit cours, 86 leçons avec exemples pas à pas et exercices, dont la méthode Trachtenberg.
- **Longue durée** : la Bible, des textes et des nombres au mot près, avec révisions espacées.
- **Championnat** : huit épreuves au barème de compétition.
- **Progrès** : records, historique, transfert entre comptes.
- **Atelier** : palais, table 00–99, personnages et actions, concentration.

## Installer sur un téléphone

Ouvrir https://qidevelloper-cpu.github.io/MEMORY-TRAINING/ (GitHub Pages doit être actif sur la branche `main`).

- Android : Chrome, menu ⋮, « Installer l'application ».
- iPhone : Safari, Partager, « Sur l'écran d'accueil ».

## Lancer sur un ordinateur

```
python3 -m http.server 8123
```

Puis ouvrir `http://localhost:8123`. Hors de claude.ai, la progression reste dans le navigateur.

## Vérifier

```
python3 -I tools/audit.py
python3 tests/tester.py
```

Règles, architecture et reprise depuis un autre compte : `CLAUDE.md`. Historique : `docs/JOURNAL.md`.

## Crédits

- Photos : [Pexels](https://www.pexels.com/fr-fr/license/), choisies avec le catalogue [pexels-dataset](https://github.com/cj-mills/pexels-dataset).
- Bible : Louis Segond 1910, domaine public, fichiers USFM de [BibleCorps](https://github.com/BibleCorps/FRA-B-LSG1910-PD-UBS).
- Polices : Poppins et Caveat Brush, SIL Open Font License 1.1.
