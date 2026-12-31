# Memory Training

Nom choisi par Daniel le 24/12/2026 (avant : « Palais de mémoire »). Les identifiants internes gardent `palais` : clé `palais1`, caches, UID du calendrier. Les changer perdrait la progression.

Appli personnelle de Daniel pour s'entraîner chaque jour à la mémorisation. Trois buts : longues suites de chiffres, toute la Bible à long terme, compétition internationale. Réponds-lui en français, avec des mots simples et des phrases courtes.

Ce dépôt est la seule source de vérité. Plusieurs comptes Claude y travaillent à tour de rôle, sans se transmettre de conversation ni de zip.

## Commencer (toujours)

1. `git pull --ff-only`
2. `python3 -I tools/audit.py` : montre ce qui a été ajouté depuis le journal, et les défauts.
3. Lire `docs/JOURNAL.md` : état, décisions, à faire. Lire `docs/LIVRES.md` si la demande touche à la méthode.
4. Si des commits ne sont pas expliqués dans le journal, lire leur `git diff` avant de coder.
5. `python3 tools/cahier.py docs/CAHIER-DE-CHARGE.xlsx liste` : les tâches de Daniel. Ajouter chaque nouvelle demande (« En cours »).
6. Demander à Daniel quels skills activer (choix multiple, conseillés en premier), sauf s'il l'a déjà dit pour ce travail.

## Finir (toujours)

1. `npx --yes prettier@3.3.3 --write --print-width 110 *.js *.html style.css` (sauf `donnees-bible.js`), puis `python3 -I tools/version.py` : sans lui, le téléphone ne voit pas la mise à jour.
2. `python3 -I tools/audit.py` : 0 bloquant.
3. `python3 tests/tester.py` : tous les tests passent. Ajouter un test pour chaque nouveauté.
4. Compléter `docs/JOURNAL.md` : ce qui a changé, pourquoi, ce qui reste. Le mettre dans le même commit.
5. Cahier de charge : `statut N "Fait" --preuve …` seulement pour ce qui est testé et en ligne ; « À vérifier » si Daniel doit confirmer. L'envoyer à Daniel.
6. `git pull --rebase` puis `git push`. Jamais de `--force`. En cas de conflit, garder le travail des deux côtés.

Daniel a demandé que le travail arrive dans ce dépôt : une demande de modification vaut accord pour le commit et le push sur `main`.

## Publier

L'appli tourne comme artifact claude.ai (page + base de données par utilisateur). Seul le compte propriétaire de l'artifact peut le mettre à jour ; l'adresse et la version sont dans le journal.

- Compte propriétaire : publier les fichiers changés par-dessus l'artifact existant, puis noter la nouvelle version dans le journal.
- Autre compte : pousser le code, écrire « à publier » dans le journal. S'il veut l'appli chez lui, créer un artifact séparé avec les capacités `db` et `user`, et noter son adresse aussi. La progression passe d'un compte à l'autre avec Progrès, « Emporter ma progression ».

À publier : `index.html`, `style.css`, `manifest.json`, tous les `*.js` sauf `sw.js` (les `diapos/` déjà publiées restent), `*.webp`, `bible/*.json`, `polices/*.woff2`, `icones/*.png`. Pas `docs`, `tests`, `tools`.

Version installable : GitHub Pages sert la branche `main` à https://qidevelloper-cpu.github.io/MEMORY-TRAINING/. Un push sur `main` met à jour le téléphone. Il n'y a pas de compte dans cette version : la progression reste sur l'appareil. L'adresse `github.io` est partagée avec les autres sites du compte GitHub : clés et caches doivent garder leur préfixe (`palais`).

## Architecture

Pages statiques, sans bibliothèque ni compilation. Les scripts partagent les mêmes variables globales ; l'ordre de chargement dans `index.html` compte.

| Fichier | Rôle |
|---|---|
| `donnees.js` | Noms des photos, mots, prénoms, réglages des six épreuves (`D`) |
| `donnees-bible.js`, `bible/` | Louis Segond 1910, produits par `tools/bible.py` ; ne pas modifier à la main |
| `app.js` | État `S`, sauvegarde, fusion, six épreuves d'une minute (`g`), duel (`M`), progrès, `act` |
| `longue-duree.js` | Bible, textes, π : apprentissage, révisions espacées, contrôle au mot près (`LS`) |
| `championnat.js` | Huit épreuves au barème de compétition (`CH`, `C`) |
| `atelier.js` | Palais, table 00–99, personnages et actions, cartes, concentration |
| `cours-trachtenberg.js` | Leçons de la méthode Trachtenberg ; `gen` tire les nombres, `run` calcule toutes les étapes |
| `cours-memoire.js` | Leçons de mémoire, chiffres, révision et compétition |
| `cours-pratique.js` | Leçons : quotidien, lecture et étude, calcul mental |
| `cours.js` | Liste des cours, lecture, exemple pas à pas, questions, révision des leçons (`COURSES`, `LE`) |
| `cours-soins-*.js` | 91 fiches infirmières (os, articulations, muscles, digestif, nerfs), écrites avec nos mots ; format en tête de `cours-soins-os.js` |
| `soins-schemas.js`, `soins-questions.js` | Schémas muets dessinés pour l'appli ; cours (`SOINS`), fabrication des questions et séries |
| `soins.js` | Pages des soins infirmiers, séries, récitation, examen blanc (`SI`) |
| `soins-programmes.js` | Dix programmes infirmiers (`NURSE_PLANS`), `todayTasks()` pour l'accueil, calendrier |
| `soins-defis.js` | Compétition sur les cours : cinq épreuves chronométrées, niveaux, points, tournoi (`DEFIS`, `SD`) ; journal `d: "sd…"`, points dans `p` |
| `soins-diapos.js`, `coffre/`, `tools/diapos.py` | Diapos dans chaque fiche (`SL`), paquets chiffrés, fabrication |
| `francais-outils.js` | Écriture courte des leçons de français (`lecon`), comparaison stricte (`frSame`), conjugaison calculée (`conjugate`, `verbQuestion`) |
| `cours-francais-*.js`, `francais-banques.js` | 151 leçons (orthographe, grammaire, conjugaison, vocabulaire et style) ; mots, phrases et paires des épreuves |
| `francais-expert.js`, `francais-objectif.js` | Chasse aux fautes, grandes dictées (`FG`), examen de cent points, page des six preuves (`frGoals`) |
| `docs/couverture-francais.tsv`, `docs/exercices-francais.tsv`, `tools/couverture.py` | Chaque chapitre des livres face aux leçons ; fabrique `docs/COUVERTURE-FRANCAIS.xlsx` |
| `francais.js`, `francais-epreuves.js` | Page Français, questions mêlées, test, dictée, séance intense (`FQ`, `FM`) ; cinq épreuves d'une minute (`FR_GAMES`, `FE`), journal `d: "fr…"` |
| `francais-programme.js` | Quatre programmes (`FR_PLANS`), tâches du jour, calendrier ; choix dans `pref.v.fr` |
| `figures-donnees.js`, `figures-donnees2.js` | 148 fiches de figures de style (`FIGURES`), format en tête du premier fichier ; `x` = figures trop voisines, jamais en mauvaise réponse |
| `figures-cours.js` | Pièges (`PIEGES`), mauvaises réponses (`figLures`), 28 leçons fabriquées depuis les fiches (`FIGURE_LESSONS`, cours `fs`) |
| `figures.js`, `figures-defis.js`, `figures-programme.js` | Page `#cours/fs`, séries, dictionnaire, examen, six preuves (`FQS`) ; cinq défis (`FIG_GAMES`, `FJ`), journal `d: "fs…"` ; deux programmes (`pref.v.fsp`). Suivi par figure : `pref.v.fsm` |
| `docs/couverture-figures.tsv` | Chaque entrée des deux livres face à une fiche ; vérifié par le test |
| `pays-donnees.js`, `pays-chiffres.js`, `drapeaux-*.webp` | 197 pays et 46 territoires (`COUNTRIES`, écrits à la main) ; superficies, populations, voisins et planches de drapeaux, fabriqués par `tools/pays.py` : ne pas les modifier à la main |
| `pays-cours.js` | Fiche d'un pays, comparaison des réponses (`capitalSame`, `countrySame`), mauvaises réponses, 39 leçons (`WORLD_LESSONS`, cours `pm`) |
| `pays.js`, `pays-defis.js`, `pays-programme.js` | Page `#cours/pm`, séries (`WQ`), atlas, tour du monde, sept preuves ; cinq défis (moteur `FJ` des figures, `FJ.f === "pm"`) ; trois programmes (`pref.v.pmp`). Suivi : `pref.v.pmm.CI = "3012"` (réussites de suite : capitale, drapeau, superficie, population), tour en cours `pref.v.pmt`, journal `d: "pm…"` |
| `culture-donnees1.js` à `5`, `mythologie-donnees1.js` à `3` | 2 184 fiches de culture générale (13 domaines, 158 leçons) et 1 510 fiches de mythologie (17 domaines, 106 leçons dont 42 récits), une ligne par fiche ; format en tête du premier fichier de chaque livre |
| `fiches-lecture.js`, `fiches-page.js`, `fiches-defis.js`, `fiches-programme.js` | Moteur commun des deux livres de fiches. Un livre `b` est fait par `sheetBook({…})` : `CULTURE` (`cg`, deuxième question = date) et `MYTHS` (`my`, deuxième question = définition). Page, séries (`KQ`), tour d'un domaine, examen de cent questions, recherche, sept preuves, défis (moteur `FJ`), programmes. Actions `sh…:my-détail`. Suivi : `pref.v.cgm.univers = "0123…"` ou `pref.v.mym…`, un chiffre par fiche **dans l'ordre de la leçon** ; deuxième question `…d` ; tour `…t` ; programme `…p` ; journal `d: "cg…"`, `"my…"` |
| `culture.js`, `mythologie.js` | Réglages de chaque livre : textes, paires, défis, programmes. Un nouveau livre = ses données, ce fichier, et son nom dans `openBook` |
| `docs/couverture-culture.tsv`, `docs/couverture-mythologie.tsv` | Chaque nom de l'index du livre face à une fiche ; vérifié par le test |
| `chiffres.js` | Système de chiffres de Daniel : 109 personnages (`S.tab.v[0…99]`, `h1`…`h9`), scènes 101–999 calculées en deux façons (`numScenes`), réécrites dans `s101` = `{a, b, off, e}` ; entraînement (`NT`), longue suite. Pages `#atelier/personnages`, `scenes`, `chiffres`. Journal `num`, `numl` |
| `siecles.js` | Code des siècles (`S.tab.v.c19`, `c-5`), technique des dates (modèle à accolades, `dateScene`), dates tirées des fiches et de sa liste (`pref.v.dat`, ratées `pref.v.datw`) ; page `#atelier/siecles`, partie `DT`, journal `dat`, `datc` |
| `turbo.js` | Turbo : plusieurs questions à la fois, contre la montre (`TURBO`, une entrée par rubrique : `parts`, `deck`, `make`). Bloc `turboBox(f)` dans chaque rubrique, page `#cours/turbo`, partie `TB`, réglages `pref.v.tb`, journal `d: "tb" + rubrique`. N'enlève aucun entraînement séparé et ne change pas les suivis « sûr » |
| `melanges.js` | Trente programmes (`MIXES`), cours écrits `pm`, `si.os`, `my.heros` ; ajout de cours, reprise, courbe d'oubli (`recall`), calendrier unique (`allEvents`). Choix : `pref.v.mx`. Pages `#programme`, `/mon`, `/ajouter`, `/revoir` ; l'ancien programme est à `/memoire` |
| `memoriser.js` | « Mémoriser une fiche », exercice principal de chaque rubrique : fiches (`CARD_MAKERS`, `cardsOf(f)`), partie `MF`, bloc `memoBox(f)`, carte d'accueil `memoCard(f)`, pages `#cours/mf-…`. Suivi `docs.fiches.u["pm.afo1.0"] = [étape, dû, dernier, meilleur %, meilleur temps]`, réglages `pref.v.mf`, journal `d: "mf" + rubrique`. `lessonToCard` : une tâche de programme ouvre la fiche de la leçon |
| `soins-infas.js`, `soins-infas-index.js`, `tools/infas.py` | Matières tirées de Révision INFAS (`INFAS_DECKS`) : paquets chiffrés `coffre/ich-….bin`, lisibles seulement dans l'artifact (`fiches/`). Fiches `ich.12.q0` (à choix) et `ich.12.r0` (à réciter, `self`), rubrique `CARD_FAMS.ich = {p: "si"}`. L'index est fabriqué par l'outil |
| `soins-cours.js`, `soins-cours-index.js`, `soins-chirurgie-index.js`, `tools/medecine.py`, `tools/chirurgie.py` | Cours donnés en PDF, texte exact (`COURSE_DECKS`) : fiches `cme.13.4`, à réciter, un thème par fiche ; pages du PDF (`PAGE_BOOKS`, `#cours/si-diapos-cmp.47`). Chiffré dans `coffre/` avec son propre code, qui commence par « COURS » : Daniel l'a, il n'est jamais dans le dépôt. Ne pas changer le plan sans raison : le suivi est par rang de fiche. L'index est fabriqué par l'outil |
| `accueil-epreuves.js` | Cartes des soins, du français, des figures, des pays, de la culture générale et de la mythologie dans « Jouer librement », réglage `#seance/sd-no`, `#seance/fr-mo` (`QUICK`) |
| `programme.js` | Programmes de 3, 6 et 12 mois (`PLANS`), page `#programme`, calendrier `.ics`, tâches du jour, copie de la progression |
| `installation.js`, `sw.js`, `manifest.json` | Version installable : hors connexion, mises à jour. Inactifs dans l'artifact ; à tester avec `?sw` |
| `demarrage.js` | Lancement ; toujours chargé en dernier |

Un bouton `data-a="nom:valeur"` appelle `act.nom("valeur")`. Une rubrique ajoute ses actions avec `Object.assign(act, {…})`.

État (`localStorage`, clé `palais1`, et base `data/users/<id>/`) :
- `log` : parties jouées `{i, h, j, d, s, n, t, l}` ; un document par mois.
- `pref`, `pal`, `tab`, `seen` : `{t, v}`, le plus récent gagne. `tab.v[14] = {w: image, p: personnage, a: action, e: erreurs}`.
- `docs` : `b42` (livre de la Bible, rang à partir de 0) ou `t…` (texte). `u["3.16"] = [étape, jour dû, dernier jour]`, en jours depuis 1970. Fusion passage par passage. `docs.cours.u["tr.x11"]` suit la même forme, avec le meilleur temps en 4e. `docs.soins.u["os.forme"]` aussi, avec le meilleur score sur 100 en 4e et le premier jour en 5e. `pref.v.si = {p: programme, s: départ, at: heure, pause}`.

## Règles

- Ne jamais casser une progression déjà enregistrée : toute nouvelle forme lit l'ancienne.
- Texte saisi par l'utilisateur : `esc()` avant `innerHTML`.
- Pas d'`alert`, `confirm`, ni téléchargement : bloqués dans l'artifact. Une action qui efface demande un second appui.
- Pas de `light-dark()` ni de nouveauté CSS : vieux téléphones. Zones touchables de 44 px, textes de 14 px au moins. Vérifier à 360 et 390 px, clair et sombre.
- Vraies photos libres seulement, tirées « le moins vu d'abord ». Voir le skill `photos-palais-de-memoire`.
- Aucune clé, aucun jeton, aucun livre ni extrait de livre dans le dépôt. Les leçons sont écrites avec nos mots et nos exemples.
- Diapos du cours (M. Kouakou Alexis, INFAS de Daloa) : le dépôt est public, donc **jamais lisibles ici**. `coffre/*.bin` est chiffré ; le code n'est que dans l'artifact privé (`diapos/code.json`, avec les paquets lisibles) : ne l'écrire ni dans le dépôt, ni dans le journal, ni dans un commit. Pour les refaire : `tools/diapos.py`, avec les PDF que Daniel redonne et le `code.json` actuel. Ne pas partager l'artifact.
- Fiches de Révision INFAS : mêmes règles que les diapos, **jamais lisibles ici**. Le dépôt `revision-infas-sources` se lit, il ne se modifie pas depuis ce projet. Une nouvelle matière : une ligne dans `MATIERES`, puis publier `fiches/` dans l'artifact. Refaire un paquet peut déplacer des questions entre les parts : le suivi est par numéro de part.
- Fiches infirmières : suivre le cours, avec ses mots (cubitus, omoplate). Un doute se signale dans `n`, il ne se corrige pas en silence.
- Français : orthographe classique, formes de 1990 acceptées quand elles existent. Les accents comptent (`frSame`, jamais `norm`). Après un changement de leçon, vérifier les mots dans un dictionnaire et la conjugaison avec une source extérieure (voir journal du 25/12/2026). Ne pas changer l'ordre des questions d'une leçon : les erreurs gardées (`pref.v.fre`) utilisent leur rang ; ajouter à la fin.
- Figures : ajouter les exemples et les pièges à la fin des listes. Citer seulement des auteurs classiques ; les autres exemples sont inventés.
- Pays : liste = 193 membres de l'ONU, plus Vatican, Palestine, Kosovo, Taïwan (choix de Daniel) ; territoires dans un cours à part. Un changement de capitale, de nom ou de drapeau se vérifie sur au moins deux sources et se note dans le journal. Chaque année : refaire les populations avec `tools/pays.py`.
- Culture générale : ajouter les fiches **à la fin** d'une leçon, ne jamais en retirer ni en déplacer (le suivi est par rang). Le livre date de 2009 : enseigner le fait d'aujourd'hui, et dire ce que disait le livre avec une ligne `! `. Politique et religion : décrire, sans avis.
- Mythologie : mêmes règles. Un récit (`= Titre`, `- épisode`) forme une leçon à lui seul : ne jamais l'allonger ni en changer l'ordre. Noms uniques dans tout le livre ; jamais la réponse dans son indice.
- Nouvelle rubrique : lui donner une couleur (`FAM_COLORS`), une entrée dans `TURBO`, et elle apparaît toute seule dans « Ajouter un cours » si elle est dans `COURSES`.
- « Mémoriser une fiche » reste en haut de chaque rubrique et au-dessus du Turbo sur l'accueil (29/12/2026). Une nouvelle rubrique : une entrée dans `CARD_FAMS` et `CARD_MAKERS`. Ne pas changer la taille des parts : le suivi est par numéro de part.
- Entraînements séparés (capitales seulement, dates seulement…) : Daniel y tient, ne jamais les remplacer par le Turbo (27/12/2026).
- Projet séparé de Révision INFAS : ne jamais mélanger les dépôts.
- Décor choisi par Daniel (24/12/2026) : fond papier ou noir, contours noirs, ombres nettes, orange, jaune, bleu, violet, menthe, notes au pinceau. Texte noir sur les couleurs. Barre de cinq rubriques en bas.
- Se repérer d'abord (demande de Daniel, 24/12/2026) : une couleur = une rubrique (`SEC`), partout ; dans Cours, chaque étude a la sienne (`FAM_COLORS`, `colorOf`). Chaque page : `pageHead` (titre 36 px et plus), sections `section.st` avec trait et `h2` de 28 px et plus, texte de 17 px. Un seul grand bouton par section, explications longues dans un `details`. Un sous-écran a son adresse (`#cours/tr.x7`, lu par `route()`) pour que la touche Retour marche.
- Pas de promesse sans preuve : l'appli dit les vrais délais.
